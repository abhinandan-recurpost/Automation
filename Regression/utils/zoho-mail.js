const { setTimeout: pause } = require('node:timers/promises');

const recurPostSender = 'no_reply@recurpost.com';
const verificationSubject = 'Your RecurPost verification code';
const resetSubject = 'Reset your RecurPost password';
const emailLinkOrigin = 'https://email.recurpost.com';

class ZohoMail {
  constructor(env = process.env) {
    this.accounts = new URL(env.ZOHO_ACCOUNTS_URL);
    this.mail = new URL(env.ZOHO_MAIL_URL);
    if (this.accounts.origin !== 'https://accounts.zoho.com' || this.mail.origin !== 'https://mail.zoho.com') {
      throw new Error('Expected the configured Zoho US endpoints.');
    }
    if (!/^\d+$/.test(env.ZOHO_MAIL_ACCOUNT_ID)) throw new Error('Invalid Zoho mailbox ID.');

    this.mailbox = '/api/accounts/' + env.ZOHO_MAIL_ACCOUNT_ID;
    this.refreshParams = new URLSearchParams({
      grant_type: 'refresh_token',
      client_id: env.ZOHO_CLIENT_ID,
      client_secret: env.ZOHO_CLIENT_SECRET,
      refresh_token: env.ZOHO_REFRESH_TOKEN,
    });
  }

  async accessToken() {
    if (Date.now() < this.expiresAt) return this.token;

    const response = await fetch(new URL('/oauth/v2/token', this.accounts), {
      method: 'POST',
      body: this.refreshParams,
      redirect: 'error',
      signal: AbortSignal.timeout(10_000),
    });
    const data = await response.json();
    if (!response.ok || !data.access_token) {
      throw new Error('Zoho token refresh failed (HTTP ' + response.status + ').');
    }
    this.token = data.access_token;
    this.expiresAt = Date.now() + Math.max(0, Number(data.expires_in) - 60) * 1000;
    return this.token;
  }

  async get(path) {
    const response = await fetch(new URL(path, this.mail), {
      headers: { Authorization: 'Zoho-oauthtoken ' + await this.accessToken() },
      redirect: 'error',
      signal: AbortSignal.timeout(10_000),
    });
    const data = await response.json();
    if (!response.ok || Number(data.status?.code) !== 200) {
      throw new Error('Zoho Mail request failed (HTTP ' + response.status + ', API ' + (Number(data.status?.code) || 'unknown') + ').');
    }
    return data.data;
  }

  async waitForVerificationCode(email, { since, afterMessageId } = {}) {
    const message = await this.waitForMessage(email, verificationSubject, { since, afterMessageId });
    return this.readVerificationCode(message);
  }

  async waitForPasswordReset(email, { since, afterMessageId } = {}) {
    const message = await this.waitForMessage(email, resetSubject, { since, afterMessageId });
    const html = await this.readMessageContent(message);
    const anchors = html.matchAll(/<a\b[^>]*\bhref\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi);
    const links = [...new Set([...anchors]
      .filter(([, , label]) => /^reset password$/i.test(label.replace(/<[^>]*>/g, '').replace(/&nbsp;/gi, ' ').trim()))
      .map(([, href]) => href.replace(/&(?:amp|#38);/g, '&')))];
    if (links.length !== 1) throw new Error('Expected one Reset Password button in the RecurPost email.');

    let url = new URL(links[0]);
    for (let hop = 0; hop < 3 && url.origin === emailLinkOrigin; hop++) {
      const response = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(10_000) });
      const location = response.headers.get('location');
      if (response.status < 300 || response.status >= 400 || !location) {
        throw new Error('RecurPost reset link redirect failed (HTTP ' + response.status + ').');
      }
      url = new URL(location, url);
    }
    if (url.origin !== 'https://appdev1.recurpost.com' || !/^\/reset_forgotpassword\/[^/]+\/?$/.test(url.pathname)) {
      throw new Error('RecurPost reset email did not lead to the Appdev1 password reset page.');
    }
    return { url, messageId: message.messageId };
  }

  async waitForMessage(email, subject, { since, afterMessageId } = {}) {
    const deadline = Date.now() + 60_000;
    do {
      const search = new URLSearchParams({
        searchKey: `to:"${email}"::inclspamtrash:true`,
        receivedTime: String(Date.now()),
        includeto: 'true',
        limit: '10',
      });
      const messages = await this.get(`${this.mailbox}/messages/search?${search}`);
      const matching = (Array.isArray(messages) ? messages : []).filter(message => {
        const recipients = String(message.toAddress ?? '').toLowerCase().match(/[\w.+-]+@[\w.-]+/g) ?? [];
        const received = Number(message.receivedtime ?? message.receivedTime ?? message.sentDateInGMT);
        return recipients.includes(email.toLowerCase()) && message.fromAddress?.toLowerCase() === recurPostSender &&
          message.subject?.trim() === subject && received >= Math.floor(since / 1000) * 1000 && message.messageId !== afterMessageId;
      });
      if (matching.length === 1) return matching[0];
      if (matching.length > 1) throw new Error('Multiple fresh RecurPost emails matched ' + email + '.');
      await pause(2_000);
    } while (Date.now() < deadline);

    throw new Error('No matching RecurPost email arrived for ' + email + ' within 60 seconds.');
  }

  async readMessageContent({ folderId, messageId }) {
    if (!/^\d+$/.test(folderId) || !/^\d+$/.test(messageId)) throw new Error('Invalid Zoho message reference.');
    const data = await this.get(`${this.mailbox}/folders/${folderId}/messages/${messageId}/content`);
    return String(data?.content ?? '');
  }

  async readVerificationCode(message) {
    const html = await this.readMessageContent(message);
    const text = html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<[^>]*>/g, ' ').replace(/&nbsp;|&#160;/gi, ' ');
    const codes = [...new Set(text.match(/(?<!\w)\d{6}(?!\w)/g) ?? [])];
    if (codes.length !== 1) throw new Error('Verification email did not contain a unique six-digit code.');
    return { code: codes[0], messageId: message.messageId };
  }
}

module.exports = { ZohoMail };

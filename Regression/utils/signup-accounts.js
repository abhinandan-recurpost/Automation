const { randomUUID } = require('node:crypto');
const { mkdir, writeFile } = require('node:fs/promises');
const { join } = require('node:path');

const records = join(__dirname, '..', 'creds', 'signup-users');

async function createSignupRecord() {
  const runId = randomUUID();
  const email = `abhinandan+signup${runId.replaceAll('-', '')}@recurrpost.com`;
  const file = join(records, `${runId}.json`);
  const record = { environment: 'appdev1', email, startedAt: new Date().toISOString() };
  await mkdir(records, { recursive: true });

  async function save(status, flag = 'w') {
    await writeFile(file, JSON.stringify({ ...record, status }, null, 2) + '\n', { flag });
  }

  await save('signup started', 'wx');
  return { email, save };
}

module.exports = { createSignupRecord };

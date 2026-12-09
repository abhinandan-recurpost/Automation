const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const workspaceName = 'Agency Kanban API QA 2026-12-09';
const accounts = {
  owner: 'abhinandan@recurrpost.com',
  writer: 'abhinandan+steeve@recurrpost.com',
  publisher: 'abhinandan+abhi@recurrpost.com',
  editor: 'abhinandan+00@recurrpost.com',
};
const keys = JSON.parse(readFileSync(join(__dirname, '.recurpost-api-credentials.local.json'), 'utf8')).Apptest;
let failures = 0;

async function request(endpoint, payload, token) {
  const response = await fetch('https://apptest.recurpost.com/api/' + endpoint, {
    method: 'POST',
    redirect: 'manual',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...(token ? { Authorization: 'Bearer ' + token } : {}),
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15000),
  });
  const body = await response.json().catch(() => null);
  const code = /^[a-z_]{2,40}$/.test(body?.code ?? '') ? body.code : '';
  console.log(endpoint, response.status, body?.status ?? 'non-JSON', code);
  return { status: response.status, body, code };
}

function check(label, condition) {
  console.log(condition ? 'PASS' : 'FAIL', label);
  if (!condition) failures++;
}

async function login(actor) {
  const emailid = accounts[actor];
  assert(keys?.[emailid], 'Missing Apptest key');
  const { status, body } = await request('user_login', { emailid, api_key: keys[emailid] });
  assert(status === 200 && body?.status === 200 && body.token, 'Apptest login failed for ' + actor);
  return body.token;
}

async function optionalLogin(actor) {
  try {
    return await login(actor);
  } catch (error) {
    if (error.code !== 'ERR_ASSERTION') throw error;
    console.log('BLOCKED', error.message);
    return null;
  }
}

async function run() {
  const owner = await login('owner');
  const workspaces = await request('workspace_list', {}, owner);
  const matches = workspaces.body?.workspace_list?.filter(w => w.ws_name === workspaceName && w.ownership === 'own');
  assert(matches?.length === 1, 'Expected exactly one owned QA workspace');
  const workspace_id = matches[0].ws_id;
  const scoped = (endpoint, payload, token) => request(endpoint, { ...payload, workspace_id }, token);
  const required = async (endpoint, payload, token) => {
    const result = await scoped(endpoint, payload, token);
    assert(result.status === 200 && result.body?.status === 200, 'Required step failed: ' + endpoint);
    return result.body;
  };

  const settings = await required('workflow_settings_get', {}, owner);
  const writing = settings.stages.find(s => s.type === 'work' && s.name === 'Writing');
  const review = settings.stages.find(s => s.type === 'review' && s.name === 'Manager Review');
  assert(writing?.id && review?.id, 'Required stages missing');
  const source = await required('workspace_details', {}, owner);
  const firstAccount = source.accounts.find(a => a.id);
  assert(source.workspace.name === workspaceName && firstAccount, 'Expected a social account in the QA workspace');
  const membership = await required('workspace_members', {}, owner);
  for (const actor of ['writer', 'publisher', 'editor']) {
    const expected = { writer: 'Writer', publisher: 'Publisher', editor: 'QA Kanban Editor 2026-12-09' }[actor];
    const member = membership.members.find(m => m.email === accounts[actor]);
    assert(member?.status === 'active' && member.role.name === expected, 'QA role or membership mismatch: ' + actor);
  }

  const writer = await login('writer');
  const publisher = await optionalLogin('publisher');
  const editor = await optionalLogin('editor');
  for (const [actor, token] of Object.entries({ writer, publisher, editor })) {
    if (!token) continue;
    const board = await required('workflow_board', {}, token);
    check(actor + ' can read the selected QA board', board.has_workflow && board.workspaces.some(w => w.id === workspace_id && w.selected));
  }

  const title = 'API QA only ' + new Date().toISOString();
  const { card: idea } = await required('workflow_idea_create', { title, description: 'Unscheduled QA fixture.', share_with_client: false }, writer);
  assert(idea?.id, 'Idea ID missing');
  console.log('FIXTURE', title);
  check('writer creates idea in QA workspace', idea.kind === 'idea' && idea.workspace_id === workspace_id);
  const { card: edited } = await required('workflow_idea_edit', { id: idea.id, description: 'QA writer revision.' }, writer);
  check('idea edit persisted', edited.description === 'QA writer revision.');
  const { card: post } = await required('workflow_card_convert', { id: idea.id, share_with_client: false }, writer);
  assert(post?.id, 'Converted card ID missing');
  const id = post.id;
  check('idea becomes a post in Writing', post.kind === 'post' && post.stage_id === writing.id);

  const { card: editedPost } = await required('workflow_post_edit', { id, account_ids: [firstAccount.id], description: 'QA only. Do not publish.' }, writer);
  check('post edit attaches the selected account', editedPost.account_ids?.includes(firstAccount.id));
  await required('workflow_card_comment', { id, text: 'API QA internal note', internal: true }, writer);
  const { card: loaded } = await required('workflow_card', { id }, writer);
  check('internal comment is visible on card', loaded.activity?.some(a => a.text === 'API QA internal note' && a.internal));

  const next = await scoped('workflow_card_advance', { id }, writer);
  const inReview = next.status === 200 && next.body?.card?.stage_id === review.id;
  check('writer submits to Manager Review', inReview);
  if (!inReview) return;
  if (editor) {
    const detail = await required('workflow_card', { id }, editor);
    check('QA editor is not offered the request-changes action', detail.card.actions?.request_changes === false);
  }
  const sentBack = await scoped('workflow_card_request_changes', {
    id, comment: 'API QA revision requested', return_stage_id: writing.id,
  }, publisher || owner);
  const returned = sentBack.status === 200 && sentBack.body?.card?.stage_id === writing.id;
  check((publisher ? 'publisher' : 'owner') + ' requests changes and returns card to Writing', returned);
  if (!returned) return;
  const resubmitted = await required('workflow_card_advance', { id }, writer);
  check('writer can resubmit', resubmitted.card?.stage_id === review.id && resubmitted.card?.schedule?.count === 0);
}

run().catch(error => {
  console.log('BLOCKED', error.code === 'ERR_ASSERTION' ? error.message : error.name);
  process.exitCode = 2;
}).finally(() => {
  if (failures && !process.exitCode) process.exitCode = 1;
});

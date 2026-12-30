import assert from 'node:assert/strict';
import { createTools } from '../tools.mjs';

const origin = 'http://127.0.0.1:4317';
const cardId = 'e3f58d8e-107c-469a-be5c-fbcd91b05d83';
const state = {
  token: 'synthetic-test-value',
  learnerLanguage: 'en',
  languages: [{ code: 'en', name: 'English' }, { code: 'ja', name: 'Japanese' }],
  progress: { reviewed: 1 }, queues: { ja: [cardId] },
  phrases: [{ id: cardId, language: 'ja', sourceLanguage: 'en', english: 'Good morning', target: 'おはよう' }],
};
const opened = [];
const { tools } = createTools({ allowActions: false, openUrl: (url) => opened.push(url) });
const tool = (name) => tools.find((entry) => entry.name === 'satslan_' + name);
const writes = [];
const fetchBefore = globalThis.fetch;
try {
  globalThis.fetch = async (url, options) => {
    assert.equal(options.redirect, 'error');
    if (url === origin + '/api/state') return Response.json(state);
    assert.equal(url, origin + '/api/phrases');
    assert.equal(options.method, 'POST');
    assert.equal(options.headers['X-SA-Lan'], state.token);
    writes.push(JSON.parse(options.body));
    return Response.json({ duplicate: writes.length > 1 });
  };
  const result = await tool('progress').execute({ language: 'Japanese' });
  assert.ok(!result.includes(state.token));
  const { dueCount, phrases } = JSON.parse(result);
  assert.equal(dueCount, 1);
  assert.equal(phrases[0].cardId, cardId);
  await tool('show_phrase').execute({ cardId });
  assert.deepEqual(opened, [origin + '/#subbu-practice=' + cardId]);
  assert.equal(writes.length, 0);
  const args = { phrase: 'Good morning', sourceLanguage: 'English', learningLanguage: 'Japanese' };
  assert.match(await tool('save_phrase').execute(args), /was saved/);
  assert.equal(writes[0].english, args.phrase);
  assert.equal(writes[0].language, 'ja');
  assert.match(await tool('save_phrase').execute(args), /already in Satslan/);
  globalThis.fetch = async () => { throw new Error('offline'); };
  assert.match(await tool('progress').execute({}), /not reachable/);
} finally {
  globalThis.fetch = fetchBefore;
}
console.log('Satslan sample progress, card link, saving and offline handling passed');

// Personal Mac version: real native speech format, safe cancellation and isolated data.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { MacVoice, wavPcm, MAC_RATE } from '../macvoice.mjs';
import { bark, isBarkAction } from '../bark.mjs';

assert.equal(isBarkAction([{ do: 'click_text', text: 'Open' }]), true);
assert.equal(isBarkAction([{ do: 'choose', option: 'One' }]), true);
assert.equal(isBarkAction([{ do: 'scroll' }, { do: 'wait' }]), false);
assert.equal(isBarkAction(null), false);
const calls = [];
const random = () => 0;
const spawnImpl = (...args) => { calls.push(args); return { on() {}, unref() {} }; };
if (process.platform === 'darwin') {
  assert.equal(bark({ enabled: false, now: () => 1000, spawnImpl, random }), false);
  assert.equal(bark({ now: () => 1000, spawnImpl, random }), true);
  assert.equal(bark({ now: () => 1100, spawnImpl, random }), false, 'fast clicks do not overlap barks');
  assert.equal(bark({ now: () => 18000, spawnImpl, random: () => .9 }), false, 'most eligible actions stay quiet');
  assert.equal(bark({ now: () => 19000, spawnImpl, random }), true);
  assert.equal(calls.length, 2);
  assert.equal(calls[0][0], '/usr/bin/afplay');
  assert.equal(calls[0][2].stdio, 'ignore');
}
assert.throws(() => wavPcm(Buffer.alloc(44)), /Invalid/);
if (process.platform === 'darwin') {
  const pieces = [];
  await new Promise((resolve, reject) => {
    const v = new MacVoice({ voice: 'Tara', onAudio: (bytes, rate) => { assert.equal(rate, MAC_RATE); pieces.push(bytes); }, onEnd: resolve, onError: reject });
    v.say('Hello. I am Subbalaxmi, your personal assistant.'); v.end();
  });
  const pcm = Buffer.concat(pieces);
  assert.ok(pcm.length > MAC_RATE, 'female Mac voice renders nonempty speech locally');
  const samples = new Int16Array(pcm.buffer, pcm.byteOffset, pcm.length / 2);
  assert.ok(samples.some((v) => Math.abs(v) > 20), 'rendered speech is not silence');
  let spawned = false, finished = false;
  const cancelled = new MacVoice({ spawnImpl: () => { spawned = true; throw new Error('Must not start'); }, onEnd: () => { finished = true; } });
  cancelled.say('Cancelled'); cancelled.abort();
  await new Promise((resolve) => setTimeout(resolve, 30));
  assert.equal(spawned, false); assert.equal(finished, false);
}
const tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'subbalaxmi-isolation-'));
process.env.JARVIS_DATA_DIR = path.join(tmp, 'sandbox');
const { moveOldRoot, layout } = await import('../datadir.mjs');
try {
  await fs.mkdir(path.join(tmp, 'Jarvis'), { recursive: true });
  await fs.mkdir(path.join(tmp, 'Roamies'), { recursive: true });
  await fs.writeFile(path.join(tmp, 'Jarvis', 'original.txt'), 'original');
  assert.equal(moveOldRoot(tmp), path.join(tmp, 'Subbalaxmi'));
  assert.equal(await fs.readFile(path.join(tmp, 'Jarvis', 'original.txt'), 'utf8'), 'original');
  assert.ok((await fs.stat(path.join(tmp, 'Roamies'))).isDirectory());
  assert.equal(layout(tmp, path.join(tmp, 'legacy')).root, path.join(tmp, 'Subbalaxmi'));
} finally { await fs.rm(tmp, { recursive: true, force: true }); }
console.log('Subbalaxmi local female speech, bark feedback and isolation tests: passed');

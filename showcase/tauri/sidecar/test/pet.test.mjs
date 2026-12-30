import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const window = { Subbalaxmi: {} };
vm.runInNewContext(fs.readFileSync(new URL('../../../jarvis/pet.js', import.meta.url), 'utf8'), { window, Math });
const make = window.Subbalaxmi.createPetMotion;
const area = { l: 0, t: 28, r: 1440, b: 850 };
const pet = make(() => .8);
let p = { x: 300, y: 300 };
let first = pet.step(1 / 60, p, [100, 100], area);
assert.equal(first.chasing, false, 'a still pointer leaves the dog walking');
const next = pet.step(1 / 60, first, [120, 100], area);
assert.equal(next.chasing, true, 'moving the pointer starts a chase');
assert.ok(Math.hypot(next.x - first.x, next.y - first.y) <= 330 / 60 + .01, 'chasing has a speed limit');
assert.ok(Math.hypot(next.tx - 120, next.ty - 100) > 55, 'keep clear of the click target');
p = next;
for (let i = 0; i < 100; i++) p = pet.step(1 / 60, p, [120, 100], area);
assert.equal(p.chasing, false, 'return to walking when the pointer settles');
for (const pointer of [[-500, -500], [5000, 5000], null]) {
  for (let i = 0; i < 200; i++) {
    p = pet.step(1 / 60, p, pointer, area);
    assert.ok(p.x >= 50 && p.x <= 1390 && p.y >= 78 && p.y <= 800, 'stay clear of menu bar, Dock and display edges');
  }
}
pet.reset();
p = pet.step(10, { x: 500, y: 300 }, null, area);
assert.ok(Math.hypot(p.x - 500, p.y - 300) <= 85 * .05 + .01, 'frame pauses cannot launch the pet across the screen');
const small = make(() => .5).step(.01, { x: 50, y: 50 }, null, { l: 0, t: 0, r: 80, b: 70 }, 40);
assert.ok(Number.isFinite(small.x) && Number.isFinite(small.y), 'very small displays remain valid');
console.log('Pet walking, mouse chase, target clearance and display bounds: passed');

// Exercise the real agent integration: it stays present, pauses for work, and respects explicit Hide.
const R = window.Subbalaxmi, ready = [];
Object.assign(R, {
  glass: { MONO: 'monospace' },
  clamp: (v, a, b) => Math.max(a, Math.min(b, v)), lerp: (a, b, t) => a + (b - a) * t,
  safe: { left: 0, right: 0, top: 28, bottom: 30 }, petReady: (v) => ready.push(v),
});
window.SUBBALAXMI_PET = true;
vm.runInNewContext(fs.readFileSync(new URL('../../../jarvis/agent.js', import.meta.url), 'utf8'), {
  window, Math, document: { createElement: () => ({ getContext: () => ({}) }) }, performance,
});
const m = { x: 400, y: 300, vx: 0, vy: 0, radius: 30, speed: 0, dragging: false, flung: false };
const kit = { m, face: {}, R: 30, P: 1.3, PAL: [[0, 0, 0], [40, 30, 20], [200, 138, 75]], L: 2, presence: 'shown', presU: 1, S() {},
  vanish() { this.presence = 'hidden'; }, appear() { this.presence = 'shown'; },
};
const agent = R.agentPlugin(kit);
const env = { w: 1440, h: 900, safe: R.safe, reduced: false, mouse: { x: 100, y: 100, active: true } };
agent.api.setAuto(true);
agent.update(.016, env);
assert.equal(ready.at(-1), true, 'idle visible pet enables display roaming');
assert.equal(typeof m.drive, 'function', 'idle agent uses the walking/chase driver');
for (let i = 0; i < 1000; i++) { m.drive?.(.016, env); agent.update(.016, env); }
assert.equal(kit.presence, 'shown', 'pet stays visible beyond the old auto-hide timer');
agent.api.working(true); agent.update(.016, env);
assert.equal(ready.at(-1), false, 'working pauses display hopping');
assert.equal(m.drive, null, 'working pauses the walking driver');
agent.api.working(false); agent.update(.016, env);
assert.equal(ready.at(-1), true, 'walking resumes after the task');
agent.api.hide({ instant: true });
for (let i = 0; i < 20; i++) agent.update(.1, env);
assert.equal(kit.presence, 'hidden', 'Hide is respected; no immediate automatic reappearance');
assert.equal(ready.at(-1), false);
console.log('Pet agent presence, task pause, resume and explicit Hide: passed');

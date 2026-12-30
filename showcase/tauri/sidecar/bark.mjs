// Subbalaxmi addition: occasional quiet bark after an autonomous click/selection.
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const FILE = fileURLToPath(new URL('./bark.wav', import.meta.url));
let last = -Infinity;
export const isBarkAction = (steps) => Array.isArray(steps) && steps.some((s) => ['click', 'click_at', 'click_text', 'choose', 'select'].includes(s?.do));
export function bark({ enabled = true, now = Date.now, spawnImpl = spawn, random = Math.random, force = false } = {}) {
  if (!enabled || process.platform !== 'darwin' || now() - last < (force ? 1000 : 15_000) || (!force && random() >= 0.3)) return false;
  last = now();
  const child = spawnImpl('/usr/bin/afplay', ['-v', '0.35', FILE], { stdio: 'ignore' });
  child.on('error', () => {}); child.unref?.();
  return true;
}

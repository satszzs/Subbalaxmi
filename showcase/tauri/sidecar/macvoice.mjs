// Subbalaxmi addition: local female macOS speech, with no API keys or cloud fallback.
import { spawn } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

export const MAC_RATE = 24000;
export const MAC_VOICE = 'Tara';

export function wavPcm(buffer) {
  if (buffer.toString('ascii', 0, 4) !== 'RIFF' || buffer.toString('ascii', 8, 12) !== 'WAVE') throw new Error('Invalid speech audio');
  let format = null, pcm = null;
  for (let at = 12; at + 8 <= buffer.length;) {
    const name = buffer.toString('ascii', at, at + 4), size = buffer.readUInt32LE(at + 4), start = at + 8;
    if (start + size > buffer.length) throw new Error('Incomplete speech audio');
    if (name === 'fmt ' && size >= 16) format = { codec: buffer.readUInt16LE(start), channels: buffer.readUInt16LE(start + 2), rate: buffer.readUInt32LE(start + 4), bits: buffer.readUInt16LE(start + 14) };
    if (name === 'data') pcm = buffer.subarray(start, start + size);
    at = start + size + (size & 1);
  }
  if (!format || !pcm || format.codec !== 1 || format.channels !== 1 || format.bits !== 16 || format.rate !== MAC_RATE) throw new Error('Unexpected speech audio format');
  return pcm;
}

export async function macVoiceStatus() {
  return { ok: process.platform === 'darwin', reason: null, engine: 'macos', engineName: 'Mac voice (female, Tara)', voices: [{ id: 'Tara', name: 'Tara — English (India), female' }, { id: 'Samantha', name: 'Samantha — English (US), female' }] };
}

// Same streaming contract as the existing local speech provider. Speech is rendered to a temporary WAV,
// then played by the app's existing audio stream; cancelling stops only our own child process.
export class MacVoice {
  constructor({ voice = MAC_VOICE, onAudio, onEnd, onError, spawnImpl = spawn }) {
    Object.assign(this, { voice: voice || MAC_VOICE, onAudio, onEnd, onError, spawnImpl });
    this.queue = []; this.busy = false; this.ending = false; this.done = false; this.child = null;
  }
  open() { return this; }
  say(text) {
    if (this.done || this.ending) return;
    const clean = String(text ?? '').replace(/\[[^\]]*\]/g, ' ').replace(/\s+/g, ' ').trim();
    if (clean) { this.queue.push(clean); void this.pump(); }
  }
  end() { if (!this.done) { this.ending = true; void this.pump(); } }
  abort() { this.done = true; this.queue = []; this.child?.kill('SIGTERM'); this.child = null; }
  async pump() {
    if (this.done || this.busy) return;
    const text = this.queue.shift();
    if (!text) { if (this.ending) { this.done = true; this.onEnd?.(); } return; }
    this.busy = true;
    let dir;
    try {
      dir = await mkdtemp(path.join(os.tmpdir(), 'subbalaxmi-speech-'));
      if (this.done) return;
      const file = path.join(dir, 'speech.wav');
      await new Promise((resolve, reject) => {
        const child = this.spawnImpl('/usr/bin/say', ['-v', this.voice, '-r', '175', '--file-format=WAVE', '--data-format=LEI16@24000', '--channels=1', '-o', file, '-f', '-'], { stdio: ['pipe', 'ignore', 'pipe'] });
        this.child = child;
        let message = '';
        child.stderr?.on('data', (part) => { message = (message + String(part)).slice(-300); });
        child.stdin?.on('error', () => {});
        child.once('error', reject);
        child.once('close', (code) => code === 0 ? resolve() : reject(new Error(message.trim() || 'Mac speech stopped')));
        child.stdin.end(text);
      });
      if (!this.done) this.onAudio?.(wavPcm(await readFile(file)), MAC_RATE);
    } catch (error) {
      if (!this.done) { this.done = true; this.onError?.(Object.assign(error, { reason: 'voice', heard: false })); }
    } finally {
      this.child = null; this.busy = false;
      if (dir) await rm(dir, { recursive: true, force: true });
      if (!this.done) void this.pump();
    }
  }
}

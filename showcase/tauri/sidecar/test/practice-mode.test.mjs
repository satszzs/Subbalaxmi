import assert from 'node:assert/strict';
import { practiceIntent, sleepCommand } from '../practice-mode.mjs';

for (const words of [
  "Well, for now, just go to sleep, I'll wake you up again.",
  'Go to sleep, will call you back later.',
  'Goodbye!', 'Good bye, Subbu.', 'Bye bye.', 'Hey Subbu, stop talking.'
]) assert.ok(sleepCommand(words), words);

for (const words of [
  "Don't go to sleep.", 'Tell her goodbye.', 'How do you say goodbye?',
  'Put the computer to sleep.', '「goodbye」を翻訳して'
]) assert.ok(!sleepCommand(words), words);

for (const words of ['Well, end the language session.', 'Quit Satslan practice.', 'Our practice session is over.']) {
  assert.equal(practiceIntent(words), 'end');
}
assert.equal(practiceIntent("Don't end the language session."), null);

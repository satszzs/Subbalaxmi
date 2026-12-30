// Explicit, session-only Satslan practice focus. No other app tools are available during the session.
export const PRACTICE_TOOLS = new Set(['satslan_progress', 'satslan_show_phrase', 'satslan_save_phrase', 'remember_commitment', 'list_commitments']);
// Match commands addressed to Subbu. A phrase to translate, a negation, or a
// request to put the computer to sleep must still reach its normal handler.
function spokenCommand(text) {
  return String(text ?? '').toLowerCase().replace(/[’']/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
    .replace(/^(?:(?:hey subbu|subbu|subbalaxmi|well|okay|ok|please|for now|just|alright|thanks|thank you|can you|could you) +)+/, '');
}

export function sleepCommand(text) {
  return /^(?:good ?bye|bye(?: bye)?|go (?:back )?to sleep|stop (?:talking|listening)|be quiet)(?: (?:now|please|for now|subbu|subbalaxmi|thanks|thank you|for a while|ill (?:wake|call) you (?:up|back)(?: again| later)?|will call you back later|see you later))*$/.test(spokenCommand(text));
}

export function endPracticeCommand(text) {
  const command = spokenCommand(text);
  return /^(?:end|stop|quit|exit|finish|close) (?:the |my |this |our )?(?:(?:language|satslan) (?:practice(?: session)?|session|lesson)|practice(?: session)?|lesson|session)(?: now| please| for now)*$/.test(command)
    || /^(?:the |our )?(?:language |satslan )?(?:practice|lesson|session)(?: session)? (?:is )?(?:over|finished|done)$/.test(command);
}

export function practiceIntent(text) {
  const s = String(text ?? '').toLowerCase().replace(/[’']/g, '').trim();
  if (endPracticeCommand(text)) return 'end';
  if (/\b(?:start|begin|enter|lets|let us|practice|practise)\b.{0,40}\b(?:language|practice|practise|lesson|satslan|japanese|spanish|french|english)\b/.test(s) || /\b(?:practice|practise)\s+(?:with me|japanese|spanish|french|english)\b/.test(s)) return 'start';
  return null;
}

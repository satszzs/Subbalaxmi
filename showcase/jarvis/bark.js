// The sidecar plays occasional barks for autonomous clicks. User clicks are quiet.
(() => {
  window.SubbalaxmiFeedback = { setEnabled() {} };
  window.Subbalaxmi.onAgentBark = () => { window.Subbalaxmi.barkUntil = performance.now() + 600; };
})();

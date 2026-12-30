# Connecting Satslan

Subbu works on its own. The optional Satslan integration expects a compatible local language service at `http://127.0.0.1:4317`. The companion app is a separate project.

| Operation | Local interface |
| --- | --- |
| Read progress | `GET /api/state` supplies languages, progress, due card IDs and phrases. The tutor receives totals and up to five due cards. |
| Show a phrase | Open `/#subbu-practice=<card UUID>` in the browser. |
| Save on request | `POST /api/phrases` with the token from state in the `X-SA-Lan` header. The body includes the source text, source language and learning language. |

The following browser handler connects the deep link to Satslan’s existing practice screen. It replaces the initial refresh call in a compatible client that already provides `refresh`, `render`, `state`, `message` and `beginPractice`.

```javascript
async function openSubbuPractice() {
  const match = location.hash.match(/^#subbu-practice=([a-f0-9-]{36})$/i);
  if (!match || !state) return;
  history.replaceState(null, '', location.pathname + location.search);
  try { await beginPractice(match[1]); } catch (error) { message(error.message, true); }
}
window.addEventListener('hashchange', () => { void openSubbuPractice(); });
refresh(false).then(() => { render(); return openSubbuPractice(); });
```

Reviewers without Satslan can exercise the three tools against synthetic cards by running `node test/satslan.test.mjs` from `showcase/tauri/sidecar` after `npm ci`. The test intercepts requests inside its own process.

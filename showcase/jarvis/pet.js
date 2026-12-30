// Local pet movement only: no model calls, screen capture, clicking, or keyboard control.
(() => {
  const R = window.Subbalaxmi;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  R.createPetMotion = (random = Math.random) => {
    let clock = 0, last = null, movedAt = -Infinity, goal = null, rest = 0;
    return {
      reset() { last = null; goal = null; rest = 0; movedAt = -Infinity; },
      step(dt, pos, pointer, bounds, radius = 30) {
        dt = clamp(dt, 0, .05); clock += dt;
        const pad = radius * 1.4 + 8;
        const l = Math.min(bounds.l + pad, (bounds.l + bounds.r) / 2), r = Math.max(bounds.r - pad, l);
        const top = Math.min(bounds.t + pad, (bounds.t + bounds.b) / 2), bottom = Math.max(bounds.b - pad, top);
        const safe = (x, y) => [clamp(x, l, r), clamp(y, top, bottom)];
        if (pointer && last && Math.hypot(pointer[0] - last[0], pointer[1] - last[1]) > .7) movedAt = clock;
        last = pointer ? [...pointer] : null;
        const chasing = !!pointer && clock - movedAt < 1.4;
        if (chasing) {
          // Stay beside the pointer, so the pet never sits on the thing being clicked.
          const side = pointer[0] + 80 < r ? 1 : -1;
          goal = safe(pointer[0] + side * (radius + 44), pointer[1] + radius * .8); rest = 0;
        } else {
          if (goal && Math.hypot(goal[0] - pos.x, goal[1] - pos.y) < 5) { goal = null; rest = .7 + random() * 1.6; }
          rest = Math.max(0, rest - dt);
          if (!goal && !rest) goal = safe(l + random() * (r - l), top + random() * (bottom - top));
        }
        const target = goal ?? [pos.x, pos.y], dx = target[0] - pos.x, dy = target[1] - pos.y, d = Math.hypot(dx, dy);
        const speed = d < 3 ? 0 : Math.min(chasing ? 330 : 85, d * (chasing ? 3.2 : 1.5));
        const step = Math.min(d, speed * dt), next = safe(pos.x + dx / (d || 1) * step, pos.y + dy / (d || 1) * step);
        return { x: next[0], y: next[1], vx: (next[0] - pos.x) / (dt || 1), vy: (next[1] - pos.y) / (dt || 1), tx: target[0], ty: target[1], chasing };
      },
    };
  };
})();

// Subbalaxmi: original, full-colour animated beagle artwork. The internal look id stays
// "jarvis" for saved settings compatibility. No photos or third-party artwork are bundled.
(() => {
  const R = window.Subbalaxmi;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const palette = Object.freeze({ chocolate: '#241B17', tan: '#C88A4B', honey: '#E7B878', cream: '#FFF5E6', ear: '#81502F', ink: '#171412', sage: '#8FAF99', rose: '#DD8D8B' });
  function paint(ctx, st = {}) {
    const t = st.t ?? 0, look = st.look ?? [0, 0];
    const bark = st.bark ?? false;
    const speaking = st.voice != null || st.mode === 'talk';
    const voice = st.voice != null ? clamp(st.voice) : speaking ? .35 + .3 * Math.abs(Math.sin(t * 11)) : 0;
    const jaw = bark ? .9 : speaking ? clamp(voice * 1.8) : 0;
    const open = clamp(st.open ?? 1), tilt = st.mode === 'think' ? -.07 : Math.sin(t * .8) * .018;
    const fill = (d, c) => { ctx.fillStyle = c; ctx.fill(new Path2D(d)); };
    const ellipse = (x, y, rx, ry, c) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fillStyle = c; ctx.fill(); };
    const stroke = (d, c, w = 1.4) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.stroke(new Path2D(d)); };
    ctx.save();
    ctx.translate(50, 48); ctx.rotate(tilt); ctx.scale(1 + (st.sq ?? 0) * .02, 1 + Math.sin(t * 1.6) * .008); ctx.translate(-50, -48);
    const walking = clamp((st.speed ?? 0) / 85);
    const gait = Math.sin(t * (st.speed > 150 ? 15 : 9)) * walking;
    if (walking > .05) {
      ctx.translate(0, -Math.abs(gait) * 1.4);
      // An upright beagle tail with a white tip, behind the chest.
      stroke('M69 89 Q91 89 88 69', palette.tan, 5);
      stroke('M88 69 Q88 65 86 63', palette.cream, 4.5);
    }
    // The black saddle, white chest, sage collar and little brass name tag.
    fill('M28 76 Q50 64 72 76 L76 92 Q50 100 24 92 Z', palette.ink);
    fill('M39 76 Q50 71 61 76 L65 95 Q50 98 35 95 Z', palette.cream);
    fill('M29 78 Q50 86 71 78 L69 85 Q50 93 31 85 Z', palette.sage);
    ellipse(50, 88, 3.7, 4.4, palette.honey);
    stroke('M49 86.5 Q52 85 51 87.5 Q48 88 50 89.5', palette.ear, .75);
    // Long folded ears. A tiny independent sway keeps the resting face alive.
    for (const side of [-1, 1]) {
      ctx.save(); ctx.translate(50, 27); ctx.scale(side, 1); ctx.rotate(Math.sin(t * 1.7) * .018 + (bark ? -.04 : 0)); ctx.translate(-50, -27);
      fill('M69 25 C84 20 93 35 91 54 C90 67 88 84 79 85 C70 86 66 74 67 61 L63 36 Z', palette.ear);
      fill('M76 30 C87 32 88 45 86 59 C85 70 83 77 79 79 C74 75 75 64 75 53 Z', '#A3693D');
      stroke('M82 38 Q86 53 80 71', '#BD844E', 1.2); ctx.restore();
    }
    // Warm tan head with dark crown markings, an irregular ivory blaze and cream muzzle.
    fill('M22 43 C21 20 34 10 50 11 C68 10 80 24 78 45 L76 60 C75 78 62 84 50 84 C35 84 24 75 23 59 Z', palette.tan);
    fill('M23 35 C23 19 36 10 50 11 C67 10 76 22 78 34 C67 26 63 26 57 27 L44 24 Q34 25 23 35 Z', '#3A2921');
    fill('M47 13 Q50 12 53 13 L52 28 Q51 36 56 46 L61 60 L39 60 L44 45 Q49 34 47 13 Z', palette.cream);
    fill('M26 42 Q32 33 40 38 L39 47 Q32 44 26 49 Z', palette.honey);
    fill('M60 38 Q68 33 75 43 L74 49 Q67 44 61 47 Z', palette.honey);
    // Almond eyes with movable pupils, soft lids and small glints; blink follows the existing face state.
    for (const x of [34.5, 65.5]) {
      ctx.save(); ctx.translate(x, 47); ctx.scale(1, Math.max(.08, open));
      ellipse(0, 0, 6.1, 6.4, '#583923'); ellipse(0, .7, 5.05, 5.3, '#2A201A');
      ellipse(clamp(look[0], -1, 1) * 1.1, clamp(look[1], -1, 1) * .85 + 1, 3.3, 4, palette.ink);
      ellipse(-1.4, -1.3, 1.5, 1.5, '#FFFDF5'); ellipse(1.5, 2.3, .65, .65, palette.honey);
      ctx.restore(); stroke(`M${x - 6} 44 Q${x} 39 ${x + 6} 44`, '#80512D', 1.4);
    }
    // Speech opens the lower jaw, leaving the nose and muzzle stable.
    if (jaw > .025) {
      ellipse(50, 70, 11, 3 + jaw * 9, '#40251F');
      ellipse(50, 72 + jaw * 4, 6.4, 2.2 + jaw * 3.4, palette.rose);
      stroke(`M50 ${73 + jaw * 3} l0 3`, '#B36B6C', .8);
    }
    ellipse(40, 64, 13, 11, palette.cream); ellipse(60, 64, 13, 11, palette.cream);
    fill('M40 58 Q50 54 60 58 Q61 63 54 67 Q50 70 46 67 Q39 63 40 58 Z', palette.ink);
    ellipse(46, 59.2, 3.1, .95, '#5A4C40');
    stroke('M50 68 L50 71 M50 71 Q44 76 38 71 M50 71 Q56 76 62 71', '#775C47', 1.2);
    for (const x of [34, 39, 61, 66]) ellipse(x, x % 2 ? 65.5 : 62.5, .7, .7, '#B2A08B');
    if (walking > .05) {
      ellipse(40, 93 + gait * 2.3, 6, 4.3, palette.cream);
      ellipse(60, 93 - gait * 2.3, 6, 4.3, palette.cream);
      for (const x of [38, 42, 58, 62]) stroke(`M${x} ${92 + (x < 50 ? gait : -gait) * 2.3} l0 2`, '#C6AF94', .7);
    }
    ctx.restore();
  }
  R.beagle = { paint, palette };
  let canvas, context;
  function body(k, cx, cy, rad, st) {
    canvas ??= document.createElement('canvas');
    const size = Math.max(18, Math.ceil(rad * 2.65));
    if (canvas.width !== size) { canvas.width = size; canvas.height = size; }
    context ??= canvas.getContext('2d', { willReadFrequently: true });
    context.clearRect(0, 0, size, size); context.save(); context.scale(size / 100, size / 100);
    paint(context, st); context.restore();
    const pixels = context.getImageData(0, 0, size, size).data;
    const x0 = Math.round(cx - size / 2), y0 = Math.round(cy - size / 2);
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4, a = pixels[i + 3];
      if (a > 8) k.color(x0 + x, y0 + y, [pixels[i], pixels[i + 1], pixels[i + 2]], a);
    }
  }
  R.jarvis = {
    level: (st) => st.voice ?? (st.mode === 'talk' ? .4 : .1),
    body,
    cursor(k, cx, cy, hx, hy, st) { body(k, cx, cy, 7.5, st); k.put(hx, hy, k.L); },
    readout(k, gx, gy, icon, age, duration, small) {
      if (age < .15 || age > duration - .15) return;
      const rows = icon === 'heart' ? ['.##.##.', '#######', '.#####.', '..###..', '...#...'] : ['..#..', '.###.', '#####', '.###.', '..#..'];
      rows.forEach((row, y) => [...row].forEach((c, x) => { if (c === '#') k.put(Math.round(gx) + x - 3, Math.round(gy) + y - 8, k.L - 1); }));
    },
  };
})();

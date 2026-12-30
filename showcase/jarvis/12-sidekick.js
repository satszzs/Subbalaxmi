// The chosen sidekick: the LED matrix dither blob, without the drips, with the agent layer on top.
Subbalaxmi.register(Subbalaxmi.ditherKit({
  id: 'sidekick', label: 'Sidekick', matrix: false, pixel: 1.3, glow: 0, speed: 80,
  pal: [[27, 22, 19], [100, 66, 42], [200, 138, 75], [231, 184, 120], [255, 245, 230]],
  plugin: (kit) => Subbalaxmi.agentPlugin?.(kit) ?? null,
}));

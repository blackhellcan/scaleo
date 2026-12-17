// Scroll timelines write here; the arrow field reads it every frame.
// Kept apart from ArrowField.js so the page can load without Three.js.
export const progress = {
  intro: 0, // dots to arrows (driven by the splash timeline)
  darkIn: 0,
  dark2: 0,
  bloom: 0, // dots turn lime and grow into a solid lime ground
  limeMorph: 0, // 0 to 1: the lime screen shrinking into the arrow (Lime.jsx)
  seed: 0, // 1: the first Ignite arrow is lit (where the lime arrow lands)
  lightIn: 0,
  stagesIn: 0,
  stage: 0,
  casesIn: 0,
  ctaIn: 0,
  ctaOut: 0,
};

// Where the first Ignite arrow sits on screen, written by the field each frame
// so the lime screen can shrink into the arrow and land exactly on it (Lime.jsx).
// c: centre; x, z: the arrow's own right and down edges as screen vectors (px).
export const seedScreen = { ok: false, cx: 0, cy: 0, xx: 0, xy: 0, zx: 0, zy: 0 };

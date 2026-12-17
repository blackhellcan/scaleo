import * as THREE from 'three';
import { progress, seedScreen } from './progress.js';

/*
  One instanced field of Scaleo arrows sits behind the whole page.
  Every scene in the story (dots, hero arrows, dark perspective, ignite,
  skyscrapers, the logo "o") is the same grid in a different state.
  Scroll writes progress values into `progress`; each frame we blend the
  keyframe states, then ease the live state towards that target.
*/

THREE.ColorManagement.enabled = false;

const hex = (h) => {
  const c = new THREE.Color(h);
  return [c.r, c.g, c.b];
};
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
function mix(a, b, t) {
  if (t <= 0) return a;
  const o = {};
  for (const k in a) {
    const v = a[k];
    o[k] = Array.isArray(v) ? v.map((x, i) => lerp(x, b[k][i], t)) : lerp(v, b[k], t);
  }
  return o;
}

const GREEN = hex('#00d600');
const LIME = hex('#00d600'); // the green ground of the "Three stages" screen (--lime)
const BASE = {
  bg: hex('#ffffff'),
  side: hex('#e4e4e4'),
  top: hex('#e6e6e6'), // flat arrows: quiet, but readable as arrows at rest
  green: GREEN,
  tilt: 0.0001,
  dist: 40,
  yaw: 0,
  tx: 0,
  tz: 0,
  hover: 1,
  ignite: 0,
  rise: 0,
  logo: 0,
  grad: 0, // no corner fade in the hero: the field is even edge to edge
  fogN: 60,
  fogF: 140,
  scale: 0.34,
  dots: 0, // 1 holds the field as dots (the hero); arrows show only under the lens
  dot: hex('#e7e7e7'), // dot colour while held as dots
  bloom: 0, // 1: the dots have turned lime and grown until they fill the screen
};

const DARK = { ...BASE, bg: hex('#000000'), side: hex('#1d1d1d'), top: hex('#262626'), tilt: 1.02, dist: 22, yaw: -0.28, hover: 0, grad: 0, fogN: 14, fogF: 58 };
// the statement: dark and held as dots like the hero, but with the dark
// perspective (frames 1.5 to 2.5): leaving the hero, the camera tilts back
// and turns so the dot grid runs away towards the horizon. Arrows show only
// under the cursor torch (or the touch sweep)
// The camera stays as far from the grid as in the hero (dist 40), so the dots
// keep the hero's size and spacing at the centre of the screen and the same
// number of them shows; only the angle changes.
const DOT_DIST = 40;
const DARK_DOTS = { ...DARK, hover: 1, dots: 1, dot: hex('#333333'), dist: DOT_DIST, fogN: 44, fogF: 110 };

export const KEYS = {
  hero: { ...BASE, dots: 1 },
  dark: DARK_DOTS,
  dark2: DARK_DOTS,
  // after the statement: the dark dots turn lime and swell into a solid ground
  bloom: { ...DARK_DOTS, hover: 0, bloom: 1 },
  light: { ...BASE, dots: 1, side: hex('#f1f1f1'), top: hex('#f1f1f1'), tilt: 1.1, dist: DOT_DIST, yaw: -0.3, hover: 1, grad: 0, fogN: 16, fogF: 62 },
  // Ignite, Grow and Beyond growth stand on the same dotted ground as the
  // rest of the page: only the arrows a stage picks out (the ignite patch,
  // the skyscrapers, the logo) and the ones under the cursor become arrows
  ignite0: { ...BASE, dots: 1, side: hex('#f3f3f3'), top: hex('#f2f2f2'), tilt: 1.12, dist: DOT_DIST, yaw: -0.38, tx: -2, tz: 0, hover: 1, grad: 0, fogN: 40, fogF: 110 },
  ignite: null,
  grow: null,
  beyond: null,
  cta: null,
};
KEYS.ignite = { ...KEYS.ignite0, ignite: 1 };
KEYS.grow = { ...KEYS.ignite, tilt: 1.0, dist: DOT_DIST, yaw: -0.3, rise: 1 };
KEYS.beyond = {
  ...KEYS.grow,
  bg: hex('#191e21'),
  side: hex('#252c31'),
  top: hex('#293035'),
  dot: hex('#353d42'),
  tilt: 0.6,
  dist: DOT_DIST + 4,
  yaw: -0.12,
  tx: 4,
  tz: -0.5,
  ignite: 0,
  rise: 0,
  logo: 1,
  fogN: 30,
  fogF: 90,
};
// the CTA bookends the story: the hero's dots and lens again, on dark
KEYS.cta = { ...DARK_DOTS, tilt: 0.85, yaw: -0.2 };


// how far the camera moves on phones during the stages (world units)
const NARROW = { x: 9, z: 24, d: -10 };

function computeTarget(p) {
  let s = KEYS.hero;
  s = mix(s, KEYS.dark, p.darkIn);
  s = mix(s, KEYS.dark2, p.dark2);
  s = mix(s, KEYS.bloom, p.bloom);
  s = mix(s, KEYS.light, p.lightIn);
  s = mix(s, KEYS.ignite0, p.stagesIn);
  const st = p.stage;
  // the stages pin half-way through the lime-to-arrow morph, so the first
  // stretch of their scroll is the arrow landing; ignite starts after it
  s = mix(s, KEYS.ignite, clamp((st - 0.09) / 0.22));
  s = mix(s, KEYS.grow, clamp((st - 0.36) / 0.22));
  // Beyond growth: the ground darkens quickly (0.6 to 0.67) so the white copy
  // that stacks in from 0.63 lands on dark, while the camera eases back and
  // the logo builds over a longer stretch (0.6 to 0.78)
  const pre = s;
  s = mix(s, KEYS.beyond, clamp((st - 0.6) / 0.18));
  const fCol = clamp((st - 0.6) / 0.07);
  if (fCol > 0 && fCol < 1 && s !== pre) {
    for (const k of ['bg', 'side', 'top', 'dot']) s[k] = pre[k].map((x, i) => lerp(x, KEYS.beyond[k][i], fCol));
  } else if (fCol >= 1) {
    for (const k of ['bg', 'side', 'top', 'dot']) s[k] = KEYS.beyond[k];
  }
  // Travelling over the ground: through the three stages the camera keeps
  // moving and turns one way in Ignite, back the other in Grow and again in
  // Beyond growth, so the dotted floor is always on the move under the copy.
  // It starts at zero after the lime arrow has landed and fades out as the
  // case studies cover the field.
  const go = p.stagesIn * clamp((st - 0.09) / 0.08) * (1 - p.casesIn);
  if (go > 0) {
    const u = clamp((st - 0.09) / 0.91);
    const turn = Math.sin(u * Math.PI * 3);
    s = {
      ...s,
      yaw: s.yaw + go * 0.26 * turn,
      tx: s.tx + go * 2.4 * turn,
      tz: s.tz - go * 3.2 * Math.sin(u * Math.PI * 1.5),
      dist: s.dist + go * 3 * Math.sin(u * Math.PI * 6) * 0.5,
    };
  }
  // Phones: the stage copy fills the bottom half and the visuals (the ignite
  // patch, the skyscrapers, the logo) sit right of centre, off a narrow
  // screen. Slide the camera over so they land in the empty top half.
  const narrow = typeof window !== 'undefined' && window.innerWidth / window.innerHeight < 0.8;
  if (narrow) {
    const k = p.stagesIn * (1 - p.casesIn);
    // the Beyond growth logo stands taller, so it needs half the push back
    const z = NARROW.z * (1 - 0.5 * clamp((st - 0.6) / 0.18));
    if (k > 0) s = { ...s, tx: s.tx + k * NARROW.x, tz: s.tz + k * z, dist: s.dist + k * NARROW.d };
  }
  s = mix(s, KEYS.cta, p.ctaIn);
  return s;
}

// The stages are seen from the hero's camera distance so the dots match the
// rest of the page; the ignite patch and the skyscrapers are drawn this much
// larger so they still fill their side of the screen.
const SHAPE = 1.6;
// the first Ignite arrow, where the lime arrow lands, is drawn this much
// larger than the rest so the landing reads; it settles to size as Grow rises
const SEED = 2.8;
const SHAPE_GLSL = `const float SHAPE = ${SHAPE.toFixed(2)}; const float SEED = ${SEED.toFixed(2)};`;

const vert = /* glsl */ `
  ${SHAPE_GLSL}
  attribute vec2 aGrid;
  attribute float aRand;
  uniform float uMorph, uIgnite, uRise, uLogo, uHover, uScale, uGrad, uTime, uAmbient, uLensR, uSeed;
  uniform vec3 uMouse;
  uniform vec2 uRiseC, uLogoC;

  // Grow: a bar graph laid across the ignite patch, three rows deep. Its
  // bars rise one after another from left to right and get taller towards
  // the right, like a growth curve being drawn. x: how far up (0 to 1),
  // y: height.
  // Beyond growth: the logo's columns rise one after another around the "o",
  // counter-clockwise from the top, and the green corner arrow comes last,
  // so the skyscrapers are seen building the logo
  float logoRise(vec2 lg) {
    float an = fract((atan(lg.y, lg.x) - 1.5708) / 6.28318 + 1.0);
    return smoothstep(0.0, 1.0, clamp((uLogo * 1.5 - an) / 0.5, 0.0, 1.0));
  }

  vec2 graph(vec2 g, float rnd) {
    vec2 q = g - uRiseC;
    float xn = (q.x + 8.0) / 16.0;
    float inside = step(0.0, xn) * step(xn, 1.0) * step(abs(q.y), 1.5);
    float t = smoothstep(0.0, 1.0, clamp((uRise * 1.35 - xn) / 0.35, 0.0, 1.0));
    float h = (0.6 + 10.0 * pow(xn, 1.8) + rnd * 0.6) * t;
    return vec2(inside * t, inside * h);
  }
  // screen areas kept clear of the torch and the touch sweep: the headline
  // block and the header (rects in clip space, soft-edged)
  uniform vec4 uClear0, uClear1;
  float inRect(vec2 p, vec4 r) {
    vec2 e = vec2(0.035);
    vec2 a = smoothstep(r.xy - e, r.xy, p) * (1.0 - smoothstep(r.zw, r.zw + e, p));
    return a.x * a.y;
  }
  float clearAt(vec2 g) {
    vec4 cp = projectionMatrix * viewMatrix * vec4(g.x, 0.0, g.y, 1.0);
    vec2 ndc = cp.xy / cp.w;
    return 1.0 - max(inRect(ndc, uClear0), inRect(ndc, uClear1));
  }
  varying vec3 vNormal;
  varying float vTop, vGreen, vFocus, vDepth, vFade, vLogo, vRaise;

  void main() {
    vec2 g = aGrid;

    // pointer focus: a torch-like circle around the cursor
    float md = length(g - uMouse.xz);
    float clr = clearAt(g);
    float lens = (1.0 - smoothstep(0.0, uLensR, md)) * uHover * clr;

    // touch screens have no pointer to follow, so a band sweeps the field
    // bottom-left to top-right (the growth direction) every 10s
    float q = (g.x - g.y) * 0.7071;
    float c = -30.0 + mod(uTime, 10.0) * 7.0;
    float amb = exp(-pow((q - c) / 3.2, 2.0)) * uAmbient * clr;

    // diagonal wave used for the dot to arrow reveal; while the field is held
    // as dots (the hero), the lens and the touch band reveal arrows locally
    float wave = clamp((g.x * 0.5 - g.y * 0.35) / 60.0 + 0.5, 0.0, 1.0);
    float m = clamp((uMorph * 1.5 - wave) * 3.5, 0.0, 1.0);
    m = max(m, max(smoothstep(0.0, 0.35, lens), smoothstep(0.3, 0.9, amb)));

    // hero gradient: stronger towards the top right of the first screen
    float grad = clamp((g.x / 34.0 - g.y / 24.0) * 0.5 + 0.5, 0.0, 1.0);
    float sizeGrad = mix(1.0, 0.45 + 0.75 * grad, uGrad);
    vFade = mix(1.0, smoothstep(0.0, 0.85, grad), uGrad);

    // ignite: a patch that fills with green
    float rd = length(g - uRiseC);
    // the lit patch covers half as many arrows as it used to (radius / √2)
    float igR = uIgnite * 9.5 * SHAPE * 0.71;
    // the patch grows out from the one arrow at its centre (where the lime
    // arrow landed): no random offset right there, ragged further out
    float ignite = (1.0 - smoothstep(igR - 2.1 * SHAPE, igR, rd + aRand * 1.8 * SHAPE * smoothstep(0.5, 2.5, rd))) * step(0.001, uIgnite);
    ignite = max(ignite, uSeed * (1.0 - uLogo) * (1.0 - step(0.5, rd)));

    // grow: skyscrapers in the same patch
    vec2 gr = graph(g, aRand);
    float riseMask = gr.x;
    float riseH = gr.y;

    // beyond growth: the "o" ring with its square-cornered arrow, as in the logo
    vec2 lg = g - uLogoC;
    lg.y = -lg.y;                       // screen up is -z
    float lr = length(lg);
    float rOut = 7.0, rIn = 5.1;
    float ring = smoothstep(rIn - 0.5, rIn + 0.2, lr) * (1.0 - smoothstep(rOut - 0.2, rOut + 0.5, lr));
    float quad = step(0.0, lg.x) * step(0.0, lg.y);
    float sq = max(lg.x, lg.y);
    float arrow = quad * smoothstep(rIn - 0.5, rIn + 0.2, lr) * (1.0 - smoothstep(rOut - 0.2, rOut + 0.5, sq));
    float logoMask = max(ring * (1.0 - quad), arrow);
    float lt = logoRise(lg);
    float logoH = logoMask * (3.4 + aRand * 0.5) * lt;

    // the graph sinks as the logo builds
    float h = 0.05 + riseH * (1.0 - uLogo) + logoH;
    vLogo = logoMask * lt;
    // flat arrows lie on the ground; only raised columns get shaded sides
    vRaise = smoothstep(0.15, 0.9, h - 0.05);
    vGreen = max(max(ignite, riseMask) * (1.0 - uLogo), arrow * lt);

    // colour focus: full green under the lens; the touch band a clear light
    // green (about two fifths), still softer than the lens
    vFocus = max(lens, amb * 0.45);

    // staggered half grid on the ground; every arrow that forms a shape
    // (ignite patch, skyscrapers, logo ring) stays so the shapes read whole
    float keep = 1.0 - mod(floor(g.x + 0.5) + floor(g.y + 0.5), 2.0);
    float shaped = max(ignite, max(riseMask, logoMask * lt));
    float show = max(keep, smoothstep(0.05, 0.4, shaped));
    // while the field is held as dots, whatever a stage picks out is an arrow
    m = max(m, smoothstep(0.05, 0.4, shaped));

    float seedBig = uSeed * (1.0 - uLogo) * (1.0 - uRise) * (1.0 - step(0.5, rd));
    float s = uScale * m * sizeGrad * show * (1.0 + vFocus * 0.45) * mix(1.0, SEED, seedBig);
    vec3 p = position;
    p.xz *= s;
    // the lens fills and grows arrows but never raises them, so it looks the
    // same from the hero's top-down view and from every tilted one
    p.y *= h * m;
    vec3 world = vec3(g.x, 0.0, g.y) + p;

    vNormal = normal;
    vTop = step(0.5, normal.y);
    vec4 mv = viewMatrix * vec4(world, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const frag = /* glsl */ `
  uniform vec3 uSide, uTop, uGreen, uBg;
  uniform float uFogN, uFogF;
  varying vec3 vNormal;
  varying float vTop, vGreen, vFocus, vDepth, vFade, vLogo, vRaise;

  void main() {
    vec3 n = normalize(vNormal);
    float l = 0.62 + 0.38 * max(dot(n, normalize(vec3(-0.5, 0.9, 0.6))), 0.0);
    // ground arrows are one flat colour on every face: no edge outline, no shading
    vec3 base = mix(uTop, mix(uSide * l, uTop, vTop), vRaise);
    // the logo ring stands out in light grey on the dark ground
    vec3 ring = vec3(0.78, 0.8, 0.81);
    base = mix(base, mix(ring * (0.55 + 0.45 * l), ring * 1.15, vTop), clamp(vLogo, 0.0, 1.0));

    // tall columns stay pale with a green cap, as in the Grow frame
    vec3 greenCol = mix(mix(base, uGreen, 0.08), uGreen, vTop);
    vec3 col = mix(base, greenCol, clamp(vGreen, 0.0, 1.0));

    // circular gradient focus: green at the centre, fading out through the arrow tone
    float f = clamp(vFocus, 0.0, 1.0);
    vec3 focusCol = mix(mix(uTop, uGreen, 0.35), uGreen, smoothstep(0.35, 1.0, f));
    col = mix(col, focusCol, smoothstep(0.0, 0.25, f));

    float fade = max(vFade, max(f, vGreen));
    col = mix(uBg, col, fade);
    float fog = smoothstep(uFogN, uFogF, vDepth);
    col = mix(col, uBg, fog);
    gl_FragColor = vec4(col, 1.0);
  }
`;

const dotVert = /* glsl */ `
  ${SHAPE_GLSL}
  attribute vec2 aGrid;
  attribute float aRand;
  uniform float uMorph, uHover, uAmbient, uTime, uBloom, uLensR, uIgnite, uRise, uLogo, uSeed;
  uniform vec2 uRiseC, uLogoC;

  // Grow: a bar graph laid across the ignite patch, three rows deep. Its
  // bars rise one after another from left to right and get taller towards
  // the right, like a growth curve being drawn. x: how far up (0 to 1),
  // y: height.
  // Beyond growth: the logo's columns rise one after another around the "o",
  // counter-clockwise from the top, and the green corner arrow comes last,
  // so the skyscrapers are seen building the logo
  float logoRise(vec2 lg) {
    float an = fract((atan(lg.y, lg.x) - 1.5708) / 6.28318 + 1.0);
    return smoothstep(0.0, 1.0, clamp((uLogo * 1.5 - an) / 0.5, 0.0, 1.0));
  }

  vec2 graph(vec2 g, float rnd) {
    vec2 q = g - uRiseC;
    float xn = (q.x + 8.0) / 16.0;
    float inside = step(0.0, xn) * step(xn, 1.0) * step(abs(q.y), 1.5);
    float t = smoothstep(0.0, 1.0, clamp((uRise * 1.35 - xn) / 0.35, 0.0, 1.0));
    float h = (0.6 + 10.0 * pow(xn, 1.8) + rnd * 0.6) * t;
    return vec2(inside * t, inside * h);
  }
  uniform vec3 uMouse;
  // screen areas kept clear of the torch and the touch sweep: the headline
  // block and the header (rects in clip space, soft-edged)
  uniform vec4 uClear0, uClear1;
  float inRect(vec2 p, vec4 r) {
    vec2 e = vec2(0.035);
    vec2 a = smoothstep(r.xy - e, r.xy, p) * (1.0 - smoothstep(r.zw, r.zw + e, p));
    return a.x * a.y;
  }
  float clearAt(vec2 g) {
    vec4 cp = projectionMatrix * viewMatrix * vec4(g.x, 0.0, g.y, 1.0);
    vec2 ndc = cp.xy / cp.w;
    return 1.0 - max(inRect(ndc, uClear0), inRect(ndc, uClear1));
  }
  varying float vFade, vBloom, vDepth;
  void main() {
    vec2 g = aGrid;
    float wave = clamp((g.x * 0.5 - g.y * 0.35) / 60.0 + 0.5, 0.0, 1.0);
    float m = clamp((uMorph * 1.5 - wave) * 3.5, 0.0, 1.0);
    // match the arrows: where the lens or touch band shows an arrow, its dot goes
    float clr = clearAt(g);
    float lens = (1.0 - smoothstep(0.0, uLensR, length(g - uMouse.xz))) * uHover * clr;
    float q = (g.x - g.y) * 0.7071;
    float amb = exp(-pow((q - (-30.0 + mod(uTime, 10.0) * 7.0)) / 3.2, 2.0)) * uAmbient * clr;
    m = max(m, max(smoothstep(0.0, 0.35, lens), smoothstep(0.3, 0.9, amb)));
    float grad = clamp((g.x / 34.0 - g.y / 24.0) * 0.5 + 0.5, 0.0, 1.0);
    float keep = 1.0 - mod(floor(g.x + 0.5) + floor(g.y + 0.5), 2.0); // same half grid as the arrows
    // the same shapes the arrows draw (ignite patch, skyscrapers, logo): their
    // dots give way to arrows
    float rd = length(g - uRiseC);
    // the lit patch covers half as many arrows as it used to (radius / √2)
    float igR = uIgnite * 9.5 * SHAPE * 0.71;
    // the patch grows out from the one arrow at its centre (where the lime
    // arrow landed): no random offset right there, ragged further out
    float ignite = (1.0 - smoothstep(igR - 2.1 * SHAPE, igR, rd + aRand * 1.8 * SHAPE * smoothstep(0.5, 2.5, rd))) * step(0.001, uIgnite);
    ignite = max(ignite, uSeed * (1.0 - uLogo) * (1.0 - step(0.5, rd)));
    float riseMask = graph(g, aRand).x;
    vec2 lg = g - uLogoC;
    lg.y = -lg.y;
    float lr = length(lg);
    float ring = smoothstep(4.6, 5.3, lr) * (1.0 - smoothstep(6.8, 7.5, lr));
    float quad = step(0.0, lg.x) * step(0.0, lg.y);
    float arrow = quad * smoothstep(4.6, 5.3, lr) * (1.0 - smoothstep(6.8, 7.5, max(lg.x, lg.y)));
    float logoMask = max(ring * (1.0 - quad), arrow);
    float shaped = max(ignite, max(riseMask, logoMask * logoRise(lg)));
    m = max(m, smoothstep(0.05, 0.4, shaped));
    float s = 0.09 * (1.0 - m) * keep; // even dots, half the original size
    // bloom: every dot turns lime first, then they all swell together,
    // evenly, until neighbours overlap and the ground is solid. On the half
    // grid a gap closes once a dot is 2 units across.
    float grow = smoothstep(0.2, 1.0, uBloom);
    s = mix(s, 2.4 * keep, grow * grow);
    vBloom = smoothstep(0.0, 0.2, uBloom);
    vFade = 1.0;
    vec3 world = vec3(g.x, 0.002, g.y) + position * s;
    vec4 mv = viewMatrix * vec4(world, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;
const dotFrag = /* glsl */ `
  uniform vec3 uDot, uLime, uBg;
  uniform float uFogN, uFogF;
  varying float vBloom, vDepth;
  void main() {
    // distant dots fade into the ground, like the arrows, so the tilted grid
    // reads as depth instead of a grey haze at the top; the lime bloom fills
    // all the way back
    float fog = smoothstep(uFogN, uFogF, vDepth) * (1.0 - vBloom);
    gl_FragColor = vec4(mix(mix(uDot, uLime, vBloom), uBg, fog), 1.0);
  }
`;

function arrowGeometry() {
  // The logo arrow: a square corner with a quarter-circle inner edge.
  const ri = 0.735;
  const s = new THREE.Shape();
  s.moveTo(0, ri);
  s.lineTo(0, 1);
  s.lineTo(1, 1);
  s.lineTo(1, 0);
  s.lineTo(ri, 0);
  s.absarc(0, 0, ri, 0, Math.PI / 2, false);
  const g = new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false, curveSegments: 5 });
  g.translate(-0.5, -0.5, 0);
  g.rotateX(-Math.PI / 2);
  return g;
}

export class ArrowField {
  constructor(canvas) {
    this.canvas = canvas;
    this.small = window.matchMedia('(max-width: 760px)').matches;
    this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // a mouse gets the hover lens; touch screens get the ambient ripple
    this.finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, this.small ? 1.5 : 1.75));

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(35, 1, 0.1, 400);

    const cols = this.small ? 70 : 112;
    const rows = this.small ? 90 : 128;
    const n = cols * rows;
    const grid = new Float32Array(n * 2);
    const rand = new Float32Array(n);
    let i = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        grid[i * 2] = c - cols / 2;
        grid[i * 2 + 1] = r - rows + 26;
        // deterministic pseudo random per arrow
        const x = Math.sin(c * 12.9898 + r * 78.233) * 43758.5453;
        rand[i] = x - Math.floor(x);
        i++;
      }
    }

    this.state = { ...KEYS.hero };
    this.u = {
      uTime: { value: 0 },
      uMorph: { value: 0 },
      uIgnite: { value: 0 },
      uRise: { value: 0 },
      uLogo: { value: 0 },
      uHover: { value: 1 },
      uLensR: { value: 5.5 },
      uAmbient: { value: 0 },
      uClear0: { value: new THREE.Vector4(9, 9, 9, 9) },
      uClear1: { value: new THREE.Vector4(9, 9, 9, 9) },
      uScale: { value: BASE.scale },
      uGrad: { value: 1 },
      uMouse: { value: new THREE.Vector3(999, 0, 999) },
      // on a grid point (and on the half grid that is drawn), so one real
      // arrow sits at the exact centre of the ignite patch
      uRiseC: { value: new THREE.Vector2(8, 2) },
      uSeed: { value: 0 },
      // the logo sits in the right-hand part of the screen, clear of the copy
      uLogoC: { value: new THREE.Vector2(13.5, -1) },
      uSide: { value: new THREE.Color() },
      uTop: { value: new THREE.Color() },
      uGreen: { value: new THREE.Color(...GREEN) },
      uBg: { value: new THREE.Color() },
      uDot: { value: new THREE.Color() },
      uLime: { value: new THREE.Color(...LIME) },
      uBloom: { value: 0 },
      uFogN: { value: 60 },
      uFogF: { value: 140 },
    };

    const base = arrowGeometry();
    const geo = new THREE.InstancedBufferGeometry();
    geo.index = base.index;
    geo.setAttribute('position', base.getAttribute('position'));
    geo.setAttribute('normal', base.getAttribute('normal'));
    geo.setAttribute('aGrid', new THREE.InstancedBufferAttribute(grid, 2));
    geo.setAttribute('aRand', new THREE.InstancedBufferAttribute(rand, 1));
    geo.instanceCount = n;
    this.arrows = new THREE.Mesh(geo, new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms: this.u }));
    this.arrows.frustumCulled = false;
    this.scene.add(this.arrows);

    const dbase = new THREE.CircleGeometry(0.5, 14);
    dbase.rotateX(-Math.PI / 2);
    const dgeo = new THREE.InstancedBufferGeometry();
    dgeo.index = dbase.index;
    dgeo.setAttribute('position', dbase.getAttribute('position'));
    dgeo.setAttribute('aGrid', new THREE.InstancedBufferAttribute(grid, 2));
    dgeo.setAttribute('aRand', new THREE.InstancedBufferAttribute(rand, 1));
    dgeo.instanceCount = n;
    this.dots = new THREE.Mesh(dgeo, new THREE.ShaderMaterial({ vertexShader: dotVert, fragmentShader: dotFrag, uniforms: this.u }));
    this.dots.frustumCulled = false;
    this.scene.add(this.dots);

    this.ray = new THREE.Raycaster();
    this.plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    this.pointer = new THREE.Vector2(9, 9);
    this.hit = new THREE.Vector3(999, 0, 999);
    this.mouseTarget = new THREE.Vector3(999, 0, 999);
    this.hasPointer = false;
    this.visible = 1;

    this.onResize = this.onResize.bind(this);
    this.onPointer = this.onPointer.bind(this);
    this.onLeave = () => (this.hasPointer = false);
    window.addEventListener('resize', this.onResize);
    window.addEventListener('pointermove', this.onPointer, { passive: true });
    document.addEventListener('pointerleave', this.onLeave);
    this.onResize();

    this.clock = new THREE.Clock();
    this.tick = this.tick.bind(this);
    this.raf = requestAnimationFrame(this.tick);
  }

  onResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // keep the field filling narrow screens
    this.camera.fov = w / h < 0.8 ? 50 : 35;
    this.camera.updateProjectionMatrix();
  }

  onPointer(e) {
    if (e.pointerType === 'touch') return;
    this.pointer.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
    this.hasPointer = true;
  }

  // an element's box (plus padding) in clip space, for the shader's clear areas
  clearRect(v, selector, pad) {
    const els = document.querySelectorAll(selector);
    if (!els.length) return v.set(9, 9, 9, 9);
    // union of the matched elements' boxes
    const r = { left: Infinity, top: Infinity, right: -Infinity, bottom: -Infinity };
    const vh = window.innerHeight;
    for (const el of els) {
      const b = el.getBoundingClientRect();
      // only text actually on screen counts
      if (!b.width || b.bottom < 0 || b.top > vh) continue;
      r.left = Math.min(r.left, b.left);
      r.top = Math.min(r.top, b.top);
      r.right = Math.max(r.right, b.right);
      r.bottom = Math.max(r.bottom, b.bottom);
    }
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (r.right < r.left || r.bottom < 0 || r.top > h) return v.set(9, 9, 9, 9);
    v.set(((r.left - pad) / w) * 2 - 1, 1 - ((r.bottom + pad) / h) * 2, ((r.right + pad) / w) * 2 - 1, 1 - ((r.top - pad) / h) * 2);
    return v;
  }

  placeCamera(s) {
    const t = Math.max(s.tilt, 0.0001);
    const c = this.camera;
    c.position.set(s.tx + Math.sin(t) * Math.sin(s.yaw) * s.dist, Math.cos(t) * s.dist, s.tz + Math.sin(t) * Math.cos(s.yaw) * s.dist);
    // "up" lies on the ground plane so a straight-down view stays stable
    c.up.set(-Math.sin(s.yaw), 0, -Math.cos(s.yaw));
    c.lookAt(s.tx, 0, s.tz);
  }

  // the first Ignite arrow's centre and edge vectors in screen pixels
  reportSeed() {
    const c = this.u.uRiseC.value;
    const side = this.u.uScale.value * SEED;
    const v = (this._sv ??= new THREE.Vector3());
    const W = window.innerWidth;
    const H = window.innerHeight;
    const at = (x, z) => {
      v.set(x, 0, z).project(this.camera);
      return [((v.x + 1) / 2) * W, ((1 - v.y) / 2) * H];
    };
    const [cx, cy] = at(c.x, c.y);
    const [rx, ry] = at(c.x + side, c.y);
    const [dx, dy] = at(c.x, c.y + side);
    Object.assign(seedScreen, { ok: true, cx, cy, xx: rx - cx, xy: ry - cy, zx: dx - cx, zy: dy - cy });
  }

  tick() {
    this.raf = requestAnimationFrame(this.tick);
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const p = progress;
    const vis = clamp(1 - p.casesIn + p.ctaIn) * (1 - p.ctaOut);
    if (Math.abs(vis - this.visible) > 0.001) {
      this.visible = vis;
      this.canvas.style.opacity = vis.toFixed(3);
    }
    if (vis <= 0.001) return;

    const target = computeTarget(p);
    const k = this.reduced ? 1 : 1 - Math.exp(-dt * 5);
    for (const key in target) {
      const v = target[key];
      if (Array.isArray(v)) this.state[key] = this.state[key].map((x, i) => lerp(x, v[i], k));
      else this.state[key] = lerp(this.state[key], v, k);
    }
    const s = this.state;
    const u = this.u;
    u.uTime.value += dt;
    // the hero holds dots; leaving it, the field turns to arrows as before
    u.uMorph.value = p.intro * (1 - s.dots);
    u.uIgnite.value = s.ignite;
    u.uRise.value = s.rise;
    u.uLogo.value = s.logo;
    u.uHover.value = s.hover * (this.hasPointer ? 1 : 0);
    // the lens is 5.5 units across in the hero (dist 40); scale it with the
    // camera distance so it covers the same share of the screen everywhere
    u.uLensR.value = 5.5 * (s.dist / 40);
    u.uAmbient.value = this.finePointer || this.reduced ? 0 : s.hover;
    // the headline block, measured tight to its text and buttons (its own box
    // spans the screen), and the whole header strip
    // once the hero's content has faded, the statement paragraph takes its place
    const heroOn = +getComputedStyle(this.heroContent ??= document.querySelector('.hero__content')).opacity > 0.05;
    this.clearRect(
      u.uClear0.value,
      heroOn
        ? '.hero__title .line > span, .hero__lede, .hero__actions > *'
        : '.statement__text > span, .stage[aria-hidden="false"] > *',
      36,
    );
    this.clearRect(u.uClear1.value, '.header', 12);
    u.uScale.value = s.scale;
    u.uGrad.value = s.grad;
    u.uFogN.value = s.fogN;
    u.uFogF.value = s.fogF;
    u.uSide.value.setRGB(...s.side);
    u.uTop.value.setRGB(...s.top);
    u.uBloom.value = s.bloom;
    // once the dots have closed up, the ground itself goes lime so no seam shows
    const bgLime = clamp((s.bloom - 0.9) / 0.1);
    u.uBg.value.setRGB(...s.bg.map((c, i) => lerp(c, LIME[i], bgLime)));
    u.uDot.value.setRGB(...s.dot);
    this.renderer.setClearColor(u.uBg.value, 1);

    this.placeCamera(s);
    this.camera.updateMatrixWorld();
    u.uSeed.value = p.seed;
    this.reportSeed();

    if (this.hasPointer && s.hover > 0.01) {
      this.ray.setFromCamera(this.pointer, this.camera);
      if (this.ray.ray.intersectPlane(this.plane, this.hit)) this.mouseTarget.copy(this.hit);
    }
    u.uMouse.value.lerp(this.mouseTarget, 1 - Math.exp(-dt * 10));

    this.renderer.render(this.scene, this.camera);
  }

  destroy() {
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('pointermove', this.onPointer);
    document.removeEventListener('pointerleave', this.onLeave);
    this.renderer.dispose();
  }
}

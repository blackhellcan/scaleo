import { useEffect, useRef } from 'react';
import { LOGO_PATHS } from './logoPaths.js';

/*
  The process icon, drawn in the same dots as the rest of the page. Each step
  has a shape (a speech bubble, a signed-off plan, a site with rising bars, the
  Scaleo "o"). Between steps its dots scatter into a loose cloud and settle
  into the next shape, scrubbed by scroll through `pos` (the eased step index).
*/

const BOX = 200; // shapes are drawn in a 200 x 200 box
const GRID = 6.5; // dot spacing in that box

const draw = [
  // 1 intro call: a speech bubble
  (c) => {
    c.beginPath();
    c.roundRect(18, 28, 164, 112, 24);
    c.moveTo(56, 140);
    c.lineTo(46, 182);
    c.lineTo(96, 140);
    c.stroke();
  },
  // 2 scope and quote: a page with a tick and two lines of text
  (c) => {
    c.beginPath();
    c.roundRect(42, 12, 116, 176, 14);
    c.moveTo(68, 78);
    c.lineTo(92, 102);
    c.lineTo(134, 58);
    c.moveTo(68, 134);
    c.lineTo(132, 134);
    c.moveTo(68, 160);
    c.lineTo(112, 160);
    c.stroke();
  },
  // 3 plan and build: a browser window with bars rising inside it
  (c) => {
    c.beginPath();
    c.roundRect(12, 30, 176, 140, 14);
    c.moveTo(12, 66);
    c.lineTo(188, 66);
    c.stroke();
    c.fillRect(44, 128, 24, 24);
    c.fillRect(88, 108, 24, 44);
    c.fillRect(132, 86, 24, 66);
  },
  // 4 launch and support: the Scaleo "o" with its arrow
  (c) => {
    const s = 172 / 256;
    c.save();
    c.translate(14, 14);
    c.scale(s, s);
    c.translate(-1129.5, -88.69);
    c.fill(new Path2D(LOGO_PATHS.oRing));
    c.fill(new Path2D(LOGO_PATHS.oArrow));
    c.restore();
  },
];

// grid points covered by one shape, in a fixed shuffled order
function sample(fn, seed) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = BOX;
  const c = cv.getContext('2d');
  c.strokeStyle = c.fillStyle = '#000';
  c.lineWidth = 15;
  c.lineJoin = c.lineCap = 'round';
  fn(c);
  const data = c.getImageData(0, 0, BOX, BOX).data;
  const pts = [];
  for (let y = GRID / 2; y < BOX; y += GRID) {
    for (let x = GRID / 2; x < BOX; x += GRID) {
      if (data[(Math.floor(y) * BOX + Math.floor(x)) * 4 + 3] > 120) pts.push([x / BOX, y / BOX]);
    }
  }
  let r = seed;
  const rnd = () => ((r = (r * 16807) % 2147483647) / 2147483647);
  for (let i = pts.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [pts[i], pts[j]] = [pts[j], pts[i]];
  }
  return pts;
}

export default function ProcessDots({ pos }) {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    const c = cv.getContext('2d');
    const shapes = draw.map((fn, i) => sample(fn, 9301 + i * 49297));
    const n = Math.max(...shapes.map((s) => s.length));
    // every dot has a place in each shape; shapes with fewer dots hide the rest
    const parts = Array.from({ length: n }, (_, j) => ({
      at: shapes.map((s) => s[j % s.length]),
      on: shapes.map((s) => (j < s.length ? 1 : 0)),
      ang: Math.random() * Math.PI * 2,
      rad: 0.15 + Math.random() * 0.45,
      lag: Math.random() * 0.25,
    }));

    let w = 0;
    let dpr = 1;
    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.clientWidth;
      cv.width = cv.height = Math.round(w * dpr);
      last = -1;
    };

    let last = -1;
    let raf = 0;
    let visible = false;
    const frame = () => {
      raf = visible ? requestAnimationFrame(frame) : 0;
      const at = pos.current;
      if (Math.abs(at - last) < 1e-4) return;
      last = at;
      const k = Math.min(Math.floor(at), shapes.length - 2);
      const f = at - k;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, w, w);
      c.fillStyle = '#00d600';
      const dot = (w / BOX) * GRID * 0.28;
      for (const p of parts) {
        // each dot leaves a little later than the last, so the shape breaks up
        const t = Math.min(1, Math.max(0, (f - p.lag) / (1 - 0.25)));
        const e = t * t * (3 - 2 * t);
        const a = p.at[k];
        const b = p.at[k + 1];
        const spread = Math.sin(Math.PI * t) * p.rad;
        const x = a[0] + (b[0] - a[0]) * e + Math.cos(p.ang) * spread;
        const y = a[1] + (b[1] - a[1]) * e + Math.sin(p.ang) * spread;
        const o = p.on[k] + (p.on[k + 1] - p.on[k]) * e;
        if (o < 0.02) continue;
        c.globalAlpha = o * (1 - Math.sin(Math.PI * t) * 0.45);
        c.beginPath();
        c.arc(x * w, y * w, dot, 0, Math.PI * 2);
        c.fill();
      }
      c.globalAlpha = 1;
    };

    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(cv);
    const ro = new ResizeObserver(size);
    ro.observe(cv);
    size();
    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [pos]);

  return <canvas className="process__dots" ref={ref} aria-hidden="true" />;
}

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { cn } from '../../lib/utils';

interface Point {
  x: number;
  y: number;
}

interface LeafNode {
  x: number;
  y: number;
  angleDeg: number;
  t: number;
  scale: number;
}

interface TwigSpec {
  id: number;
  mainPath: string;
  twistPath: string;
  leaves: LeafNode[];
  durationMs: number;
  twigColor: string;
  twistColor: string;
}

interface DriftLeafSpec {
  id: number;
  p0: Point;
  p1: Point;
  p2: Point;
  p3: Point;
  durationMs: number;
  scale: number;
  baseSpin: number;
  spinDelta: number;
}

const PATH_LEN = 100;
const PATH_GAP = 200;

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function clamp01(v: number) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function easeInOutSine(t: number) {
  const x = clamp01(t);
  return 0.5 - 0.5 * Math.cos(Math.PI * x);
}

/**
 * Evaluates a Catmull-Rom spline chain at global u in [0, 1].
 */
function sampleCatmullRom(pts: Point[], u: number): { x: number; y: number; dx: number; dy: number } {
  const n = pts.length - 1;
  const scaled = clamp01(u) * n;
  const seg = Math.min(n - 1, Math.floor(scaled));
  const t = scaled - seg;

  const p0 = pts[Math.max(0, seg - 1)];
  const p1 = pts[seg];
  const p2 = pts[seg + 1];
  const p3 = pts[Math.min(n, seg + 2)];

  const t2 = t * t;
  const t3 = t2 * t;

  const x =
    0.5 *
    (2 * p1.x +
      (-p0.x + p2.x) * t +
      (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
      (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3);
  const y =
    0.5 *
    (2 * p1.y +
      (-p0.y + p2.y) * t +
      (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
      (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3);

  const dx =
    0.5 *
    ((-p0.x + p2.x) +
      2 * (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t +
      3 * (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t2);
  const dy =
    0.5 *
    ((-p0.y + p2.y) +
      2 * (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t +
      3 * (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t2);

  return { x, y, dx, dy };
}

function pointsToSmoothSvgPath(samples: Point[]): string {
  if (samples.length < 2) return '';
  let d = `M ${samples[0].x.toFixed(1)} ${samples[0].y.toFixed(1)}`;
  for (let i = 1; i < samples.length - 1; i++) {
    const midX = (samples[i].x + samples[i + 1].x) / 2;
    const midY = (samples[i].y + samples[i + 1].y) / 2;
    d += ` Q ${samples[i].x.toFixed(1)} ${samples[i].y.toFixed(1)}, ${midX.toFixed(1)} ${midY.toFixed(1)}`;
  }
  const last = samples[samples.length - 1];
  d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
  return d;
}

/**
 * Generates an organic curved & gently twisted botanical twig within (w, h),
 * sweeping across open margins and diagonal arcs of the hero.
 */
function generateTwigSpec(id: number, slot: 0 | 1, w: number, h: number): TwigSpec {
  const px = (frac: number) => frac * w;
  const py = (frac: number) => frac * h;

  const corridors: Array<() => Point[]> =
    w >= 768
      ? [
          // Left margin sweeping upward in a serpentine botanical arc
          () => [
            { x: px(rand(0.02, 0.08)), y: py(rand(0.76, 0.92)) },
            { x: px(rand(0.11, 0.19)), y: py(rand(0.56, 0.68)) },
            { x: px(rand(0.05, 0.14)), y: py(rand(0.36, 0.48)) },
            { x: px(rand(0.14, 0.24)), y: py(rand(0.18, 0.30)) },
            { x: px(rand(0.24, 0.36)), y: py(rand(0.06, 0.16)) },
          ],
          // Upper-right sweeping down along the right flank
          () => [
            { x: px(rand(0.72, 0.86)), y: py(rand(0.05, 0.14)) },
            { x: px(rand(0.84, 0.94)), y: py(rand(0.22, 0.34)) },
            { x: px(rand(0.76, 0.86)), y: py(rand(0.42, 0.56)) },
            { x: px(rand(0.86, 0.96)), y: py(rand(0.64, 0.76)) },
            { x: px(rand(0.70, 0.84)), y: py(rand(0.82, 0.94)) },
          ],
          // Lower-left weaving beneath/around the frosted card to lower-right
          () => [
            { x: px(rand(0.04, 0.14)), y: py(rand(0.86, 0.96)) },
            { x: px(rand(0.22, 0.34)), y: py(rand(0.72, 0.84)) },
            { x: px(rand(0.44, 0.58)), y: py(rand(0.84, 0.95)) },
            { x: px(rand(0.68, 0.80)), y: py(rand(0.72, 0.84)) },
            { x: px(rand(0.86, 0.96)), y: py(rand(0.82, 0.93)) },
          ],
          // Right edge arching up and curving inward above hero title
          () => [
            { x: px(rand(0.88, 0.97)), y: py(rand(0.62, 0.82)) },
            { x: px(rand(0.78, 0.88)), y: py(rand(0.46, 0.58)) },
            { x: px(rand(0.86, 0.95)), y: py(rand(0.28, 0.40)) },
            { x: px(rand(0.74, 0.86)), y: py(rand(0.12, 0.22)) },
            { x: px(rand(0.56, 0.70)), y: py(rand(0.05, 0.13)) },
          ],
          // Upper-left cascading downward along left margin
          () => [
            { x: px(rand(0.12, 0.24)), y: py(rand(0.06, 0.14)) },
            { x: px(rand(0.04, 0.13)), y: py(rand(0.22, 0.34)) },
            { x: px(rand(0.14, 0.22)), y: py(rand(0.42, 0.56)) },
            { x: px(rand(0.05, 0.15)), y: py(rand(0.64, 0.76)) },
            { x: px(rand(0.16, 0.28)), y: py(rand(0.82, 0.93)) },
          ],
        ]
      : [
          // Compact mobile corridors around top/bottom/edges
          () => [
            { x: px(rand(0.04, 0.14)), y: py(rand(0.84, 0.95)) },
            { x: px(rand(0.24, 0.42)), y: py(rand(0.74, 0.86)) },
            { x: px(rand(0.58, 0.76)), y: py(rand(0.82, 0.93)) },
            { x: px(rand(0.82, 0.96)), y: py(rand(0.68, 0.82)) },
          ],
          () => [
            { x: px(rand(0.82, 0.95)), y: py(rand(0.10, 0.20)) },
            { x: px(rand(0.62, 0.80)), y: py(rand(0.16, 0.26)) },
            { x: px(rand(0.28, 0.48)), y: py(rand(0.10, 0.20)) },
            { x: px(rand(0.05, 0.18)), y: py(rand(0.18, 0.30)) },
          ],
        ];

  const pickedIndex = (id + slot * 2 + Math.floor(Math.random() * 2)) % corridors.length;
  const waypoints = corridors[pickedIndex]();

  const steps = 46;
  const mainSamples: Point[] = [];
  const twistSamples: Point[] = [];
  const twistCycles = rand(4.0, 6.2);
  const twistAmp = rand(7.5, 12.0);

  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const { x, y, dx, dy } = sampleCatmullRom(waypoints, u);
    mainSamples.push({ x, y });

    const mag = Math.hypot(dx, dy) || 1;
    const nx = -dy / mag;
    const ny = dx / mag;
    const envelope = Math.sin(u * Math.PI);
    const offset = Math.sin(u * Math.PI * 2 * twistCycles) * twistAmp * envelope;
    twistSamples.push({
      x: x + nx * offset,
      y: y + ny * offset,
    });
  }

  const leafSpots = [0.22, 0.44, 0.66, 0.86];
  const leaves: LeafNode[] = leafSpots.map((t, idx) => {
    const { x, y, dx, dy } = sampleCatmullRom(waypoints, t);
    const baseAngle = (Math.atan2(dy, dx) * 180) / Math.PI;
    const side: 1 | -1 = idx % 2 === 0 ? 1 : -1;
    return {
      x,
      y,
      angleDeg: baseAngle + side * rand(32, 48),
      t,
      scale: rand(0.85, 1.15),
    };
  });

  const isWarmUmber = slot === 0;
  return {
    id,
    mainPath: pointsToSmoothSvgPath(mainSamples),
    twistPath: pointsToSmoothSvgPath(twistSamples),
    leaves,
    durationMs: rand(7800, 9400),
    twigColor: isWarmUmber ? '#855a3c' : '#58755d',
    twistColor: isWarmUmber ? '#67846d' : '#966d50',
  };
}

function generateDriftLeafSpec(id: number, w: number, h: number): DriftLeafSpec {
  const fromLeft = id % 2 === 0;
  const startX = fromLeft ? rand(10, w * 0.14) : rand(w * 0.86, w - 10);
  const endX = fromLeft ? rand(w * 0.66, w - 10) : rand(10, w * 0.34);
  const startY = rand(h * 0.14, h * 0.58);
  const endY = rand(h * 0.2, h * 0.78);

  return {
    id,
    p0: { x: startX, y: startY },
    p1: {
      x: startX + (endX - startX) * 0.34,
      y: startY + rand(-h * 0.15, h * 0.14),
    },
    p2: {
      x: startX + (endX - startX) * 0.68,
      y: endY + rand(-h * 0.14, h * 0.15),
    },
    p3: { x: endX, y: endY },
    durationMs: rand(9500, 12000),
    scale: rand(0.95, 1.22),
    baseSpin: rand(-35, 35),
    spinDelta: rand(45, 95) * (fromLeft ? 1 : -1),
  };
}

function evalCubic(p0: Point, p1: Point, p2: Point, p3: Point, t: number): Point {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  return {
    x: uu * u * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + tt * t * p3.x,
    y: uu * u * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + tt * t * p3.y,
  };
}

interface TwigDomRefs {
  main: SVGPathElement | null;
  twist: SVGPathElement | null;
  leaves: Array<SVGGElement | null>;
  leafHidden: boolean[];
}

/**
 * Hero-only procedural botanical screensaver layer:
 * Curved, twisted twigs with outlined greenery draw smoothly across open margins,
 * vanish from their trailing end, and originate anew from another location,
 * accompanied by a single gently drifting leaf.
 *
 * Uses a single consolidated rAF loop, deferred post-paint start, normalized
 * pathLength=100 (zero getTotalLength layout calls), and debounced ResizeObserver.
 */
export function HeroBotanicalScreensaver({ className }: { className?: string }) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [size, setSize] = useState({ w: 1440, h: 860 });

  const idCounterRef = useRef(4);
  const twig0SpecRef = useRef<TwigSpec>(generateTwigSpec(1, 0, 1440, 860));
  const twig1SpecRef = useRef<TwigSpec>(generateTwigSpec(2, 1, 1440, 860));
  const driftSpecRef = useRef<DriftLeafSpec>(generateDriftLeafSpec(1, 1440, 860));

  const twig0ElapsedRef = useRef(1400);
  const twig1ElapsedRef = useRef(-2400);
  const driftElapsedRef = useRef(0);

  const twig0Refs = useRef<TwigDomRefs>({
    main: null,
    twist: null,
    leaves: [],
    leafHidden: [true, true, true, true],
  });
  const twig1Refs = useRef<TwigDomRefs>({
    main: null,
    twist: null,
    leaves: [],
    leafHidden: [true, true, true, true],
  });
  const driftGroupRef = useRef<SVGGElement>(null);

  // Defer startup past initial paint so first paint + hero text reveal have zero contention
  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 350);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    let resizeTimer = 0;

    const applySize = (force = false) => {
      const rect = node.getBoundingClientRect();
      const nextW = Math.round(rect.width);
      const nextH = Math.round(rect.height);
      if (nextW <= 0 || nextH <= 0) return;

      setSize((prev) => {
        // Ignore mobile browser URL-bar height-only jitter while scrolling
        if (!force && Math.abs(nextW - prev.w) < 4 && Math.abs(nextH - prev.h) < 100) {
          return prev;
        }
        return { w: nextW, h: nextH };
      });
    };

    applySize(true);

    const ro = new ResizeObserver(() => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => applySize(false), 150);
    });
    ro.observe(node);

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(node);

    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);

    const onModalChange = (event: Event) => {
      const detail = (event as CustomEvent<{ open: boolean }>).detail;
      setModalOpen(Boolean(detail?.open));
    };
    window.addEventListener('portfolio:modal-change', onModalChange);

    return () => {
      window.clearTimeout(resizeTimer);
      ro.disconnect();
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('portfolio:modal-change', onModalChange);
    };
  }, []);

  const isDesktop = size.w >= 1024;
  const isMobile = size.w < 768;
  const isAnimating = !prefersReducedMotion && ready && inView && tabVisible && !modalOpen;

  // Regenerate geometry directly on DOM refs when viewport size genuinely changes
  useEffect(() => {
    const refreshTwigDom = (spec: TwigSpec, refs: TwigDomRefs) => {
      if (refs.main) {
        refs.main.setAttribute('d', spec.mainPath);
        refs.main.setAttribute('stroke', spec.twigColor);
        refs.main.style.strokeDasharray = `0 ${PATH_GAP}`;
      }
      if (refs.twist) {
        refs.twist.setAttribute('d', spec.twistPath);
        refs.twist.setAttribute('stroke', spec.twistColor);
        refs.twist.style.strokeDasharray = `0 ${PATH_GAP}`;
      }
      refs.leaves.forEach((el, i) => {
        if (el) el.style.opacity = '0';
        refs.leafHidden[i] = true;
      });
    };

    twig0SpecRef.current = generateTwigSpec(idCounterRef.current++, 0, size.w, size.h);
    twig1SpecRef.current = generateTwigSpec(idCounterRef.current++, 1, size.w, size.h);
    driftSpecRef.current = generateDriftLeafSpec(idCounterRef.current++, size.w, size.h);
    refreshTwigDom(twig0SpecRef.current, twig0Refs.current);
    refreshTwigDom(twig1SpecRef.current, twig1Refs.current);
  }, [size.w, size.h]);

  // Single consolidated rAF loop for twigs + drifting leaf
  useEffect(() => {
    if (!isAnimating) return;

    let rafId = 0;
    let lastTime = performance.now();
    let lastRenderTime = lastTime;
    const minFrameMs = isMobile ? 32 : 0; // ~30fps on mobile, native on desktop

    const resetTwig = (slot: 0 | 1, refs: TwigDomRefs) => {
      const next = generateTwigSpec(idCounterRef.current++, slot, size.w, size.h);
      if (slot === 0) {
        twig0SpecRef.current = next;
        twig0ElapsedRef.current = 0;
      } else {
        twig1SpecRef.current = next;
        twig1ElapsedRef.current = 0;
      }
      if (refs.main) {
        refs.main.setAttribute('d', next.mainPath);
        refs.main.setAttribute('stroke', next.twigColor);
        refs.main.style.strokeDasharray = `0 ${PATH_GAP}`;
      }
      if (refs.twist) {
        refs.twist.setAttribute('d', next.twistPath);
        refs.twist.setAttribute('stroke', next.twistColor);
        refs.twist.style.strokeDasharray = `0 ${PATH_GAP}`;
      }
      refs.leaves.forEach((el, i) => {
        if (el) el.style.opacity = '0';
        refs.leafHidden[i] = true;
      });
    };

    const updateTwig = (
      slot: 0 | 1,
      spec: TwigSpec,
      elapsed: number,
      refs: TwigDomRefs,
      now: number,
    ) => {
      const mainEl = refs.main;
      const twistEl = refs.twist;
      if (!mainEl || !twistEl) return;

      if (elapsed < 0) {
        mainEl.style.strokeDasharray = `0 ${PATH_GAP}`;
        twistEl.style.strokeDasharray = `0 ${PATH_GAP}`;
        refs.leaves.forEach((el, i) => {
          if (el && !refs.leafHidden[i]) {
            el.style.opacity = '0';
            refs.leafHidden[i] = true;
          }
        });
        return;
      }

      const p = elapsed / spec.durationMs;
      if (p >= 1) {
        resetTwig(slot, refs);
        return;
      }

      const head = easeInOutSine(p / 0.56);
      const tail = easeInOutSine((p - 0.42) / 0.58);
      const headLen = head * PATH_LEN;
      const tailLen = tail * PATH_LEN;
      const visLen = Math.max(0, headLen - tailLen);
      const dash = `${visLen.toFixed(2)} ${PATH_GAP}`;
      const offset = `${(-tailLen).toFixed(2)}`;

      mainEl.style.strokeDasharray = dash;
      mainEl.style.strokeDashoffset = offset;
      twistEl.style.strokeDasharray = dash;
      twistEl.style.strokeDashoffset = offset;

      for (let idx = 0; idx < spec.leaves.length; idx++) {
        const el = refs.leaves[idx];
        if (!el) continue;
        const leaf = spec.leaves[idx];
        const growIn = clamp01((head - leaf.t) / 0.12);
        const fadeOut = clamp01((leaf.t + 0.08 - tail) / 0.14);
        const vis = Math.min(growIn, fadeOut);

        if (vis <= 0.001) {
          if (!refs.leafHidden[idx]) {
            el.style.opacity = '0';
            refs.leafHidden[idx] = true;
          }
          continue;
        }

        refs.leafHidden[idx] = false;
        const s = leaf.scale * (0.45 + 0.55 * vis);
        const sway = Math.sin(now * 0.0018 + idx * 1.4) * 4.5;
        el.style.opacity = `${(vis * 0.96).toFixed(3)}`;
        el.setAttribute(
          'transform',
          `translate(${leaf.x.toFixed(1)}, ${leaf.y.toFixed(1)}) rotate(${(leaf.angleDeg + sway).toFixed(2)}) scale(${s.toFixed(3)})`,
        );
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(250, now - lastTime);
      lastTime = now;

      twig0ElapsedRef.current += dt;
      if (isDesktop) twig1ElapsedRef.current += dt;
      driftElapsedRef.current += dt;

      if (minFrameMs === 0 || now - lastRenderTime >= minFrameMs) {
        lastRenderTime = now;

        updateTwig(0, twig0SpecRef.current, twig0ElapsedRef.current, twig0Refs.current, now);
        if (isDesktop) {
          updateTwig(1, twig1SpecRef.current, twig1ElapsedRef.current, twig1Refs.current, now);
        }

        const driftEl = driftGroupRef.current;
        if (driftEl) {
          const dSpec = driftSpecRef.current;
          const dp = driftElapsedRef.current / dSpec.durationMs;
          if (dp >= 1) {
            driftSpecRef.current = generateDriftLeafSpec(idCounterRef.current++, size.w, size.h);
            driftElapsedRef.current = 0;
            driftEl.style.opacity = '0';
          } else {
            const pos = evalCubic(dSpec.p0, dSpec.p1, dSpec.p2, dSpec.p3, dp);
            const bobY = Math.sin(dp * Math.PI * 5) * 14;
            const angle = dSpec.baseSpin + dSpec.spinDelta * dp + Math.sin(dp * Math.PI * 4) * 14;
            const fade = Math.sin(clamp01(dp) * Math.PI);
            driftEl.style.opacity = `${(fade * 0.65).toFixed(3)}`;
            driftEl.setAttribute(
              'transform',
              `translate(${pos.x.toFixed(1)}, ${(pos.y + bobY).toFixed(1)}) rotate(${angle.toFixed(1)}) scale(${dSpec.scale.toFixed(2)})`,
            );
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isAnimating, isDesktop, isMobile, size.w, size.h]);

  const renderTwigGroup = (spec: TwigSpec, refs: React.MutableRefObject<TwigDomRefs>, prefix: string) => (
    <g>
      <path
        ref={(node) => {
          refs.current.main = node;
        }}
        d={spec.mainPath}
        pathLength={PATH_LEN}
        stroke={spec.twigColor}
        strokeWidth="1.75"
        strokeOpacity="0.52"
        strokeLinecap="round"
        strokeDasharray={`0 ${PATH_GAP}`}
        fill="none"
      />
      <path
        ref={(node) => {
          refs.current.twist = node;
        }}
        d={spec.twistPath}
        pathLength={PATH_LEN}
        stroke={spec.twistColor}
        strokeWidth="1.05"
        strokeOpacity="0.42"
        strokeLinecap="round"
        strokeDasharray={`0 ${PATH_GAP}`}
        fill="none"
      />
      {[0, 1, 2, 3].map((idx) => (
        <g
          key={`${prefix}-leaf-${idx}`}
          ref={(node) => {
            refs.current.leaves[idx] = node;
          }}
          style={{ opacity: 0 }}
        >
          <path
            d="M0 0 C-7 -6 -10 -19 0 -30 C10 -19 7 -6 0 0 Z"
            fill="#738d7a"
            fillOpacity="0.2"
            stroke="#214938"
            strokeOpacity="0.54"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <path
            d="M0 -1 C0 -10 0 -19 0 -27 M0 -11 C-3 -14 -4 -16 -5 -18 M0 -16 C3 -19 4 -21 5 -23"
            stroke="#214938"
            strokeOpacity="0.4"
            strokeWidth="0.75"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      ))}
    </g>
  );

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn(
        'no-print pointer-events-none absolute inset-0 z-[1] overflow-hidden select-none [contain:strict]',
        className,
      )}
    >
      <svg
        viewBox={`0 0 ${size.w} ${size.h}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
      >
        {prefersReducedMotion ? (
          /* Calm static botanical corner twig when reduced motion is enabled */
          <g opacity="0.5">
            <path
              d={`M ${size.w * 0.03} ${size.h * 0.85} C ${size.w * 0.1} ${size.h * 0.68} ${size.w * 0.14} ${size.h * 0.52} ${size.w * 0.11} ${size.h * 0.36} C ${size.w * 0.08} ${size.h * 0.24} ${size.w * 0.16} ${size.h * 0.14} ${size.w * 0.24} ${size.h * 0.09}`}
              stroke="#855a3c"
              strokeWidth="1.65"
              strokeLinecap="round"
            />
            <path
              d={`M ${size.w * 0.03} ${size.h * 0.85} C ${size.w * 0.12} ${size.h * 0.69} ${size.w * 0.12} ${size.h * 0.51} ${size.w * 0.13} ${size.h * 0.36} C ${size.w * 0.07} ${size.h * 0.25} ${size.w * 0.18} ${size.h * 0.13} ${size.w * 0.24} ${size.h * 0.09}`}
              stroke="#67846d"
              strokeWidth="0.95"
              strokeLinecap="round"
            />
            <g transform={`translate(${size.w * 0.115}, ${size.h * 0.42}) rotate(-32)`}>
              <path
                d="M0 0 C-7 -6 -10 -19 0 -30 C10 -19 7 -6 0 0 Z"
                fill="#738d7a"
                fillOpacity="0.2"
                stroke="#214938"
                strokeOpacity="0.52"
                strokeWidth="1.15"
              />
            </g>
          </g>
        ) : (
          <>
            {renderTwigGroup(twig0SpecRef.current, twig0Refs, 'twig0')}
            {isDesktop && renderTwigGroup(twig1SpecRef.current, twig1Refs, 'twig1')}
            <g ref={driftGroupRef} style={{ opacity: 0 }}>
              <path
                d="M0 -15 C8 -9 10 3 0 15 C-10 3 -8 -9 0 -15 Z"
                fill="#738d7a"
                fillOpacity="0.24"
                stroke="#214938"
                strokeOpacity="0.58"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <path
                d="M0 -13 L0 17 M0 -3 C-3 -6 -4 -7 -5 -9 M0 2 C3 -1 4 -2 5 -4"
                stroke="#214938"
                strokeOpacity="0.42"
                strokeWidth="0.8"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          </>
        )}
      </svg>
    </div>
  );
}

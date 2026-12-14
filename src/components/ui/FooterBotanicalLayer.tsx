import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '../../lib/utils';

interface RootPathSpec {
  id: string;
  d: string;
  stroke: string;
  strokeWidth: number;
  opacity: number;
  delay?: number;
}

interface NoduleSpec {
  id: string;
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  rotate?: number;
}

interface LeafSpec {
  id: string;
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  variant: 'a' | 'b';
  duration: string;
  delay: string;
  fill: string;
  stroke: string;
  fillOpacity: number;
}

const LEFT_ROOTS: RootPathSpec[] = [
  // Primary taproot descending and curving through the lower soil bed
  {
    id: 'l-tap-main',
    d: 'M72 248 C68 286 78 318 96 352 C112 382 130 408 148 434',
    stroke: '#a86f4c',
    strokeWidth: 2.7,
    opacity: 0.78,
    delay: 0,
  },
  // Secondary main root sweeping rightward along the footer base
  {
    id: 'l-root-sweep-1',
    d: 'M74 282 C104 304 148 326 202 344 C252 360 302 374 358 386',
    stroke: '#9a6342',
    strokeWidth: 2.05,
    opacity: 0.7,
    delay: 0.08,
  },
  {
    id: 'l-root-sweep-2',
    d: 'M90 338 C138 358 190 378 248 396 C292 409 338 418 392 424',
    stroke: '#b57d59',
    strokeWidth: 1.55,
    opacity: 0.62,
    delay: 0.14,
  },
  // Leftward anchor roots
  {
    id: 'l-root-left-1',
    d: 'M70 296 C48 318 28 338 8 362',
    stroke: '#8f5939',
    strokeWidth: 1.8,
    opacity: 0.66,
    delay: 0.1,
  },
  {
    id: 'l-root-left-2',
    d: 'M82 326 C56 356 36 386 18 424',
    stroke: '#b07855',
    strokeWidth: 1.35,
    opacity: 0.56,
    delay: 0.18,
  },
  // Fine lateral rootlets & fibrous hairs
  {
    id: 'l-rootlet-1',
    d: 'M146 325 C168 314 192 308 216 310',
    stroke: '#c28d68',
    strokeWidth: 1.1,
    opacity: 0.48,
    delay: 0.2,
  },
  {
    id: 'l-rootlet-2',
    d: 'M216 349 C238 368 258 386 274 412',
    stroke: '#c28d68',
    strokeWidth: 1.05,
    opacity: 0.46,
    delay: 0.24,
  },
  {
    id: 'l-rootlet-3',
    d: 'M278 367 C304 356 330 352 356 356',
    stroke: '#b8825e',
    strokeWidth: 0.95,
    opacity: 0.42,
    delay: 0.28,
  },
  {
    id: 'l-rootlet-4',
    d: 'M116 380 C102 400 90 416 74 432',
    stroke: '#c28d68',
    strokeWidth: 1.0,
    opacity: 0.44,
    delay: 0.26,
  },
  {
    id: 'l-rootlet-5',
    d: 'M184 374 C198 394 208 412 214 432',
    stroke: '#b8825e',
    strokeWidth: 0.9,
    opacity: 0.4,
    delay: 0.3,
  },
];

const LEFT_NODULES: NoduleSpec[] = [
  { id: 'l-nod-1', cx: 132, cy: 319, rx: 3.4, ry: 2.3, rotate: 22 },
  { id: 'l-nod-2', cx: 186, cy: 339, rx: 2.9, ry: 2.1, rotate: -14 },
  { id: 'l-nod-3', cx: 242, cy: 357, rx: 3.2, ry: 2.2, rotate: 16 },
  { id: 'l-nod-4', cx: 158, cy: 365, rx: 2.7, ry: 2.0, rotate: 28 },
  { id: 'l-nod-5', cx: 108, cy: 372, rx: 2.8, ry: 2.1, rotate: -32 },
  { id: 'l-nod-6', cx: 44, cy: 325, rx: 2.5, ry: 1.9, rotate: -40 },
];

const LEFT_LEAVES: LeafSpec[] = [
  {
    id: 'l-leaf-top',
    x: 44,
    y: 112,
    scale: 0.92,
    rotate: -26,
    variant: 'a',
    duration: '6.4s',
    delay: '-1.1s',
    fill: '#7ea587',
    stroke: '#a1c4a9',
    fillOpacity: 0.36,
  },
  {
    id: 'l-leaf-mid-l',
    x: 56,
    y: 166,
    scale: 1.04,
    rotate: -52,
    variant: 'b',
    duration: '7.4s',
    delay: '-2.8s',
    fill: '#6c9375',
    stroke: '#94b89c',
    fillOpacity: 0.38,
  },
  {
    id: 'l-leaf-mid-r',
    x: 62,
    y: 152,
    scale: 0.88,
    rotate: 34,
    variant: 'a',
    duration: '5.9s',
    delay: '-0.6s',
    fill: '#85ab8d',
    stroke: '#a8cab0',
    fillOpacity: 0.32,
  },
  {
    id: 'l-leaf-low-l',
    x: 68,
    y: 214,
    scale: 0.96,
    rotate: -64,
    variant: 'b',
    duration: '6.9s',
    delay: '-4.2s',
    fill: '#668c6f',
    stroke: '#8fb397',
    fillOpacity: 0.36,
  },
  {
    id: 'l-leaf-low-r',
    x: 74,
    y: 204,
    scale: 0.84,
    rotate: 46,
    variant: 'a',
    duration: '7.8s',
    delay: '-3.1s',
    fill: '#759c7e',
    stroke: '#9bbfa3',
    fillOpacity: 0.34,
  },
  {
    id: 'l-leaf-sprout',
    x: 92,
    y: 238,
    scale: 0.72,
    rotate: 58,
    variant: 'b',
    duration: '5.6s',
    delay: '-1.9s',
    fill: '#85ab8d',
    stroke: '#a8cab0',
    fillOpacity: 0.32,
  },
];

const RIGHT_ROOTS: RootPathSpec[] = [
  // Primary root sweeping leftward from bottom-right corner
  {
    id: 'r-tap-main',
    d: 'M348 228 C346 266 332 298 308 326 C286 350 264 368 238 386',
    stroke: '#a86f4c',
    strokeWidth: 2.5,
    opacity: 0.74,
    delay: 0.06,
  },
  {
    id: 'r-root-sweep-1',
    d: 'M342 268 C298 290 248 310 192 326 C142 340 94 350 42 356',
    stroke: '#9a6342',
    strokeWidth: 1.9,
    opacity: 0.65,
    delay: 0.14,
  },
  {
    id: 'r-root-sweep-2',
    d: 'M320 314 C272 336 220 354 162 366 C122 374 84 378 48 380',
    stroke: '#b57d59',
    strokeWidth: 1.4,
    opacity: 0.56,
    delay: 0.2,
  },
  {
    id: 'r-root-right-1',
    d: 'M346 286 C368 310 386 336 402 368',
    stroke: '#8f5939',
    strokeWidth: 1.65,
    opacity: 0.62,
    delay: 0.16,
  },
  {
    id: 'r-rootlet-1',
    d: 'M246 310 C222 296 196 290 172 294',
    stroke: '#c28d68',
    strokeWidth: 1.0,
    opacity: 0.45,
    delay: 0.24,
  },
  {
    id: 'r-rootlet-2',
    d: 'M174 331 C152 348 134 364 118 384',
    stroke: '#c28d68',
    strokeWidth: 0.95,
    opacity: 0.42,
    delay: 0.28,
  },
  {
    id: 'r-rootlet-3',
    d: 'M292 338 C282 358 274 372 262 386',
    stroke: '#b8825e',
    strokeWidth: 0.95,
    opacity: 0.42,
    delay: 0.3,
  },
];

const RIGHT_NODULES: NoduleSpec[] = [
  { id: 'r-nod-1', cx: 294, cy: 292, rx: 3.1, ry: 2.2, rotate: -18 },
  { id: 'r-nod-2', cx: 236, cy: 314, rx: 2.8, ry: 2.0, rotate: -12 },
  { id: 'r-nod-3', cx: 168, cy: 332, rx: 2.6, ry: 1.9, rotate: 14 },
  { id: 'r-nod-4', cx: 274, cy: 334, rx: 2.9, ry: 2.1, rotate: -26 },
  { id: 'r-nod-5', cx: 326, cy: 306, rx: 2.6, ry: 2.0, rotate: 24 },
];

const RIGHT_LEAVES: LeafSpec[] = [
  {
    id: 'r-leaf-top',
    x: 368,
    y: 108,
    scale: 0.9,
    rotate: 24,
    variant: 'b',
    duration: '6.8s',
    delay: '-1.5s',
    fill: '#7ea587',
    stroke: '#a1c4a9',
    fillOpacity: 0.36,
  },
  {
    id: 'r-leaf-mid-r',
    x: 356,
    y: 150,
    scale: 1.0,
    rotate: 50,
    variant: 'a',
    duration: '7.1s',
    delay: '-3.4s',
    fill: '#6c9375',
    stroke: '#94b89c',
    fillOpacity: 0.38,
  },
  {
    id: 'r-leaf-mid-l',
    x: 352,
    y: 142,
    scale: 0.86,
    rotate: -38,
    variant: 'b',
    duration: '6.1s',
    delay: '-0.8s',
    fill: '#85ab8d',
    stroke: '#a8cab0',
    fillOpacity: 0.32,
  },
  {
    id: 'r-leaf-low-r',
    x: 348,
    y: 192,
    scale: 0.92,
    rotate: 60,
    variant: 'a',
    duration: '7.6s',
    delay: '-2.2s',
    fill: '#668c6f',
    stroke: '#8fb397',
    fillOpacity: 0.35,
  },
  {
    id: 'r-leaf-low-l',
    x: 342,
    y: 184,
    scale: 0.78,
    rotate: -52,
    variant: 'b',
    duration: '5.8s',
    delay: '-4.0s',
    fill: '#759c7e',
    stroke: '#9bbfa3',
    fillOpacity: 0.32,
  },
];

function LeafShape({ leaf }: { leaf: LeafSpec }) {
  const animClass = leaf.variant === 'a' ? 'botanical-leaf-a' : 'botanical-leaf-b';

  return (
    <g
      transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.rotate ?? 0}) scale(${leaf.scale ?? 1})`}
    >
      <g
        className={animClass}
        style={
          {
            '--leaf-duration': leaf.duration,
            '--leaf-delay': leaf.delay,
          } as CSSProperties
        }
      >
        {/* Ovate legume leaflet anchored at (0, 0) */}
        <path
          d="M0 0 C-12 -10 -15 -28 -2 -44 C11 -28 12 -10 0 0 Z"
          fill={leaf.fill}
          fillOpacity={leaf.fillOpacity}
          stroke={leaf.stroke}
          strokeOpacity="0.72"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        {/* Central midrib */}
        <path
          d="M0 -2 C-1 -15 -1.5 -28 -2 -39"
          stroke={leaf.stroke}
          strokeOpacity="0.62"
          strokeWidth="0.95"
          strokeLinecap="round"
        />
        {/* Delicate lateral veins */}
        <path
          d="M-1 -16 C-5 -20 -7 -23 -8 -26 M-1 -23 C3 -27 5 -30 6 -33"
          stroke={leaf.stroke}
          strokeOpacity="0.45"
          strokeWidth="0.75"
          strokeLinecap="round"
        />
      </g>
    </g>
  );
}

function RootNetwork({
  roots,
  nodules,
  reducedMotion,
}: {
  roots: RootPathSpec[];
  nodules: NoduleSpec[];
  reducedMotion: boolean;
}) {
  return (
    <g>
      {roots.map((root) =>
        reducedMotion ? (
          <path
            key={root.id}
            d={root.d}
            stroke={root.stroke}
            strokeWidth={root.strokeWidth}
            strokeOpacity={root.opacity}
            strokeLinecap="round"
          />
        ) : (
          <motion.path
            key={root.id}
            d={root.d}
            stroke={root.stroke}
            strokeWidth={root.strokeWidth}
            strokeOpacity={root.opacity}
            strokeLinecap="round"
            initial={{ pathLength: 0.25, opacity: 0.35 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: 1.35,
              delay: root.delay ?? 0,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        ),
      )}

      {nodules.map((nod) => (
        <ellipse
          key={nod.id}
          cx={nod.cx}
          cy={nod.cy}
          rx={nod.rx}
          ry={nod.ry}
          transform={
            nod.rotate
              ? `rotate(${nod.rotate} ${nod.cx} ${nod.cy})`
              : undefined
          }
          fill="#c49370"
          fillOpacity="0.42"
          stroke="#d1a07c"
          strokeOpacity="0.6"
          strokeWidth="0.85"
        />
      ))}
    </g>
  );
}

/**
 * Decorative, programmatic botanical SVG + CSS animation layer for the footer.
 * Depicts earthy brownish legume roots with nodules and gently swaying sage leaves.
 */
export function FooterBotanicalLayer({ className }: { className?: string }) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '120px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      data-footer-paused={!inView ? 'true' : undefined}
      aria-hidden="true"
      className={cn(
        'no-print pointer-events-none absolute inset-0 z-0 overflow-hidden select-none [contain:layout_paint]',
        className,
      )}
    >
      {/* Left root network & sprouting leafy stem */}
      <svg
        viewBox="0 0 420 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -bottom-1 -left-4 h-[260px] w-[250px] opacity-55 sm:left-0 sm:h-[340px] sm:w-[330px] sm:opacity-90 lg:h-[420px] lg:w-[400px]"
      >
        <RootNetwork
          roots={LEFT_ROOTS}
          nodules={LEFT_NODULES}
          reducedMotion={prefersReducedMotion}
        />

        {/* Soil collar transition */}
        <path
          d="M72 248 C70 226 66 206 62 184"
          stroke="#8a6c50"
          strokeWidth="2"
          strokeOpacity="0.72"
          strokeLinecap="round"
        />

        {/* Swaying upper stem + leaves */}
        <g className="botanical-stem">
          <path
            d="M62 184 C58 160 52 136 44 112"
            stroke="#7fa387"
            strokeWidth="1.65"
            strokeOpacity="0.76"
            strokeLinecap="round"
          />
          <path
            d="M72 246 C80 242 86 240 92 238"
            stroke="#7fa387"
            strokeWidth="1.2"
            strokeOpacity="0.65"
            strokeLinecap="round"
          />
          {LEFT_LEAVES.map((leaf) => (
            <LeafShape key={leaf.id} leaf={leaf} />
          ))}
        </g>
      </svg>

      {/* Right trailing root tendrils & corner foliage */}
      <svg
        viewBox="0 0 420 390"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -right-4 -bottom-1 h-[230px] w-[240px] opacity-50 sm:right-0 sm:h-[310px] sm:w-[330px] sm:opacity-85 lg:h-[380px] lg:w-[400px]"
      >
        <RootNetwork
          roots={RIGHT_ROOTS}
          nodules={RIGHT_NODULES}
          reducedMotion={prefersReducedMotion}
        />

        {/* Soil collar transition */}
        <path
          d="M348 228 C350 206 352 186 354 166"
          stroke="#8a6c50"
          strokeWidth="1.9"
          strokeOpacity="0.7"
          strokeLinecap="round"
        />

        {/* Swaying right stem + leaves */}
        <g className="botanical-stem">
          <path
            d="M354 166 C358 146 362 126 368 108"
            stroke="#7fa387"
            strokeWidth="1.55"
            strokeOpacity="0.74"
            strokeLinecap="round"
          />
          {RIGHT_LEAVES.map((leaf) => (
            <LeafShape key={leaf.id} leaf={leaf} />
          ))}
        </g>
      </svg>
    </div>
  );
}

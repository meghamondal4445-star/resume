import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, useReducedMotion } from 'motion/react';

interface LeafParticle {
  id: string;
  dx: number;
  dy: number;
  rotStart: number;
  rotEnd: number;
  scale: number;
  durationSec: number;
  fill: string;
}

interface ClickBurst {
  id: number;
  x: number;
  y: number;
  particles: LeafParticle[];
}

const LEAF_FILLS = ['#7fa688', '#6b9274', '#94b89b'] as const;
const MAX_CONCURRENT_BURSTS = 4;
const CLEANUP_MS = 900;

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function createBurstParticles(burstId: number): LeafParticle[] {
  // Subtle rightward/upward gentle breeze bias so all 3 leaflets feel cohesive
  const breezeAngleRad = (rand(-48, 18) * Math.PI) / 180;
  const spreadOffsets = [-0.55, 0.05, 0.62];

  return spreadOffsets.map((offset, idx) => {
    const angle = breezeAngleRad + offset + rand(-0.18, 0.18);
    const distance = rand(24, 44);
    const rotStart = rand(-38, 38);
    const spinDir = idx % 2 === 0 ? 1 : -1;

    return {
      id: `${burstId}-${idx}`,
      dx: Math.cos(angle) * distance,
      dy: Math.sin(angle) * distance - rand(2, 8),
      rotStart,
      rotEnd: rotStart + spinDir * rand(28, 52),
      scale: rand(0.92, 1.14),
      durationSec: rand(0.68, 0.82),
      fill: LEAF_FILLS[idx % LEAF_FILLS.length],
    };
  });
}

/**
 * Non-intrusive botanical "whisper breeze" click effect.
 * Releases 3 tiny leaflets on mouse clicks for fine-pointer devices,
 * ignoring keyboard synthetic clicks, text-selection drags, and reduced motion.
 */
export function LeafClickBurst() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [bursts, setBursts] = useState<ClickBurst[]>([]);
  const idRef = useRef(1);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointerMq = window.matchMedia('(pointer: fine)');

    function handleClick(event: MouseEvent) {
      if (!finePointerMq.matches) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      // Ignore keyboard-triggered clicks (Enter/Space) which report detail 0 and (0, 0)
      if (event.detail === 0 || (event.clientX === 0 && event.clientY === 0)) return;
      // Ignore drag-to-select text gestures
      const selected = window.getSelection()?.toString().trim();
      if (selected) return;

      const burstId = idRef.current++;
      const nextBurst: ClickBurst = {
        id: burstId,
        x: event.clientX,
        y: event.clientY,
        particles: createBurstParticles(burstId),
      };

      setBursts((prev) => [...prev.slice(-(MAX_CONCURRENT_BURSTS - 1)), nextBurst]);

      const timer = window.setTimeout(() => {
        setBursts((prev) => prev.filter((item) => item.id !== burstId));
        timersRef.current = timersRef.current.filter((t) => t !== timer);
      }, CLEANUP_MS);
      timersRef.current.push(timer);
    }

    window.addEventListener('click', handleClick, { passive: true, capture: true });
    return () => {
      window.removeEventListener('click', handleClick, { capture: true });
      timersRef.current.forEach((timer) => window.clearTimeout(timer));
      timersRef.current = [];
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion || typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-[9999] select-none"
    >
      {bursts.map((burst) => (
        <div
          key={burst.id}
          className="fixed"
          style={{ left: burst.x - 7, top: burst.y - 8 }}
        >
          {burst.particles.map((leaf) => (
            <motion.div
              key={leaf.id}
              className="leaf-click-particle pointer-events-none absolute top-0 left-0 h-4 w-3.5"
              initial={{
                opacity: 0.96,
                x: 0,
                y: 0,
                rotate: leaf.rotStart,
                scale: leaf.scale * 0.88,
              }}
              animate={{
                opacity: [0.96, 0.88, 0],
                x: [0, leaf.dx * 0.62, leaf.dx],
                y: [0, leaf.dy * 0.64, leaf.dy],
                rotate: [leaf.rotStart, leaf.rotStart + 14, leaf.rotEnd],
                scale: [leaf.scale * 0.88, leaf.scale, leaf.scale * 0.78],
              }}
              transition={{
                duration: leaf.durationSec,
                ease: [0.22, 1, 0.36, 1],
                opacity: {
                  duration: leaf.durationSec,
                  times: [0, 0.55, 1],
                  ease: 'linear',
                },
              }}
            >
              <svg
                width="14"
                height="16"
                viewBox="0 0 14 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="block overflow-visible"
              >
                {/* Soft light rim so leaflets stay legible on both light canvas & dark footer */}
                <path
                  d="M7 1.2 C10.8 4.4 11.4 9.8 7 13.8 C2.6 9.8 3.2 4.4 7 1.2 Z"
                  stroke="#f7f5f0"
                  strokeOpacity="0.88"
                  strokeWidth="2.3"
                  strokeLinejoin="round"
                />
                <path
                  d="M7 1.2 C10.8 4.4 11.4 9.8 7 13.8 C2.6 9.8 3.2 4.4 7 1.2 Z"
                  fill={leaf.fill}
                  fillOpacity="0.92"
                  stroke="#28422b"
                  strokeOpacity="0.88"
                  strokeWidth="0.9"
                  strokeLinejoin="round"
                />
                <path
                  d="M7 2.4 L7 15.0"
                  stroke="#28422b"
                  strokeOpacity="0.65"
                  strokeWidth="0.7"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>
          ))}
        </div>
      ))}
    </div>,
    document.body,
  );
}

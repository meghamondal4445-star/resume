'use client';

import { memo, useEffect, useRef, useState } from 'react';
import { animate } from 'motion/react';
import { cn } from '../../lib/utils';

interface GlowingEffectProps {
  blur?: number;
  inactiveZone?: number;
  proximity?: number;
  spread?: number;
  variant?: 'default' | 'white' | 'botanical';
  glow?: boolean;
  className?: string;
  disabled?: boolean;
  movementDuration?: number;
  borderWidth?: number;
}

interface GlowEntry {
  element: HTMLDivElement;
  inactiveZone: number;
  proximity: number;
  movementDuration: number;
  isVisible: boolean;
  wasActive: boolean;
  currentAngle: number;
  activeAnimation: ReturnType<typeof animate> | null;
}

/**
 * Shared module-level coordinator for all GlowingEffect instances:
 * - Attaches at most 1 pointermove + 1 scroll listener to window
 * - Tracks visible cards via 1 shared IntersectionObserver
 * - Batches DOM reads (getBoundingClientRect) before DOM writes in a single rAF
 */
const glowEntries = new Map<HTMLDivElement, GlowEntry>();
let sharedObserver: IntersectionObserver | null = null;
let sharedRafId = 0;
let lastPointer = { x: -9999, y: -9999, hasMoved: false };
let listenersAttached = false;

function scheduleSharedUpdate() {
  if (sharedRafId || !lastPointer.hasMoved) return;
  sharedRafId = requestAnimationFrame(() => {
    sharedRafId = 0;
    const { x: mouseX, y: mouseY } = lastPointer;

    // 1) Read pass: collect bounding rects only for visible cards
    const measurements: Array<{
      entry: GlowEntry;
      rect: DOMRect;
    }> = [];

    for (const entry of glowEntries.values()) {
      if (!entry.isVisible) {
        if (entry.wasActive) {
          entry.wasActive = false;
          entry.element.style.setProperty('--active', '0');
        }
        continue;
      }
      measurements.push({
        entry,
        rect: entry.element.getBoundingClientRect(),
      });
    }

    // 2) Write pass: update CSS variables & angle animation only when needed
    for (const { entry, rect } of measurements) {
      const { left, top, width, height } = rect;
      const centerX = left + width * 0.5;
      const centerY = top + height * 0.5;
      const distanceFromCenter = Math.hypot(mouseX - centerX, mouseY - centerY);
      const inactiveRadius = 0.5 * Math.min(width, height) * entry.inactiveZone;

      const isActive =
        distanceFromCenter >= inactiveRadius &&
        mouseX > left - entry.proximity &&
        mouseX < left + width + entry.proximity &&
        mouseY > top - entry.proximity &&
        mouseY < top + height + entry.proximity;

      if (isActive !== entry.wasActive) {
        entry.wasActive = isActive;
        entry.element.style.setProperty('--active', isActive ? '1' : '0');
      }

      if (!isActive) continue;

      const targetAngle =
        (180 * Math.atan2(mouseY - centerY, mouseX - centerX)) / Math.PI + 90;
      const angleDiff = ((targetAngle - entry.currentAngle + 180) % 360) - 180;
      const newAngle = entry.currentAngle + angleDiff;

      entry.activeAnimation?.stop();
      entry.activeAnimation = animate(entry.currentAngle, newAngle, {
        duration: entry.movementDuration,
        ease: [0.22, 1, 0.36, 1],
        onUpdate: (value) => {
          entry.currentAngle = value;
          entry.element.style.setProperty('--start', String(value));
        },
      });
    }
  });
}

function onSharedPointerMove(e: PointerEvent) {
  if (e.pointerType !== 'mouse') return;
  lastPointer = { x: e.clientX, y: e.clientY, hasMoved: true };
  scheduleSharedUpdate();
}

function onSharedScroll() {
  if (!lastPointer.hasMoved) return;
  scheduleSharedUpdate();
}

function attachSharedListeners() {
  if (listenersAttached || typeof window === 'undefined') return;
  listenersAttached = true;
  window.addEventListener('pointermove', onSharedPointerMove, { passive: true });
  window.addEventListener('scroll', onSharedScroll, { passive: true });
  sharedObserver = new IntersectionObserver(
    (obsEntries) => {
      for (const obsEntry of obsEntries) {
        const entry = glowEntries.get(obsEntry.target as HTMLDivElement);
        if (entry) {
          entry.isVisible = obsEntry.isIntersecting;
        }
      }
    },
    { rootMargin: '80px' },
  );
}

function detachSharedListenersIfEmpty() {
  if (glowEntries.size > 0 || !listenersAttached) return;
  listenersAttached = false;
  if (sharedRafId) {
    cancelAnimationFrame(sharedRafId);
    sharedRafId = 0;
  }
  window.removeEventListener('pointermove', onSharedPointerMove);
  window.removeEventListener('scroll', onSharedScroll);
  sharedObserver?.disconnect();
  sharedObserver = null;
}

const GlowingEffect = memo(
  ({
    blur = 0,
    inactiveZone = 0.7,
    proximity = 0,
    spread = 20,
    variant = 'default',
    glow = false,
    className,
    movementDuration = 2,
    borderWidth = 1,
    disabled = true,
  }: GlowingEffectProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [supportsFineHover, setSupportsFineHover] = useState(() => {
      if (typeof window === 'undefined') return false;
      return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    });

    useEffect(() => {
      if (typeof window === 'undefined') return;
      const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
      const update = () => setSupportsFineHover(mq.matches);
      update();
      mq.addEventListener('change', update);
      return () => mq.removeEventListener('change', update);
    }, []);

    const effectivelyDisabled = disabled || !supportsFineHover;

    useEffect(() => {
      const element = containerRef.current;
      if (effectivelyDisabled || !element) return;

      attachSharedListeners();

      const entry: GlowEntry = {
        element,
        inactiveZone,
        proximity,
        movementDuration,
        isVisible: true,
        wasActive: false,
        currentAngle: 0,
        activeAnimation: null,
      };
      glowEntries.set(element, entry);
      sharedObserver?.observe(element);

      return () => {
        entry.activeAnimation?.stop();
        sharedObserver?.unobserve(element);
        glowEntries.delete(element);
        detachSharedListenersIfEmpty();
      };
    }, [effectivelyDisabled, inactiveZone, proximity, movementDuration]);

    const gradientValue =
      variant === 'white'
        ? `repeating-conic-gradient(
            from 236.84deg at 50% 50%,
            var(--black),
            var(--black) calc(25% / var(--repeating-conic-gradient-times))
          )`
        : variant === 'botanical'
          ? `radial-gradient(circle, rgba(33, 73, 56, 0.72) 10%, transparent 24%),
             radial-gradient(circle at 40% 40%, rgba(115, 141, 122, 0.58) 5%, transparent 20%),
             radial-gradient(circle at 60% 60%, rgba(19, 34, 27, 0.7) 10%, transparent 24%),
             repeating-conic-gradient(
               from 236.84deg at 50% 50%,
               rgba(33, 73, 56, 0.85) 0%,
               rgba(115, 141, 122, 0.62) calc(25% / var(--repeating-conic-gradient-times)),
               rgba(19, 34, 27, 0.88) calc(50% / var(--repeating-conic-gradient-times)),
               rgba(75, 95, 84, 0.62) calc(75% / var(--repeating-conic-gradient-times)),
               rgba(33, 73, 56, 0.85) calc(100% / var(--repeating-conic-gradient-times))
             )`
          : `radial-gradient(circle, #dd7bbb 10%, #dd7bbb00 20%),
             radial-gradient(circle at 40% 40%, #d79f1e 5%, #d79f1e00 15%),
             radial-gradient(circle at 60% 60%, #5a922c 10%, #5a922c00 20%),
             radial-gradient(circle at 40% 60%, #4c7894 10%, #4c789400 20%),
             repeating-conic-gradient(
               from 236.84deg at 50% 50%,
               #dd7bbb 0%,
               #d79f1e calc(25% / var(--repeating-conic-gradient-times)),
               #5a922c calc(50% / var(--repeating-conic-gradient-times)),
               #4c7894 calc(75% / var(--repeating-conic-gradient-times)),
               #dd7bbb calc(100% / var(--repeating-conic-gradient-times))
             )`;

    return (
      <>
        <div
          className={cn(
            'pointer-events-none absolute -inset-px hidden rounded-[inherit] border opacity-0 transition-opacity',
            glow && 'opacity-100',
            variant === 'white'
              ? 'border-white'
              : variant === 'botanical'
                ? 'border-forest/15'
                : 'border-ink/15',
            effectivelyDisabled && '!block',
          )}
        />
        {!effectivelyDisabled && (
          <div
            ref={containerRef}
            style={
              {
                '--blur': `${blur}px`,
                '--spread': spread,
                '--start': '0',
                '--active': '0',
                '--glowingeffect-border-width': `${borderWidth}px`,
                '--repeating-conic-gradient-times': '5',
                '--gradient': gradientValue,
              } as React.CSSProperties
            }
            className={cn(
              'pointer-events-none absolute inset-0 rounded-[inherit] opacity-100 transition-opacity',
              glow && 'opacity-100',
              blur > 0 && 'blur-[var(--blur)]',
              className,
            )}
          >
            <div
              className={cn(
                'glow',
                'rounded-[inherit]',
                'after:content-[""] after:rounded-[inherit] after:absolute after:inset-[calc(-1*var(--glowingeffect-border-width))]',
                'after:[border:var(--glowingeffect-border-width)_solid_transparent]',
                'after:[background:var(--gradient)]',
                'after:opacity-[var(--active)] after:transition-opacity after:duration-150',
                'after:[mask-clip:padding-box,border-box]',
                'after:[mask-composite:intersect]',
                'after:[mask-image:linear-gradient(#0000,#0000),conic-gradient(from_calc((var(--start)-var(--spread))*1deg),#00000000_0deg,#fff,#00000000_calc(var(--spread)*2deg))]',
              )}
            />
          </div>
        )}
      </>
    );
  },
);

GlowingEffect.displayName = 'GlowingEffect';

export { GlowingEffect };

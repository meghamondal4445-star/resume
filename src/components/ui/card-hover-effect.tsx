import { useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '../../lib/utils';
import { GlowingEffect } from './glowing-effect';

export interface HoverGridItem {
  id: string;
  content: (state: { isHovered: boolean }) => ReactNode;
}

interface BotanicalHoverGridProps {
  items: HoverGridItem[];
  className?: string;
}

export function BotanicalHoverGrid({
  items,
  className,
}: BotanicalHoverGridProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6',
        className,
      )}
    >
      {items.map((item, idx) => {
        const isHovered = hoveredIndex === idx;

        return (
          <motion.article
            key={item.id}
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') {
                setHoveredIndex(idx);
              }
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === 'mouse') {
                setHoveredIndex((current) => (current === idx ? null : current));
              }
            }}
            whileHover={prefersReducedMotion ? undefined : { y: -4 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            className="relative h-full w-full rounded-2xl"
          >
            {/* Soft dark-green ambient glow radiating from behind on hover */}
            <div
              aria-hidden="true"
              className={cn(
                'pointer-events-none absolute -inset-3 -z-10 rounded-3xl transition-opacity duration-200',
                'bg-[radial-gradient(ellipse_at_center,rgba(33,73,56,0.24)_0%,rgba(19,34,27,0.1)_48%,transparent_76%)] blur-xl',
                isHovered ? 'opacity-100' : 'opacity-0',
              )}
            />

            {/* Botanical GlowingEffect tracing the card edge on pointer proximity */}
            <GlowingEffect
              spread={48}
              glow
              disabled={Boolean(prefersReducedMotion)}
              proximity={48}
              inactiveZone={0.01}
              movementDuration={0.28}
              borderWidth={1.75}
              variant="botanical"
              className="z-20"
            />

            <div
              className={cn(
                'relative z-10 flex h-full w-full flex-col rounded-2xl border p-6 transition-[background-color,border-color,box-shadow] duration-200 lg:p-7',
                isHovered
                  ? 'border-forest/35 bg-white/88 shadow-[0_18px_40px_-16px_rgba(33,73,56,0.22)]'
                  : 'hairline-divider bg-white/62 shadow-[0_6px_20px_-16px_rgba(22,38,31,0.1)]',
              )}
            >
              {item.content({ isHovered })}
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}

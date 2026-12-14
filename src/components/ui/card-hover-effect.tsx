import { useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '../../lib/utils';
import { GlowingEffect } from './glowing-effect';

export interface HoverGridItem {
  id: string;
  content: (state: { isHovered: boolean; isExpanded: boolean }) => ReactNode;
}

interface BotanicalHoverGridProps {
  items: HoverGridItem[];
  expandedId: string | null;
  onToggleExpand: (id: string) => void;
  className?: string;
}

export function BotanicalHoverGrid({
  items,
  expandedId,
  onToggleExpand,
  className,
}: BotanicalHoverGridProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5',
        className,
      )}
    >
      {items.map((item, idx) => {
        const isHovered = hoveredIndex === idx;
        const isExpanded = expandedId === item.id;

        return (
          <motion.div
            key={item.id}
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
            whileHover={prefersReducedMotion ? undefined : { y: -4 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.992 }}
            transition={{ type: 'spring', stiffness: 460, damping: 28 }}
            className="relative h-full w-full rounded-xl"
          >
            {/* Low-intensity dark-green ambient glow radiating from behind on hover/expand */}
            <div
              aria-hidden="true"
              className={cn(
                'pointer-events-none absolute -inset-3 -z-10 rounded-2xl transition-opacity duration-200',
                'bg-[radial-gradient(ellipse_at_center,rgba(33,73,56,0.28)_0%,rgba(19,34,27,0.14)_45%,transparent_75%)] blur-xl',
                isHovered || isExpanded ? 'opacity-100' : 'opacity-0',
              )}
            />

            {/* Aceternity GlowingEffect tracing the card edge in botanical forest green */}
            <GlowingEffect
              spread={48}
              glow
              disabled={Boolean(prefersReducedMotion)}
              proximity={48}
              inactiveZone={0.01}
              movementDuration={0.28}
              borderWidth={2}
              variant="botanical"
              className="z-20"
            />

            <button
              type="button"
              onClick={() => onToggleExpand(item.id)}
              aria-expanded={isExpanded}
              className={cn(
                'relative z-10 flex h-full w-full cursor-pointer flex-col justify-between rounded-xl border p-6 text-left backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-200',
                isExpanded
                  ? 'border-forest/40 bg-white/88 shadow-[0_18px_40px_-14px_rgba(33,73,56,0.26)]'
                  : isHovered
                    ? 'border-forest/35 bg-white/85 shadow-[0_18px_40px_-14px_rgba(33,73,56,0.22)]'
                    : 'hairline-divider bg-white/55 shadow-[0_6px_20px_-16px_rgba(22,38,31,0.1)]',
              )}
            >
              {item.content({ isHovered, isExpanded })}
            </button>
          </motion.div>
        );
      })}
    </div>
  );
}

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { profile } from '../data/profile';
import { Reveal } from './motion/Reveal';
import { cn } from '../lib/utils';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function EducationSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const hoveredIndex = hoveredId
    ? profile.education.findIndex((item) => item.id === hoveredId)
    : -1;
  const expandedIndex = expandedId
    ? profile.education.findIndex((item) => item.id === expandedId)
    : -1;
  const activeIndex = hoveredIndex !== -1 ? hoveredIndex : expandedIndex;
  const lastIndex = profile.education.length - 1;

  return (
    <section id="education" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <h2 className="type-section-heading">Education</h2>
        </Reveal>

        <div className="mt-12 border-t border-b hairline-divider divide-y divide-[var(--border-hairline)]">
          {profile.education.map((entry, index) => {
            const isExpanded = expandedId === entry.id;
            const isHovered = hoveredId === entry.id;
            const isNodeLit = activeIndex >= index;
            const isUpperLit = activeIndex >= index;
            const isLowerLit = activeIndex > index;

            return (
              <div
                key={entry.id}
                onMouseEnter={() => setHoveredId(entry.id)}
                onMouseLeave={() =>
                  setHoveredId((cur) => (cur === entry.id ? null : cur))
                }
                className="grid grid-cols-[28px_1fr] md:grid-cols-[36px_1fr]"
              >
                {/* Connected timeline rail & node centered per row */}
                <div
                  aria-hidden="true"
                  className="relative flex justify-center"
                >
                  {/* Upper track segment connecting from previous row into this node */}
                  {index > 0 && (
                    <div className="absolute top-0 h-[35px] w-[2px] overflow-hidden bg-ink/10">
                      <motion.div
                        initial={false}
                        animate={{ scaleY: isUpperLit ? 1 : 0 }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.24,
                          ease: EASE_EDITORIAL,
                        }}
                        className="h-full w-full origin-top bg-forest"
                      />
                    </div>
                  )}

                  {/* Node circle */}
                  <span
                    className={cn(
                      'relative z-10 mt-[28px] h-3.5 w-3.5 rounded-full border-2 transition-[background-color,border-color,transform] duration-200',
                      isNodeLit
                        ? 'scale-110 border-forest bg-forest'
                        : 'border-ink/25 bg-canvas',
                    )}
                  />

                  {/* Lower track segment connecting down toward next row */}
                  {index < lastIndex && (
                    <div className="absolute bottom-0 top-[35px] w-[2px] overflow-hidden bg-ink/10">
                      <motion.div
                        initial={false}
                        animate={{ scaleY: isLowerLit ? 1 : 0 }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.24,
                          ease: EASE_EDITORIAL,
                        }}
                        className="h-full w-full origin-top bg-forest"
                      />
                    </div>
                  )}
                </div>

                {/* Degree content column */}
                <div className="min-w-0">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId((current) =>
                        current === entry.id ? null : entry.id,
                      )
                    }
                    aria-expanded={isExpanded}
                    className={cn(
                      'group w-full cursor-pointer px-3 py-6 text-left transition-colors duration-200 md:px-5 md:py-7',
                      isExpanded
                        ? 'bg-parchment/45'
                        : isHovered
                          ? 'bg-parchment/30'
                          : 'bg-transparent',
                    )}
                  >
                    <div className="grid grid-cols-1 gap-2 md:grid-cols-12 md:items-baseline md:gap-6">
                      <span
                        className={cn(
                          'font-serif type-body font-medium transition-colors duration-200 md:col-span-5',
                          isExpanded || isHovered ? 'text-forest' : 'text-ink',
                        )}
                      >
                        {entry.degree}
                      </span>
                      <span className="type-body text-ink-muted md:col-span-5">
                        {entry.institution}
                      </span>
                      <span className="flex items-center justify-between gap-3 md:col-span-2 md:justify-end">
                        <span className="type-sm text-ink-muted tabular-nums">
                          {entry.period}
                        </span>
                        <ChevronDown
                          className={cn(
                            'h-4 w-4 shrink-0 text-ink-muted transition-transform duration-300 group-hover:text-forest',
                            isExpanded && 'rotate-180 text-forest',
                          )}
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        key={`${entry.id}-tray`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                        className="overflow-hidden"
                      >
                        <div className="border-t hairline-divider bg-parchment/25 px-3 py-6 md:px-5 md:py-7">
                          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                            <div className="md:col-span-5">
                              <p className="type-sm text-ink-muted">
                                {entry.location}
                              </p>
                              <p className="mt-2 type-body text-ink">
                                {entry.summary}
                              </p>
                            </div>

                            <dl className="space-y-4 md:col-span-7">
                              {entry.details.map((detail) => (
                                <div
                                  key={detail.label}
                                  className="grid grid-cols-1 gap-1 sm:grid-cols-3 sm:gap-4"
                                >
                                  <dt className="type-sm text-ink-muted">
                                    {detail.label}
                                  </dt>
                                  <dd className="type-sm font-medium text-ink tabular-nums sm:col-span-2">
                                    {detail.value}
                                  </dd>
                                </div>
                              ))}
                            </dl>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default EducationSection;

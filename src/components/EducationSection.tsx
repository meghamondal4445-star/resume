import { useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ChevronDown, MapPin } from 'lucide-react';
import { profile, type EducationEntry } from '../data/profile';
import { Reveal } from './motion/Reveal';
import { cn } from '../lib/utils';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

const TRACK_LABELS: Record<string, string> = {
  'phd-bckv': 'Ph.D. in Agronomy',
  'msc-rkmveri': 'M.Sc. in Agronomy',
  'bsc-tnu': 'B.Sc. (Hons.) Agriculture',
};

function getTrackLabel(entry: EducationEntry): string {
  return TRACK_LABELS[entry.id] ?? entry.degree;
}

export function EducationSection() {
  // Chronological order left-to-right for desktop progression (B.Sc. -> M.Sc. -> Ph.D.)
  const chronoEntries = [...profile.education].reverse();
  const defaultId = profile.education[0]?.id ?? chronoEntries[chronoEntries.length - 1]?.id ?? 'phd-bckv';

  const [activeId, setActiveId] = useState<string>(defaultId);
  const [slideDirection, setSlideDirection] = useState<number>(1);
  const [mobileOpenId, setMobileOpenId] = useState<string | null>(defaultId);
  const prefersReducedMotion = useReducedMotion();

  const activeChronoIndex = Math.max(
    0,
    chronoEntries.findIndex((entry) => entry.id === activeId),
  );
  const activeEntry = chronoEntries[activeChronoIndex] ?? chronoEntries[0];
  const prevEntry = activeChronoIndex > 0 ? chronoEntries[activeChronoIndex - 1] : null;
  const nextEntry =
    activeChronoIndex < chronoEntries.length - 1
      ? chronoEntries[activeChronoIndex + 1]
      : null;

  const progressRatio =
    chronoEntries.length > 1
      ? activeChronoIndex / (chronoEntries.length - 1)
      : 1;

  function selectMilestone(nextId: string) {
    const nextIndex = chronoEntries.findIndex((entry) => entry.id === nextId);
    if (nextIndex === -1 || nextId === activeId) return;
    setSlideDirection(nextIndex > activeChronoIndex ? 1 : -1);
    setActiveId(nextId);
    setMobileOpenId(nextId);
  }

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') {
      return;
    }
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex =
      (currentIndex + delta + chronoEntries.length) % chronoEntries.length;
    const target = chronoEntries[nextIndex];
    if (!target) return;
    selectMilestone(target.id);
    const parent = event.currentTarget.closest('[role="tablist"]');
    const nextTab = parent?.querySelectorAll<HTMLElement>('[role="tab"]')[nextIndex];
    nextTab?.focus();
  }

  const mobileActiveIndex = mobileOpenId
    ? profile.education.findIndex((entry) => entry.id === mobileOpenId)
    : -1;
  const mobileLastIndex = profile.education.length - 1;

  return (
    <section id="education" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <h2 className="type-section-heading">Education</h2>
        </Reveal>

        {/* Desktop & Tablet (md+): Horizontal Chronological Axis + Unboxed Editorial Folio */}
        <Reveal delay={0.08} className="mt-12 hidden md:block">
          <div className="relative">
            {/* Horizontal connecting stem aligned exactly through the 3 node centers */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[16.6667%] right-[16.6667%] top-[13px] h-[2px] overflow-hidden bg-ink/12"
            >
              <motion.div
                initial={false}
                animate={{ scaleX: progressRatio }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.42,
                  ease: EASE_EDITORIAL,
                }}
                className="h-full w-full origin-left bg-forest"
              />
            </div>

            <div
              role="tablist"
              aria-label="Academic progression timeline"
              aria-orientation="horizontal"
              className="grid grid-cols-3"
            >
              {chronoEntries.map((entry, index) => {
                const isSelected = entry.id === activeEntry.id;
                const isReached = index <= activeChronoIndex;

                return (
                  <button
                    key={entry.id}
                    type="button"
                    role="tab"
                    id={`edu-tab-${entry.id}`}
                    aria-selected={isSelected}
                    aria-controls={`edu-panel-${entry.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => selectMilestone(entry.id)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    className="group relative flex cursor-pointer flex-col items-center px-3 pb-7 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest lg:px-5"
                  >
                    {/* Node medallion on the horizontal stem */}
                    <span
                      className={cn(
                        'relative z-10 flex h-7 w-7 items-center justify-center rounded-full border-2 bg-canvas transition-[border-color,box-shadow,transform] duration-200',
                        isSelected
                          ? 'scale-110 border-forest shadow-[0_0_0_5px_rgba(33,73,56,0.12)]'
                          : isReached
                            ? 'border-forest group-hover:scale-105'
                            : 'border-ink/25 group-hover:border-forest/60',
                      )}
                    >
                      <span
                        className={cn(
                          'rounded-full transition-[width,height,background-color] duration-200',
                          isSelected
                            ? 'h-2.5 w-2.5 bg-forest'
                            : isReached
                              ? 'h-2 w-2 bg-forest'
                              : 'h-1.5 w-1.5 bg-ink/30 group-hover:bg-forest/70',
                        )}
                      />
                    </span>

                    <span
                      className={cn(
                        'mt-4 type-sm font-medium tabular-nums transition-colors duration-200',
                        isSelected
                          ? 'text-forest'
                          : isReached
                            ? 'text-ink-muted group-hover:text-forest'
                            : 'text-ink-muted group-hover:text-ink',
                      )}
                    >
                      {entry.period}
                    </span>

                    <span
                      className={cn(
                        'mt-1 font-serif type-body font-medium transition-colors duration-200',
                        isSelected
                          ? 'text-forest-deep'
                          : 'text-ink group-hover:text-forest',
                      )}
                    >
                      {getTrackLabel(entry)}
                    </span>

                    <span className="mt-0.5 type-sm text-ink-muted">
                      {entry.shortInstitution}
                    </span>

                    {isSelected && (
                      <motion.span
                        layoutId="education-active-underline"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-x-8 bottom-0 h-[2px] bg-forest"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Unboxed Architectural Milestone Folio */}
          <div className="border-t border-b hairline-divider py-9 lg:py-11">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeEntry.id}
                id={`edu-panel-${activeEntry.id}`}
                role="tabpanel"
                aria-labelledby={`edu-tab-${activeEntry.id}`}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, x: slideDirection * 14 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, x: -slideDirection * 10 }
                }
                transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                className="grid grid-cols-12 gap-8 lg:gap-12"
              >
                <div className="col-span-5">
                  <p className="type-sm font-medium tabular-nums text-forest">
                    {activeEntry.period}
                  </p>
                  <h3 className="mt-2 font-serif type-section-heading text-ink">
                    {activeEntry.degree}
                  </h3>
                  <p className="mt-3 type-body font-medium text-ink">
                    {activeEntry.institution}
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 type-sm text-ink-muted">
                    <MapPin
                      className="h-3.5 w-3.5 shrink-0 text-forest/75"
                      aria-hidden="true"
                    />
                    <span>{activeEntry.location}</span>
                  </p>
                  <p className="mt-4 max-w-[42ch] type-body text-ink-muted">
                    {activeEntry.summary}
                  </p>
                </div>

                <div className="col-span-7 flex flex-col justify-between border-l hairline-divider pl-8 lg:pl-12">
                  <dl className="divide-y divide-[var(--border-hairline)]">
                    {activeEntry.details.map((detail) => (
                      <div
                        key={detail.label}
                        className="py-4 first:pt-0 last:pb-0"
                      >
                        <dt className="type-sm text-ink-muted">
                          {detail.label}
                        </dt>
                        <dd className="mt-1 type-body font-medium text-ink tabular-nums">
                          {detail.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-8 flex items-center justify-between gap-4 border-t hairline-divider pt-5">
                    {prevEntry ? (
                      <button
                        type="button"
                        onClick={() => selectMilestone(prevEntry.id)}
                        className="group inline-flex cursor-pointer items-center gap-2 type-sm font-medium text-ink-muted transition-colors duration-200 hover:text-forest"
                      >
                        <ArrowLeft
                          className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
                          aria-hidden="true"
                        />
                        <span>{getTrackLabel(prevEntry)}</span>
                      </button>
                    ) : (
                      <span className="type-sm text-ink-muted/60">
                        Foundation degree
                      </span>
                    )}

                    {nextEntry ? (
                      <button
                        type="button"
                        onClick={() => selectMilestone(nextEntry.id)}
                        className="group inline-flex cursor-pointer items-center gap-2 type-sm font-medium text-forest transition-colors duration-200 hover:text-forest-deep"
                      >
                        <span>{getTrackLabel(nextEntry)}</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    ) : (
                      <span className="type-sm font-medium text-forest">
                        Current doctoral stage
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        {/* Mobile (< md): Unboxed Vertical Chronological Editorial Spine */}
        <Reveal delay={0.08} className="mt-10 md:hidden">
          <ol className="border-t border-b hairline-divider divide-y divide-[var(--border-hairline)]">
            {profile.education.map((entry, index) => {
              const isOpen = mobileOpenId === entry.id;
              const isNodeLit = mobileActiveIndex >= index;
              const isUpperLit = mobileActiveIndex >= index;
              const isLowerLit = mobileActiveIndex > index;
              const isLast = index === mobileLastIndex;

              return (
                <li
                  key={entry.id}
                  className={cn(
                    'grid grid-cols-[28px_1fr] gap-x-3 transition-colors duration-200',
                    isOpen && 'bg-parchment/35',
                  )}
                >
                  {/* Vertical connecting spine */}
                  <div
                    aria-hidden="true"
                    className="relative flex justify-center"
                  >
                    {index > 0 && (
                      <div className="absolute top-0 h-[31px] w-[2px] overflow-hidden bg-ink/12">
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

                    <span
                      className={cn(
                        'relative z-10 mt-[20px] flex h-5 w-5 items-center justify-center rounded-full border-2 bg-canvas transition-[border-color,box-shadow] duration-200',
                        isOpen
                          ? 'border-forest shadow-[0_0_0_4px_rgba(33,73,56,0.12)]'
                          : isNodeLit
                            ? 'border-forest'
                            : 'border-ink/25',
                      )}
                    >
                      <span
                        className={cn(
                          'rounded-full transition-[width,height,background-color] duration-200',
                          isOpen
                            ? 'h-2 w-2 bg-forest'
                            : isNodeLit
                              ? 'h-1.5 w-1.5 bg-forest'
                              : 'h-1.5 w-1.5 bg-ink/30',
                        )}
                      />
                    </span>

                    {!isLast && (
                      <div className="absolute bottom-0 top-[31px] w-[2px] overflow-hidden bg-ink/12">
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

                  {/* Unboxed milestone content */}
                  <div className="min-w-0 pr-2">
                    <button
                      type="button"
                      onClick={() => {
                        const nextOpen = isOpen ? null : entry.id;
                        setMobileOpenId(nextOpen);
                        if (nextOpen) setActiveId(nextOpen);
                      }}
                      aria-expanded={isOpen}
                      aria-controls={`edu-mobile-panel-${entry.id}`}
                      className="group w-full cursor-pointer py-5 text-left"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="type-sm font-medium tabular-nums text-forest">
                            {entry.period}
                          </p>
                          <h3
                            className={cn(
                              'mt-1 font-serif type-body font-medium transition-colors duration-200',
                              isOpen ? 'text-forest-deep' : 'text-ink',
                            )}
                          >
                            {entry.degree}
                          </h3>
                          <p className="mt-1 type-sm text-ink-muted">
                            {entry.institution}
                          </p>
                        </div>

                        <ChevronDown
                          className={cn(
                            'mt-1 h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200',
                            isOpen && 'rotate-180 text-forest',
                          )}
                          aria-hidden="true"
                        />
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`edu-mobile-panel-${entry.id}`}
                          key={`${entry.id}-mobile-body`}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.26,
                            ease: EASE_EDITORIAL,
                          }}
                          className="overflow-hidden"
                        >
                          <div className="pb-6 pt-1">
                            <p className="inline-flex items-center gap-1.5 type-sm text-ink-muted">
                              <MapPin
                                className="h-3.5 w-3.5 shrink-0 text-forest/75"
                                aria-hidden="true"
                              />
                              <span>{entry.location}</span>
                            </p>

                            <p className="mt-2.5 type-body text-ink-muted">
                              {entry.summary}
                            </p>

                            <dl className="mt-4 space-y-3 border-l-2 border-forest/30 pl-4">
                              {entry.details.map((detail) => (
                                <div key={detail.label}>
                                  <dt className="type-sm text-ink-muted">
                                    {detail.label}
                                  </dt>
                                  <dd className="mt-0.5 type-body font-medium text-ink tabular-nums">
                                    {detail.value}
                                  </dd>
                                </div>
                              ))}
                            </dl>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </li>
              );
            })}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

export default EducationSection;

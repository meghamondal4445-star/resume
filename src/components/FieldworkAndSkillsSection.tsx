import { useState, type KeyboardEvent, type PointerEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { profile } from '../data/profile';
import { Reveal } from './motion/Reveal';
import { cn } from '../lib/utils';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function FieldworkAndSkillsSection() {
  const initialFieldId = profile.fieldwork[0]?.id ?? 'rawe';
  const [activeFieldId, setActiveFieldId] = useState<string>(initialFieldId);
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>(
    initialFieldId,
  );
  const [hoveredCompetency, setHoveredCompetency] = useState<string | null>(null);
  const [expandedCompetencies, setExpandedCompetencies] = useState<
    Record<string, boolean>
  >({});

  const activeEntry =
    profile.fieldwork.find((entry) => entry.id === activeFieldId) ??
    profile.fieldwork[0];

  function isDesktopViewport() {
    return (
      typeof window !== 'undefined' &&
      window.matchMedia('(min-width: 768px)').matches
    );
  }

  function handleFieldClick(id: string) {
    setActiveFieldId(id);
    if (isDesktopViewport()) {
      setMobileExpandedId(id);
    } else {
      setMobileExpandedId((current) => (current === id ? null : id));
    }
  }

  function handleFieldPointerEnter(
    event: PointerEvent<HTMLButtonElement>,
    id: string,
  ) {
    if (event.pointerType !== 'mouse' || !isDesktopViewport()) {
      return;
    }
    setActiveFieldId(id);
    setMobileExpandedId(id);
  }

  function handleFieldKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') {
      return;
    }
    event.preventDefault();
    const delta = event.key === 'ArrowDown' ? 1 : -1;
    const nextIndex =
      (currentIndex + delta + profile.fieldwork.length) %
      profile.fieldwork.length;
    const nextEntry = profile.fieldwork[nextIndex];
    if (!nextEntry) return;
    setActiveFieldId(nextEntry.id);
    setMobileExpandedId(nextEntry.id);
    const parent = event.currentTarget.closest('[role="tablist"]');
    const nextTab = parent?.querySelectorAll<HTMLElement>('[role="tab"]')[nextIndex];
    nextTab?.focus();
  }

  function toggleCompetency(name: string) {
    setExpandedCompetencies((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  }

  return (
    <section id="fieldwork" className="border-t hairline-divider py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <h2 className="type-section-heading">Field experience and competencies</h2>
        </Reveal>

        {/* Responsive: inline accordion on mobile, unboxed sidebar selector + editorial stage on desktop */}
        <Reveal delay={0.08} className="mt-12 border-t border-b hairline-divider">
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Sidebar Picker (Desktop) / Inline Accordion List (Mobile) */}
            <div
              role="tablist"
              aria-label="Field experience programs"
              aria-orientation="vertical"
              className="divide-y divide-[var(--border-hairline)] md:col-span-5"
            >
              {profile.fieldwork.map((entry, index) => {
                const isSelected = entry.id === activeEntry.id;
                const isMobileOpen = mobileExpandedId === entry.id;

                return (
                  <div
                    key={entry.id}
                    className={cn(
                      'relative transition-colors duration-200',
                      isMobileOpen ? 'bg-parchment/45 md:bg-transparent' : '',
                    )}
                  >
                    {isMobileOpen && (
                      <motion.span
                        layoutId="fieldwork-mobile-rail"
                        transition={{
                          type: 'spring',
                          stiffness: 360,
                          damping: 32,
                        }}
                        className="absolute inset-y-0 left-0 w-[3px] bg-forest md:hidden"
                        aria-hidden="true"
                      />
                    )}

                    <button
                      type="button"
                      role="tab"
                      id={`field-tab-${entry.id}`}
                      aria-selected={isSelected}
                      aria-expanded={isMobileOpen}
                      aria-controls={`field-panel-${entry.id}`}
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => handleFieldClick(entry.id)}
                      onPointerEnter={(event) =>
                        handleFieldPointerEnter(event, entry.id)
                      }
                      onKeyDown={(event) => handleFieldKeyDown(event, index)}
                      className={cn(
                        'group relative flex w-full cursor-pointer items-center justify-between gap-4 py-5 pl-5 pr-4 text-left transition-colors duration-200 md:py-6 md:pr-6',
                        isSelected
                          ? 'md:bg-parchment/45'
                          : 'md:hover:bg-parchment/25',
                      )}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="fieldwork-active-rail"
                          transition={{
                            type: 'spring',
                            stiffness: 360,
                            damping: 32,
                          }}
                          className="absolute inset-y-0 left-0 hidden w-[3px] bg-forest md:block"
                          aria-hidden="true"
                        />
                      )}

                      <div className="min-w-0">
                        <p className="type-sm tabular-nums text-[var(--color-ink-muted)]">
                          {entry.site} / {entry.duration}
                        </p>
                        <p
                          className={cn(
                            'font-serif type-body mt-1 font-medium transition-colors duration-200',
                            isMobileOpen
                              ? 'text-forest-deep'
                              : 'text-[var(--color-ink)]',
                            isSelected
                              ? 'md:text-forest-deep'
                              : 'md:text-[var(--color-ink)] md:group-hover:text-forest',
                          )}
                        >
                          {entry.program}
                        </p>
                      </div>

                      <ArrowRight
                        className={cn(
                          'hidden h-4 w-4 shrink-0 transition-[opacity,transform,color] duration-200 md:block',
                          isSelected
                            ? 'translate-x-0.5 text-forest opacity-100'
                            : 'text-[var(--color-ink-muted)] opacity-0 group-hover:opacity-60',
                        )}
                        aria-hidden="true"
                      />

                      <ChevronDown
                        className={cn(
                          'h-4 w-4 shrink-0 transition-transform duration-200 md:hidden',
                          isMobileOpen
                            ? 'rotate-180 text-forest'
                            : 'text-[var(--color-ink-muted)]',
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    {/* Mobile Inline Detail Panel */}
                    <div className="md:hidden">
                      <AnimatePresence initial={false}>
                        {isMobileOpen && (
                          <motion.div
                            key={`${entry.id}-mobile-panel`}
                            id={`field-panel-mobile-${entry.id}`}
                            role="region"
                            aria-labelledby={`field-tab-${entry.id}`}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
                            className="overflow-hidden"
                          >
                            <div className="pb-6 pl-5 pr-4 pt-1">
                              <p className="type-body text-[var(--color-ink-muted)]">
                                {entry.summary}
                              </p>

                              <ul className="mt-4 space-y-2.5 border-l-2 border-forest/30 pl-4">
                                {entry.outcomes.map((outcome) => (
                                  <li
                                    key={outcome}
                                    className="type-body text-[var(--color-ink)]"
                                  >
                                    {outcome}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Desktop Right Detail Stage (no white box) */}
            <div className="hidden hairline-divider md:col-span-7 md:block md:border-l md:py-9 md:pl-12">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeEntry.id}
                  id={`field-panel-${activeEntry.id}`}
                  role="tabpanel"
                  aria-labelledby={`field-tab-${activeEntry.id}`}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                >
                  <p className="type-sm tabular-nums font-medium text-forest">
                    {activeEntry.site} / {activeEntry.duration}
                  </p>

                  <h3 className="mt-2 font-serif type-section-heading text-[var(--color-ink)]">
                    {activeEntry.program}
                  </h3>

                  <p className="type-body mt-4 max-w-2xl text-[var(--color-ink-muted)]">
                    {activeEntry.summary}
                  </p>

                  <ul className="mt-6 space-y-3 border-l-2 border-forest/30 pl-4">
                    {activeEntry.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="type-body text-[var(--color-ink)]"
                      >
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>

        {/* Minimalist progressive-disclosure competencies index */}
        <Reveal delay={0.14} className="mt-20 pt-2">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-14">
            {profile.competencies.map((group) => (
              <div key={group.title}>
                <h3
                  className="type-body font-medium text-[var(--color-ink)]"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {group.title}
                </h3>

                <dl className="mt-5 divide-y divide-[var(--border-hairline)] border-t border-b hairline-divider">
                  {group.items.map((item) => {
                    const isActive =
                      hoveredCompetency === item.name ||
                      Boolean(expandedCompetencies[item.name]);

                    return (
                      <div
                        key={item.name}
                        onPointerEnter={(event) => {
                          if (event.pointerType === 'mouse') {
                            setHoveredCompetency(item.name);
                          }
                        }}
                        onPointerLeave={(event) => {
                          if (event.pointerType === 'mouse') {
                            setHoveredCompetency((cur) =>
                              cur === item.name ? null : cur,
                            );
                          }
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => toggleCompetency(item.name)}
                          aria-expanded={isActive}
                          className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors duration-200 hover:text-forest"
                        >
                          <dt className="type-body font-medium text-[var(--color-ink)]">
                            {item.name}
                          </dt>
                          <ChevronDown
                            className={cn(
                              'h-4 w-4 shrink-0 text-[var(--color-ink-muted)] transition-transform duration-200',
                              isActive && 'rotate-180 text-[var(--color-forest)]',
                            )}
                            aria-hidden="true"
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.dd
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                              className="type-sm overflow-hidden pb-4 text-[var(--color-ink-muted)]"
                            >
                              {item.context}
                            </motion.dd>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </dl>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

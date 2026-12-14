import { useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { profile } from '../data/profile';
import { Reveal } from './motion/Reveal';
import { cn } from '../lib/utils';

type QualificationTabId = 'ugc-net' | 'icar';

const TABS: { id: QualificationTabId; label: string }[] = [
  { id: 'ugc-net', label: 'UGC-NET (Env. Sciences)' },
  { id: 'icar', label: 'ICAR AICE-JRF/SRF' },
];

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

function parseIcarRatio(scoreText: string): number {
  const match = scoreText.match(/^([\d.]+)\s*\/\s*([\d.]+)/);
  if (!match) {
    return 0;
  }
  const obtained = Number.parseFloat(match[1]);
  const total = Number.parseFloat(match[2]);
  if (!Number.isFinite(obtained) || !Number.isFinite(total) || total <= 0) {
    return 0;
  }
  return Math.min(Math.max(obtained / total, 0), 1);
}

export function QualificationsSection() {
  const [activeTab, setActiveTab] = useState<QualificationTabId>('ugc-net');
  const [showHistory, setShowHistory] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const { ugcNetSummary, icarSummary } = profile.qualifications;

  function handleTabKeyDown(event: KeyboardEvent<HTMLDivElement>, currentIndex: number) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') {
      return;
    }
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (currentIndex + delta + TABS.length) % TABS.length;
    setActiveTab(TABS[nextIndex].id);
    const nextButton = event.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]')[nextIndex];
    nextButton?.focus();
  }

  return (
    <section
      ref={sectionRef}
      id="qualifications"
      className="bg-botanical-mist border-t hairline-divider py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <h2 className="type-section-heading">National competitive qualifications</h2>
            <p className="type-body mt-4 text-[var(--color-ink-muted)]">
              Verified national eligibility and subject-level performance across environmental
              sciences and agronomy examinations.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="National examination records"
            className="flex w-full self-start rounded-full border hairline-divider bg-parchment/70 p-1 backdrop-blur-md sm:inline-flex sm:w-auto"
          >
            {TABS.map((tab, index) => {
              const isSelected = activeTab === tab.id;
              return (
                <div
                  key={tab.id}
                  role="tab"
                  tabIndex={isSelected ? 0 : -1}
                  aria-selected={isSelected}
                  aria-controls={`qual-panel-${tab.id}`}
                  id={`qual-tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={cn(
                    'type-sm relative flex flex-1 cursor-pointer select-none items-center justify-center rounded-full px-4 py-2 text-center font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-forest)] sm:flex-none sm:px-5',
                    isSelected
                      ? 'text-[#f7f5f0]'
                      : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]',
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="qual-tab-highlight"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--color-forest)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Unboxed editorial surface bounded cleanly by hairline rules */}
        <div className="mt-12 border-t border-b hairline-divider py-10 md:py-12">
          <AnimatePresence mode="wait">
            {activeTab === 'ugc-net' ? (
              <motion.div
                key="ugc-net"
                id="qual-panel-ugc-net"
                role="tabpanel"
                aria-labelledby="qual-tab-ugc-net"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              >
                <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-baseline">
                  <div className="md:col-span-8">
                    <h3 className="font-serif type-body font-medium text-[var(--color-ink)]">
                      {ugcNetSummary.headline}
                    </h3>
                    <p className="type-body mt-2 text-[var(--color-ink-muted)]">
                      {ugcNetSummary.eligibility}. Subject: {ugcNetSummary.subject}.
                    </p>
                  </div>

                  <div className="md:col-span-4 md:text-right">
                    <p className="type-sm text-[var(--color-ink-muted)]">Peak standing</p>
                    <p className="font-serif type-section-heading tabular-nums mt-1 text-[var(--color-forest)]">
                      {ugcNetSummary.peakPercentile}
                    </p>
                  </div>
                </div>

                <div className="mt-8 border-t hairline-divider pt-6">
                  <button
                    type="button"
                    aria-expanded={showHistory}
                    onClick={() => setShowHistory((prev) => !prev)}
                    className="type-sm inline-flex cursor-pointer items-center gap-2 font-medium text-[var(--color-forest)] transition-opacity duration-200 hover:opacity-80"
                  >
                    <span>
                      {showHistory ? 'Hide attempt trajectory' : 'View 4-attempt progression'}
                    </span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 transition-transform duration-200',
                        showHistory ? 'rotate-180' : 'rotate-0',
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {showHistory && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                        className="overflow-hidden"
                      >
                        <div className="mt-6 divide-y divide-[var(--border-hairline)]">
                          {ugcNetSummary.attempts.map((attempt, index) => (
                            <div
                              key={attempt.session}
                              className="grid grid-cols-1 gap-4 py-5 first:pt-2 last:pb-1 md:grid-cols-12 md:items-center md:gap-8"
                            >
                              <div className="md:col-span-4">
                                <p className="type-body tabular-nums font-medium text-[var(--color-ink)]">
                                  {attempt.session}
                                </p>
                                <p className="type-sm mt-0.5 text-[var(--color-ink-muted)]">
                                  {attempt.qualification}
                                </p>
                              </div>

                              <div className="md:col-span-3">
                                <p className="type-sm text-[var(--color-ink-muted)]">Marks</p>
                                <p className="type-body tabular-nums mt-0.5 font-medium text-[var(--color-ink)]">
                                  {attempt.marks}
                                </p>
                              </div>

                              <div className="md:col-span-5">
                                <div className="flex items-baseline justify-between gap-4">
                                  <span className="type-sm text-[var(--color-ink-muted)]">
                                    Percentile score
                                  </span>
                                  <span className="type-sm tabular-nums font-semibold text-[var(--color-forest)]">
                                    {attempt.percentile.toFixed(2)}%
                                  </span>
                                </div>
                                <div
                                  className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-ink/10"
                                  aria-hidden="true"
                                >
                                  <motion.div
                                    initial={{ scaleX: 0 }}
                                    animate={{
                                      scaleX: isInView ? attempt.percentile / 100 : 0,
                                    }}
                                    transition={{
                                      duration: 0.65,
                                      delay: index * 0.06,
                                      ease: EASE_EDITORIAL,
                                    }}
                                    className="h-full w-full origin-left rounded-full bg-[var(--color-forest)]"
                                  />
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="icar"
                id="qual-panel-icar"
                role="tabpanel"
                aria-labelledby="qual-tab-icar"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              >
                <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-baseline">
                  <div className="md:col-span-8">
                    <h3 className="font-serif type-body font-medium text-[var(--color-ink)]">
                      {icarSummary.headline}
                    </h3>
                    <p className="type-body mt-2 text-[var(--color-ink-muted)]">
                      All India Competitive Examination for doctoral admission and fellowship
                      eligibility in {icarSummary.subject}.
                    </p>
                  </div>

                  <div className="md:col-span-4 md:text-right">
                    <p className="type-sm text-[var(--color-ink-muted)]">Examination subject</p>
                    <p className="font-serif type-section-heading mt-1 text-[var(--color-forest)]">
                      {icarSummary.subject}
                    </p>
                  </div>
                </div>

                <div className="mt-8 border-t hairline-divider pt-6">
                  <button
                    type="button"
                    aria-expanded={showHistory}
                    onClick={() => setShowHistory((prev) => !prev)}
                    className="type-sm inline-flex cursor-pointer items-center gap-2 font-medium text-[var(--color-forest)] transition-opacity duration-200 hover:opacity-80"
                  >
                    <span>
                      {showHistory ? 'Hide examination cycles' : 'View examination cycles'}
                    </span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 transition-transform duration-200',
                        showHistory ? 'rotate-180' : 'rotate-0',
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {showHistory && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                        className="overflow-hidden"
                      >
                        <div className="mt-6 divide-y divide-[var(--border-hairline)]">
                          {icarSummary.attempts.map((attempt, index) => {
                            const ratio = parseIcarRatio(attempt.score);
                            return (
                              <div
                                key={attempt.year}
                                className="grid grid-cols-1 gap-4 py-5 first:pt-2 last:pb-1 md:grid-cols-12 md:items-center md:gap-8"
                              >
                                <div className="md:col-span-3">
                                  <p className="type-body tabular-nums font-medium text-[var(--color-ink)]">
                                    Cycle {attempt.year}
                                  </p>
                                  <p className="type-sm mt-0.5 text-[var(--color-ink-muted)]">
                                    {attempt.subject}
                                  </p>
                                </div>

                                <div className="md:col-span-4">
                                  <p className="type-sm text-[var(--color-ink-muted)]">Standing</p>
                                  <p className="type-sm tabular-nums mt-0.5 text-[var(--color-ink)]">
                                    {attempt.rankNote}
                                  </p>
                                </div>

                                <div className="md:col-span-5">
                                  <div className="flex items-baseline justify-between gap-4">
                                    <span className="type-sm text-[var(--color-ink-muted)]">
                                      Total score
                                    </span>
                                    <span className="type-sm tabular-nums font-semibold text-[var(--color-forest)]">
                                      {attempt.score}
                                    </span>
                                  </div>
                                  <div
                                    className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-ink/10"
                                    aria-hidden="true"
                                  >
                                    <motion.div
                                      initial={{ scaleX: 0 }}
                                      animate={{ scaleX: isInView ? ratio : 0 }}
                                      transition={{
                                        duration: 0.65,
                                        delay: index * 0.08,
                                        ease: EASE_EDITORIAL,
                                      }}
                                      className="h-full w-full origin-left rounded-full bg-[var(--color-terracotta)]"
                                    />
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

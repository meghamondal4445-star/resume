import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';
import { BotanicalHoverGrid } from './ui/card-hover-effect';
import { Reveal } from './motion/Reveal';
import { cn } from '../lib/utils';

type ManuscriptPanel = 'publication' | 'thesis';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function ResearchSection() {
  const [selectedPillarId, setSelectedPillarId] = useState<string | null>(null);
  const [activeManuscriptPanel, setActiveManuscriptPanel] =
    useState<ManuscriptPanel>('publication');

  const selectedPillar = profile.researchPillars.find(
    (pillar) => pillar.id === selectedPillarId,
  );

  function togglePillar(id: string) {
    setSelectedPillarId((current) => (current === id ? null : id));
  }

  function selectManuscriptPanel(panel: ManuscriptPanel) {
    setActiveManuscriptPanel(panel);
  }

  return (
    <section id="research" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <h2 className="type-section-heading">Research focus</h2>
        </Reveal>

        <Reveal delay={0.08} className="mt-10">
          <BotanicalHoverGrid
            expandedId={selectedPillarId}
            onToggleExpand={togglePillar}
            items={profile.researchPillars.map((pillar) => ({
              id: pillar.id,
              content: ({ isHovered, isExpanded }) => (
                <>
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-serif type-body font-medium text-ink">
                        {pillar.title}
                      </h3>
                      <ArrowUpRight
                        className={cn(
                          'mt-0.5 h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200',
                          (isHovered || isExpanded) &&
                            'translate-x-0.5 -translate-y-0.5 text-forest',
                        )}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-3 type-sm text-ink-muted">
                      {pillar.summary}
                    </p>
                  </div>

                  <p className="mt-5 type-sm font-medium text-forest">
                    {isExpanded ? 'Hide focus detail' : 'Inspect scope'}
                  </p>
                </>
              ),
            }))}
          />
        </Reveal>

        <AnimatePresence mode="wait">
          {selectedPillar && (
            <motion.div
              key={selectedPillar.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
              className="mt-4 rounded-2xl border border-forest/20 bg-parchment/75 px-6 py-5"
            >
              <p className="type-sm font-medium text-forest">
                {selectedPillar.title}
              </p>
              <p className="mt-1.5 type-body max-w-3xl text-ink">
                {selectedPillar.detail}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Unboxed editorial manuscript index directly on the canvas */}
        <Reveal delay={0.14} className="mt-16 border-t border-b hairline-divider py-10 md:mt-20 md:py-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-4">
              <p className="type-sm font-medium text-forest">
                {profile.manuscript.status}
              </p>
              <p className="type-sm mt-1.5 text-ink-muted">
                {profile.manuscript.journal}
              </p>
            </div>

            <div className="md:col-span-8">
              <h3 className="font-serif type-body font-medium leading-relaxed text-ink">
                {profile.manuscript.title}
              </h3>

              {/* Left-aligned segmented disclosure controls directly beneath the title */}
              <div
                role="tablist"
                aria-label="Manuscript details"
                className="mt-6 inline-flex flex-wrap items-center gap-1 rounded-full border hairline-divider bg-parchment/55 p-1"
              >
                {(
                  [
                    { id: 'publication', label: 'Publication record' },
                    { id: 'thesis', label: 'M.Sc. thesis origin' },
                  ] as const
                ).map((tab) => {
                  const isActive = activeManuscriptPanel === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      id={`manuscript-tab-${tab.id}`}
                      aria-selected={isActive}
                      aria-controls={`manuscript-panel-${tab.id}`}
                      onClick={() => selectManuscriptPanel(tab.id)}
                      className={cn(
                        'type-sm relative cursor-pointer rounded-full px-4 py-1.5 font-medium transition-colors duration-200',
                        isActive
                          ? 'text-canvas'
                          : 'text-ink-muted hover:text-ink',
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="manuscript-tab-pill"
                          transition={{
                            type: 'spring',
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-full bg-forest"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait" initial={false}>
                {activeManuscriptPanel === 'publication' && (
                  <motion.dl
                    key="manuscript-publication"
                    id="manuscript-panel-publication"
                    role="tabpanel"
                    aria-labelledby="manuscript-tab-publication"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                    className="mt-6 grid grid-cols-1 gap-5 border-t hairline-divider pt-6 sm:grid-cols-3"
                  >
                    <div>
                      <dt className="type-sm text-ink-muted">Journal</dt>
                      <dd className="mt-1 type-body font-medium text-ink">
                        {profile.manuscript.journal}
                      </dd>
                    </div>
                    <div>
                      <dt className="type-sm text-ink-muted">Submitted date</dt>
                      <dd className="mt-1 type-body font-medium text-ink tabular-nums">
                        {profile.manuscript.submittedDate}
                      </dd>
                    </div>
                    <div>
                      <dt className="type-sm text-ink-muted">Manuscript ID</dt>
                      <dd className="mt-1 type-body font-medium text-ink tabular-nums">
                        {profile.manuscript.manuscriptId}
                      </dd>
                    </div>
                  </motion.dl>
                )}

                {activeManuscriptPanel === 'thesis' && (
                  <motion.div
                    key="manuscript-thesis"
                    id="manuscript-panel-thesis"
                    role="tabpanel"
                    aria-labelledby="manuscript-tab-thesis"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                    className="mt-6 border-t hairline-divider pt-6"
                  >
                    <p className="type-body max-w-2xl text-ink-muted">
                      {profile.manuscript.thesisNote}
                    </p>
                    <dl className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <dt className="type-sm text-ink-muted">Supervisor</dt>
                        <dd className="mt-1 type-body font-medium text-ink">
                          {profile.manuscript.supervisor}
                        </dd>
                      </div>
                      <div>
                        <dt className="type-sm text-ink-muted">Institution</dt>
                        <dd className="mt-1 type-body font-medium text-ink">
                          {profile.manuscript.institution}
                        </dd>
                      </div>
                    </dl>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default ResearchSection;

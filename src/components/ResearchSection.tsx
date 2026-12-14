import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { profile } from '../data/profile';
import { BotanicalHoverGrid } from './ui/card-hover-effect';
import { Reveal } from './motion/Reveal';
import { cn } from '../lib/utils';

type ManuscriptPanel = 'publication' | 'thesis';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

function PillarSpecimenIcon({
  id,
  active,
}: {
  id: string;
  active: boolean;
}) {
  const strokeClass = cn(
    'h-10 w-10 shrink-0 transition-[color,transform] duration-300',
    active ? 'scale-105 text-forest' : 'text-sage',
  );

  if (id === 'pulse-physiology') {
    return (
      <svg
        viewBox="0 0 40 40"
        fill="none"
        className={strokeClass}
        aria-hidden="true"
      >
        <path
          d="M20 34V11"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          d="M20 19C14.5 19 10 15.5 9.5 9.5C15 9.8 19 13.5 20 19Z"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        <path
          d="M20 15C25.5 15 29.8 11.8 30.5 6.5C25.2 6.8 21.2 10 20 15Z"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        <path
          d="M20 22C24.2 22.8 27.2 26.2 28.5 31.2C24.8 30.6 22 27.6 20 22Z"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        <circle cx="23.4" cy="25.5" r="0.9" fill="currentColor" />
        <circle cx="25.5" cy="28" r="0.9" fill="currentColor" />
      </svg>
    );
  }

  if (id === 'seed-priming') {
    return (
      <svg
        viewBox="0 0 40 40"
        fill="none"
        className={strokeClass}
        aria-hidden="true"
      >
        <ellipse
          cx="18"
          cy="24"
          rx="6.2"
          ry="4.2"
          transform="rotate(-18 18 24)"
          stroke="currentColor"
          strokeWidth="1.35"
        />
        <path
          d="M22.2 21C24.5 16.2 26.5 11.8 29.8 8.5"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          d="M26 14C22.4 13.4 20.2 10.8 20.6 7.4C24 7.8 26.2 10.4 26 14Z"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        <path
          d="M14.5 27.5C13.2 30.2 14 33 16.5 34.5"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          d="M8.5 31.5C11.5 30.2 14.5 30.2 17.5 31.5C20.5 32.8 23.5 32.8 26.5 31.5C28.5 30.6 30 30.6 31.5 31.2"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.65"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={strokeClass}
      aria-hidden="true"
    >
      <path
        d="M7 18.5H33"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M20 18.5V9.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M20 12.5C16.2 12.2 13.6 9.8 13.5 6.5C17 6.8 19.6 9.2 20 12.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M20 12.5C23.8 12.2 26.4 9.8 26.5 6.5C23 6.8 20.4 9.2 20 12.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M20 18.5V33.5M20 22.5C16.8 24 14 26.5 12 30.5M20 24C23.4 25.5 26 27.8 28 31.5M20 28.5C17.8 29.8 16.5 31.5 15.8 33.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <circle cx="14.2" cy="27.2" r="1.7" fill="currentColor" />
      <circle cx="25.6" cy="28" r="1.7" fill="currentColor" />
      <circle cx="20" cy="31" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function ResearchSection() {
  const [activeManuscriptPanel, setActiveManuscriptPanel] =
    useState<ManuscriptPanel>('publication');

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
            items={profile.researchPillars.map((pillar) => ({
              id: pillar.id,
              content: ({ isHovered }) => (
                <div className="flex h-full flex-col md:grid md:grid-cols-12 md:items-start md:gap-6 lg:flex lg:flex-col lg:gap-0">
                  <div className="md:col-span-5 lg:w-full">
                    <div className="flex items-center gap-3.5 lg:flex-col lg:items-start lg:gap-4">
                      <PillarSpecimenIcon id={pillar.id} active={isHovered} />
                      <h3
                        className={cn(
                          'font-serif type-body font-medium transition-colors duration-200',
                          isHovered ? 'text-forest-deep' : 'text-ink',
                        )}
                      >
                        {pillar.title}
                      </h3>
                    </div>

                    <p className="mt-3 type-sm font-medium text-forest">
                      {pillar.summary}
                    </p>
                  </div>

                  <p className="mt-4 border-t hairline-divider pt-4 type-body text-ink-muted md:col-span-7 md:mt-0 md:border-l md:border-t-0 md:pl-6 md:pt-0 lg:mt-5 lg:w-full lg:border-l-0 lg:border-t lg:pl-0 lg:pt-4">
                    {pillar.detail}
                  </p>
                </div>
              ),
            }))}
          />
        </Reveal>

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

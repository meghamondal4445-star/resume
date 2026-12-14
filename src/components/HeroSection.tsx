import { useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight, BookOpen, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { BotanicalMotif } from './ui/BotanicalMotif';
import { AuroraBackground } from './ui/aurora-background';
import { HeroBotanicalScreensaver } from './ui/HeroBotanicalScreensaver';
import { GlowingEffect } from './ui/glowing-effect';
import { TextGenerateEffect } from './ui/text-generate-effect';
import { MagneticButton } from './ui/magnetic-button';
import { ModalShell } from './ui/ModalShell';
import { Reveal } from './motion/Reveal';

export function HeroSection() {
  const [imageFailed, setImageFailed] = useState(false);
  const [bioOpen, setBioOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <AuroraBackground
      id="top"
      backgroundOverlay={<HeroBotanicalScreensaver />}
      className="pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Centered monumental editorial header */}
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="font-serif text-[clamp(2.75rem,7.2vw,6.25rem)] font-medium leading-[0.95] tracking-[-0.03em] text-ink">
            {profile.name}
          </h1>

          <TextGenerateEffect
            words={profile.heroLead}
            className="mx-auto mt-6 max-w-2xl sm:mt-7"
          />

          <div className="mt-9 flex justify-center">
            <MagneticButton>
              <a
                href="#research"
                className="type-sm inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 font-medium text-canvas transition-colors duration-200 hover:bg-forest-deep"
              >
                <span>Explore research</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </MagneticButton>
          </div>
        </div>

        {/* Compact editorial researcher showcase: open-canvas on mobile, frosted card on desktop */}
        <Reveal delay={0.12} className="mt-10 md:mt-14">
          <div className="group relative mx-auto max-w-4xl md:rounded-2xl">
            {/* Subtle dark-green ambient glow behind card on hover (desktop only) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 -z-10 hidden rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(33,73,56,0.18)_0%,rgba(19,34,27,0.08)_50%,transparent_76%)] opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100 md:block"
            />

            <div className="pointer-events-none absolute inset-0 hidden rounded-[inherit] md:block">
              <GlowingEffect
                spread={48}
                glow
                disabled={Boolean(prefersReducedMotion)}
                proximity={48}
                inactiveZone={0.01}
                movementDuration={0.28}
                borderWidth={1.5}
                variant="botanical"
                className="z-20"
              />
            </div>

            <div className="relative border-t border-[var(--border-hairline)] pt-8 md:overflow-hidden md:rounded-2xl md:border md:border-white/70 md:bg-gradient-to-br md:from-white/78 md:via-canvas/74 md:to-parchment/64 md:px-8 md:py-6 md:shadow-[0_1px_2px_rgba(22,38,31,0.04),0_18px_40px_-24px_rgba(22,38,31,0.16)] md:backdrop-blur-[10px]">
              <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-12 md:gap-8">
                <div className="order-2 text-center md:order-1 md:col-span-8 md:text-left">
                  <p className="type-sm inline-flex items-center justify-center gap-1.5 font-medium text-forest md:justify-start">
                    <MapPin
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{profile.location}</span>
                  </p>

                  <p className="mt-2.5 font-serif text-xl font-medium tracking-[-0.02em] text-ink sm:text-[1.4rem]">
                    {profile.role}
                  </p>
                  <p className="mt-1 type-sm text-ink-muted sm:type-body">
                    {profile.affiliation}
                  </p>

                  <div className="mt-5 flex flex-col items-center gap-3.5 md:mt-4 md:flex-row md:flex-wrap md:items-center md:justify-start md:gap-4 md:border-t md:border-[var(--border-hairline)] md:pt-4">
                    <button
                      type="button"
                      onClick={() => setBioOpen(true)}
                      aria-haspopup="dialog"
                      aria-expanded={bioOpen}
                      className="type-sm inline-flex cursor-pointer items-center gap-2 rounded-full border border-forest/25 bg-white/80 px-4 py-1.5 font-medium text-forest shadow-[0_2px_10px_-6px_rgba(33,73,56,0.25)] transition-[transform,background-color,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-forest hover:bg-forest hover:text-canvas"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Read biography</span>
                    </button>

                    <a
                      href={profile.orcid.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="type-sm tabular-nums inline-flex items-center gap-1 text-ink-muted transition-colors duration-200 hover:text-forest"
                    >
                      <span>ORCID {profile.orcid.id}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="relative order-1 flex items-center justify-center md:order-2 md:col-span-4">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(115,141,122,0.14)_0%,transparent_72%)] md:inset-2 md:h-auto md:w-auto"
                  />
                  {imageFailed ? (
                    <BotanicalMotif className="relative h-auto w-full max-w-[180px] md:max-w-[200px]" />
                  ) : (
                    <picture>
                      <source srcSet="./botanical-vigna.webp" type="image/webp" />
                      <img
                        src="./botanical-vigna.jpg"
                        alt="Botanical illustration of Vigna radiata leaves and slender pods"
                        width={220}
                        height={220}
                        decoding="async"
                        fetchPriority="high"
                        onError={() => setImageFailed(true)}
                        className="relative h-auto max-h-36 w-auto max-w-full object-contain mix-blend-multiply brightness-[1.07] contrast-[1.08] [mask-image:radial-gradient(closest-side,black_58%,transparent_96%)] md:max-h-44"
                      />
                    </picture>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Consistent Frosted Biography Modal */}
      <ModalShell
        open={bioOpen}
        onClose={() => setBioOpen(false)}
        titleId="bio-dialog-title"
        title={profile.name}
        subtitle={profile.role}
        caption={profile.affiliation}
        closeLabel="Close biography"
      >
        <section aria-labelledby="bio-overview-heading">
          <h3
            id="bio-overview-heading"
            className="font-serif type-body font-medium text-forest"
          >
            Academic biography
          </h3>
          <p className="mt-3 type-body text-ink">{profile.aboutBio}</p>
          <p className="mt-3 type-body text-ink-muted">{profile.heroLead}</p>
        </section>

        <section
          aria-labelledby="bio-research-heading"
          className="border-t hairline-divider pt-6"
        >
          <h3
            id="bio-research-heading"
            className="font-serif type-body font-medium text-forest"
          >
            Research focus
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {profile.researchPillars.map((pillar) => (
              <div key={pillar.id}>
                <p className="type-sm font-medium text-ink">{pillar.title}</p>
                <p className="mt-1 type-sm text-ink-muted">{pillar.detail}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 type-sm text-ink-muted">
            {profile.manuscript.thesisNote}
          </p>
        </section>

        <section
          aria-labelledby="bio-academic-path-heading"
          className="border-t hairline-divider pt-6"
        >
          <h3
            id="bio-academic-path-heading"
            className="font-serif type-body font-medium text-forest"
          >
            Academic path
          </h3>
          <div className="mt-4 space-y-4">
            {profile.education.map((entry) => (
              <div
                key={entry.id}
                className="grid grid-cols-1 gap-1 md:grid-cols-12 md:gap-4"
              >
                <div className="md:col-span-9">
                  <p className="type-body font-medium text-ink">
                    {entry.degree}
                  </p>
                  <p className="type-sm text-ink-muted">
                    {entry.institution}, {entry.location}
                  </p>
                </div>
                <div className="md:col-span-3 md:text-right">
                  <p className="type-sm font-medium text-ink tabular-nums">
                    {entry.period}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="bio-beyond-heading"
          className="border-t hairline-divider pt-6"
        >
          <h3
            id="bio-beyond-heading"
            className="font-serif type-body font-medium text-forest"
          >
            Beyond the field and identifiers
          </h3>
          <p className="mt-3 type-body text-ink-muted">
            {profile.creativeNote}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <p className="type-sm text-ink-muted">{profile.location}</p>
            <a
              href={profile.orcid.url}
              target="_blank"
              rel="noopener noreferrer"
              className="type-sm tabular-nums inline-flex items-center gap-1.5 font-medium text-forest transition-opacity duration-200 hover:opacity-80"
            >
              <span>ORCID {profile.orcid.id}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </section>
      </ModalShell>
    </AuroraBackground>
  );
}

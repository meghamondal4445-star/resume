import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { profile } from '../data/profile';
import { cn } from '../lib/utils';

export interface NavbarProps {
  onOpenCv: () => void;
}

const NAV_LINKS = [
  { id: 'research', label: 'Research', href: '#research' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'qualifications', label: 'Qualifications', href: '#qualifications' },
  { id: 'fieldwork', label: 'Fieldwork', href: '#fieldwork' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function Navbar({ onOpenCv }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.4] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const highlightId = hoveredId ?? activeId;

  return (
    <header className="no-print pointer-events-none fixed inset-x-0 top-4 z-40 px-4 sm:top-5 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-md flex-col items-center lg:max-w-[60rem]">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
          className={cn(
            'pointer-events-auto flex w-full items-center justify-between gap-3 rounded-full border px-4 py-1.5 backdrop-blur-md transform-gpu transition-[background-color,border-color,box-shadow] duration-300 sm:px-5',
            scrolled
              ? 'border-ink/12 bg-canvas/90 shadow-[0_14px_38px_-16px_rgba(22,38,31,0.24)]'
              : 'border-white/75 bg-white/75 shadow-[0_10px_28px_-16px_rgba(22,38,31,0.16)]',
          )}
        >
          {/* Brand masthead */}
          <div className="flex items-center lg:flex-1 lg:justify-start">
            <a
              href="#top"
              onClick={() => setMobileOpen(false)}
              className="whitespace-nowrap px-2 py-1 font-serif text-lg font-semibold tracking-[-0.025em] text-ink transition-colors duration-200 hover:text-forest sm:text-xl"
            >
              {profile.name}
            </a>
          </div>

          {/* Desktop floating nav links with sliding layoutId hover pill */}
          <nav
            aria-label="Primary navigation"
            onMouseLeave={() => setHoveredId(null)}
            className="hidden shrink-0 items-center gap-1 lg:flex"
          >
            {NAV_LINKS.map((item) => {
              const isHighlighted = highlightId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onFocus={() => setHoveredId(item.id)}
                  onBlur={() => setHoveredId(null)}
                  className={cn(
                    'type-sm relative whitespace-nowrap rounded-full px-3.5 py-1.5 font-medium transition-colors duration-200',
                    isHighlighted
                      ? 'text-forest-deep'
                      : 'text-ink-muted hover:text-ink',
                  )}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="nav-floating-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-parchment/95"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Primary CV modal trigger & mobile menu button */}
          <div className="flex items-center justify-end lg:flex-1">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCv();
              }}
              className="type-sm hidden cursor-pointer whitespace-nowrap rounded-full bg-forest px-4.5 py-1.5 font-medium text-canvas transition-colors duration-200 hover:bg-forest-deep lg:inline-flex"
            >
              Academic CV
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-floating-nav"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-ink transition-colors duration-200 hover:bg-parchment/80 lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </motion.div>

        {/* Mobile floating dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              id="mobile-floating-nav"
              aria-label="Mobile navigation"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }}
              transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
              className="pointer-events-auto mt-2.5 w-full max-w-md rounded-2xl border border-ink/12 bg-canvas/95 p-4 shadow-xl backdrop-blur-md lg:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="type-body rounded-xl px-3.5 py-2 text-ink-muted transition-colors duration-150 hover:bg-parchment/70 hover:text-ink"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="mt-2 border-t hairline-divider pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenCv();
                    }}
                    className="type-sm w-full cursor-pointer rounded-full bg-forest px-4 py-2.5 text-center font-medium text-canvas transition-colors duration-200 hover:bg-forest-deep"
                  >
                    Academic CV
                  </button>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

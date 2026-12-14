import { useEffect, useRef, useState, type ReactNode, type HTMLProps } from 'react';
import { cn } from '../../lib/utils';

interface AuroraBackgroundProps extends HTMLProps<HTMLDivElement> {
  children: ReactNode;
  showRadialGradient?: boolean;
  backgroundOverlay?: ReactNode;
}

export function AuroraBackground({
  className,
  children,
  showRadialGradient = true,
  backgroundOverlay,
  ...props
}: AuroraBackgroundProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.01 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={rootRef}
      data-aurora-paused={!inView ? 'true' : undefined}
      className={cn(
        'relative flex flex-col justify-center overflow-hidden bg-canvas text-ink',
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          'pointer-events-none absolute inset-0 isolate overflow-hidden [contain:layout_paint]',
          showRadialGradient &&
            '[mask-image:radial-gradient(ellipse_85%_75%_at_60%_25%,black_25%,transparent_100%)]',
        )}
        aria-hidden="true"
        style={
          {
            '--aurora':
              'repeating-linear-gradient(105deg, rgba(115, 141, 122, 0.28) 10%, rgba(166, 92, 59, 0.14) 16%, rgba(115, 141, 122, 0.22) 22%, rgba(236, 232, 223, 0.35) 28%, rgba(33, 73, 56, 0.18) 34%)',
            '--ivory-base':
              'repeating-linear-gradient(105deg, #f7f5f0 0%, #f7f5f0 7%, transparent 10%, transparent 12%, #f7f5f0 16%)',
          } as React.CSSProperties
        }
      >
        {/* Primary GPU-composited drifting botanical aurora texture */}
        <div
          className={cn(
            'animate-aurora pointer-events-none absolute -inset-y-6 -left-[60%] w-[220%] opacity-80 blur-[18px] will-change-transform',
            '[background-image:var(--ivory-base),var(--aurora)]',
            '[background-size:140%_100%,_95%_100%]',
          )}
        />
        {/* Secondary counter-drifting soft mist layer (replaces fixed-attachment multiply) */}
        <div
          className={cn(
            'animate-aurora-secondary pointer-events-none absolute -inset-y-6 -left-[50%] w-[210%] opacity-45 blur-[20px] will-change-transform',
            '[background-image:var(--aurora)]',
            '[background-size:110%_100%]',
          )}
        />
      </div>
      {backgroundOverlay}
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}

import type { ReactNode, HTMLProps } from 'react';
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
  return (
    <div
      className={cn(
        'relative flex flex-col justify-center overflow-hidden bg-canvas text-ink',
        className,
      )}
      {...props}
    >
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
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
        <div
          className={cn(
            'animate-aurora pointer-events-none absolute -inset-[10px] opacity-80 blur-[28px] will-change-transform',
            '[background-image:var(--ivory-base),var(--aurora)]',
            '[background-size:300%,_200%]',
            '[background-position:50%_50%,50%_50%]',
            'after:content-[""] after:absolute after:inset-0 after:[background-image:var(--ivory-base),var(--aurora)] after:[background-size:200%,_100%] after:animate-aurora after:[background-attachment:fixed] after:mix-blend-multiply',
            showRadialGradient &&
              '[mask-image:radial-gradient(ellipse_85%_75%_at_60%_25%,black_25%,transparent_100%)]',
          )}
        />
      </div>
      {backgroundOverlay}
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}

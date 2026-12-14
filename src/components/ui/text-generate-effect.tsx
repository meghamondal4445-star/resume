import { useEffect } from 'react';
import { motion, stagger, useAnimate, useReducedMotion } from 'motion/react';
import { cn } from '../../lib/utils';

interface TextGenerateEffectProps {
  words: string;
  className?: string;
  filter?: boolean;
  duration?: number;
}

export function TextGenerateEffect({
  words,
  className,
  filter = true,
  duration = 0.45,
}: TextGenerateEffectProps) {
  const [scope, animate] = useAnimate();
  const prefersReducedMotion = useReducedMotion();
  const wordsArray = words.split(' ');

  useEffect(() => {
    if (prefersReducedMotion || !scope.current) {
      return;
    }

    animate(
      'span',
      {
        opacity: 1,
        filter: filter ? 'blur(0px)' : 'none',
        y: 0,
      },
      {
        duration,
        delay: stagger(0.055),
        ease: [0.22, 1, 0.36, 1],
      },
    );
  }, [animate, duration, filter, prefersReducedMotion, scope]);

  if (prefersReducedMotion) {
    return <p className={cn('type-body text-ink-muted', className)}>{words}</p>;
  }

  return (
    <motion.p ref={scope} className={cn('type-body text-ink-muted', className)}>
      {wordsArray.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{
            opacity: 0.08,
            y: 4,
            filter: filter ? 'blur(6px)' : 'none',
          }}
          className="inline-block"
        >
          {word}
          {idx < wordsArray.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </motion.p>
  );
}

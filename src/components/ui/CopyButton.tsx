import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface CopyButtonProps {
  value: string;
  label?: string;
  variant?: 'light' | 'dark';
}

export function CopyButton({ value, label, variant = 'light' }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }

      setCopied(true);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => {
        setCopied(false);
        timeoutRef.current = null;
      }, 2000);
    } catch {
      setCopied(false);
    }
  }

  const isDark = variant === 'dark';
  const ariaLabel = copied
    ? `${label ?? value} copied to clipboard`
    : `Copy ${label ?? value}`;

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={ariaLabel}
      className={cn(
        'type-sm inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1 font-medium transition-colors duration-200',
        isDark
          ? copied
            ? 'border-[rgba(247,245,240,0.42)] bg-[rgba(247,245,240,0.14)] text-[#f7f5f0] focus-visible:outline-[#f7f5f0]'
            : 'border-[rgba(247,245,240,0.2)] bg-[rgba(247,245,240,0.06)] text-[rgba(247,245,240,0.84)] hover:border-[rgba(247,245,240,0.36)] hover:bg-[rgba(247,245,240,0.12)] hover:text-[#f7f5f0] focus-visible:outline-[#f7f5f0]'
          : copied
            ? 'border-[rgba(33,73,56,0.3)] bg-[rgba(33,73,56,0.1)] text-[var(--color-forest)]'
            : 'border-[var(--border-hairline)] bg-[var(--surface-glass)] text-[var(--color-ink-muted)] hover:border-[rgba(22,38,31,0.24)] hover:text-[var(--color-ink)]',
      )}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      <span>{copied ? 'Copied' : 'Copy'}</span>
    </button>
  );
}

import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { cn } from '../../lib/utils';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export interface ModalShellProps {
  open: boolean;
  onClose: () => void;
  titleId: string;
  title: string;
  subtitle?: string;
  caption?: string;
  closeLabel: string;
  headerActions?: ReactNode;
  printFriendly?: boolean;
  children: ReactNode;
}

/**
 * Shared frosted modal sheet matching the Academic CV summary styling,
 * dimensions, backdrop blur, keyboard/scroll handling, and hidden scrollbar.
 */
export function ModalShell({
  open,
  onClose,
  titleId,
  title,
  subtitle,
  caption,
  closeLabel,
  headerActions,
  printFriendly = false,
  children,
}: ModalShellProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.dataset.modalOpen = 'true';
    if (printFriendly) {
      document.body.dataset.printModal = 'true';
    }
    window.dispatchEvent(new CustomEvent('portfolio:modal-change', { detail: { open: true } }));

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      delete document.documentElement.dataset.modalOpen;
      if (printFriendly) {
        delete document.body.dataset.printModal;
      }
      window.dispatchEvent(new CustomEvent('portfolio:modal-change', { detail: { open: false } }));
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose, printFriendly]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          data-print-modal-root={printFriendly ? 'true' : undefined}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: EASE_EDITORIAL }}
          onClick={onClose}
          className={cn(
            'fixed inset-0 z-50 flex items-center justify-center bg-[radial-gradient(ellipse_at_center,rgba(19,34,27,0.44)_0%,rgba(19,34,27,0.62)_100%)] p-4 sm:p-6 md:bg-forest-deep/45 md:backdrop-blur-[4px]',
            printFriendly &&
              'print:static print:inset-auto print:block print:bg-transparent print:p-0 print:backdrop-blur-none',
          )}
        >
          <motion.div
            data-print-modal-sheet={printFriendly ? 'true' : undefined}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ opacity: 0, y: 10, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.99 }}
            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
            onClick={(event) => event.stopPropagation()}
            className={cn(
              'flex h-[88vh] max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/75 bg-canvas shadow-[0_1px_2px_rgba(22,38,31,0.06),0_24px_60px_-24px_rgba(19,34,27,0.34)] transform-gpu',
              printFriendly &&
                'print:block print:h-auto print:max-h-none print:max-w-none print:overflow-visible print:rounded-none print:border-0 print:bg-white print:shadow-none',
            )}
          >
            <header
              className={cn(
                'flex items-start justify-between gap-6 border-b hairline-divider px-6 py-6 md:px-10',
                printFriendly && 'print:px-0 print:pt-0 print:pb-4',
              )}
            >
              <div>
                <h2 id={titleId} className="type-section-heading">
                  {title}
                </h2>
                {subtitle && (
                  <p className="mt-1 type-body text-ink">{subtitle}</p>
                )}
                {caption && (
                  <p className="type-sm text-ink-muted">{caption}</p>
                )}
              </div>

              <div className="no-print flex items-center gap-1">
                {headerActions}
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label={closeLabel}
                  className="cursor-pointer rounded-lg p-2 text-ink-muted transition-colors duration-200 hover:bg-parchment hover:text-ink"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </header>

            <div
              data-print-modal-body={printFriendly ? 'true' : undefined}
              className={cn(
                'no-scrollbar flex-1 space-y-8 overflow-y-auto px-6 py-6 md:px-10 md:py-8',
                printFriendly && 'print:overflow-visible print:px-0 print:py-5 print:space-y-6',
              )}
            >
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

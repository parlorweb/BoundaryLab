import { X } from 'lucide-react';
import { useEffect, useId, useRef, type KeyboardEvent, type ReactNode } from 'react';

/** Where focus goes when the control that opened the dialog is gone by the time it closes. */
export const FOCUS_HOME = 'data-focus-home';

export function Dialog({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const pressedBackdrop = useRef(false);
  const titleId = useId();

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const home = opener?.closest<HTMLElement>(`[${FOCUS_HOME}]`);
    if (element.showModal) element.showModal();
    else element.setAttribute('open', '');
    // The heading, not the first field: a screen reader hears the title, and a phone keeps its keyboard down.
    heading.current?.focus();
    return () => {
      element.close?.();
      (opener?.isConnected ? opener : home)?.focus();
    };
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      // The menu drawer and the calculator also close on Escape. One press closes one thing.
      event.stopPropagation();
      onClose();
    }
    if (event.key !== 'Tab') return;
    const stops = [...event.currentTarget.querySelectorAll<HTMLElement>('button, input, select, textarea, a[href]')]
      .filter((el) => !el.hidden && !(el as HTMLButtonElement).disabled);
    const at = stops.indexOf(document.activeElement as HTMLElement);
    const leaving = event.shiftKey ? at <= 0 : at === stops.length - 1;
    if (!leaving) return;
    event.preventDefault();
    stops[event.shiftKey ? stops.length - 1 : 0]?.focus();
  };

  return (
    <dialog
      ref={dialog}
      className="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onKeyDown={onKeyDown}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onPointerDown={(event) => { pressedBackdrop.current = event.target === event.currentTarget; }}
      // Both ends of the click must land outside, so dragging a text selection out of a field does not close it.
      onClick={(event) => { if (event.target === event.currentTarget && pressedBackdrop.current) onClose(); }}
    >
      <div className="dialog-body" tabIndex={-1}>
        <div className="dialog-head">
          <h2 id={titleId} ref={heading} tabIndex={-1}>{title}</h2>
          <button type="button" className="icon-btn" aria-label="Close" onClick={onClose}><X aria-hidden="true" /></button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

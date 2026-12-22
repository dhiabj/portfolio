'use client';
import React, { useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { XMarkIcon } from '@heroicons/react/24/solid';
import HowItWorks from './HowItWorks';

/** The button on the Sarrafli figure and the full-page sheet it opens. */
const SarrafliSheet = () => {
  const [open, setOpen] = useState(false);
  const dialog = useRef(null);
  const exit = useRef(null);

  // A layout effect, so the sheet has a size before its contents measure themselves.
  useLayoutEffect(() => {
    if (!open || dialog.current.open) return;
    const root = document.documentElement;
    root.style.setProperty('--scrollbar', `${window.innerWidth - root.clientWidth}px`);
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
  }, [open]);

  // A tapped Close slides the sheet back down, or only fades it for a reader who
  // asks for less motion. From the keyboard (Escape, or a click with no pointer)
  // it closes at once.
  const close = ({ detail }) => {
    const sheet = dialog.current;
    if (!detail) {
      sheet.close();
      return;
    }
    if (exit.current) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    exit.current = sheet.animate(
      still ? { opacity: 0 } : { opacity: 0, transform: 'translateY(2.5rem)' },
      { duration: 200, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'forwards' }
    );
    exit.current.onfinish = () => sheet.close();
  };

  // However the sheet closed, drop the exit so it cannot touch the next opening.
  const closed = () => {
    exit.current?.cancel();
    exit.current = null;
    setOpen(false);
  };

  return (
    <>
      <button type="button" aria-haspopup="dialog" className="btn btn-cobalt" onClick={() => setOpen(true)}>
        See how Sarrafli works
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="sarrafli-how"
        onClose={closed}
        className="sheet m-0 h-full max-h-none w-full max-w-none overflow-y-auto overscroll-contain border-0 bg-cobalt p-0 text-paper">
        {open && (
          <>
            <div className="sticky top-0 z-20 h-[var(--header)] border-b-2 border-ink bg-paper text-ink">
              <div className="wrap flex h-full items-center justify-between gap-4">
                <span
                  className="flex items-center gap-3 text-lg font-extrabold tracking-tight"
                  style={{ fontVariationSettings: "'wdth' 112" }}>
                  <Image src="/images/projects/sarrafli-logo.svg" alt="" width={40} height={40} unoptimized />
                  Sarrafli
                </span>
                <button
                  type="button"
                  onClick={close}
                  className="btn-frame">
                  <XMarkIcon className="h-5 w-5" aria-hidden="true" />
                  Close
                </button>
              </div>
            </div>
            <HowItWorks titleId="sarrafli-how" />
          </>
        )}
      </dialog>
    </>
  );
};

export default SarrafliSheet;

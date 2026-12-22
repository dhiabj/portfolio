'use client';
import React, { useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { XMarkIcon } from '@heroicons/react/24/solid';
import HowItWorks from './HowItWorks';

/** The button on the Sarrafli figure and the full-page sheet it opens. */
const SarrafliSheet = () => {
  const [open, setOpen] = useState(false);
  const dialog = useRef(null);

  // A layout effect, so the sheet has a size before its contents measure themselves.
  useLayoutEffect(() => {
    if (!open || dialog.current.open) return;
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
  }, [open]);

  return (
    <>
      <button type="button" aria-haspopup="dialog" className="btn btn-cobalt" onClick={() => setOpen(true)}>
        See how Sarrafli works
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="sarrafli-how"
        onClose={() => setOpen(false)}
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
                  onClick={() => dialog.current.close()}
                  className="flex h-11 shrink-0 items-center gap-2 rounded-[3px] border-2 border-ink px-3 text-sm font-bold">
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

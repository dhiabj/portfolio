import React from 'react';

// A manual's chapter opening: the section number at poster size, then the title.
// The rule under it is its own box, so it can draw itself on scroll.
const SectionTitle = ({ n, children }) => (
  <div className="chapter relative flex flex-wrap items-end gap-x-[min(1.25rem,5vw)] gap-y-3 pb-[1.375rem] after:absolute after:inset-x-0 after:bottom-0 after:border-b-2 after:border-current sm:gap-x-8">
    <span className="numeral" aria-hidden="true">
      {n}
    </span>
    <h2 className="head max-w-[20ch] flex-1 basis-[8ch]">{children}</h2>
  </div>
);

export default SectionTitle;

import React from 'react';

// A manual's chapter opening: the section number at poster size, then the title.
const SectionTitle = ({ n, children, tone = 'border-ink' }) => (
  <div className={`flex flex-wrap items-end gap-x-[min(1.25rem,5vw)] gap-y-3 border-b-2 pb-5 sm:gap-x-8 ${tone}`}>
    <span className="numeral" aria-hidden="true">
      {n}
    </span>
    <h2 className="head max-w-[20ch] flex-1 basis-[8ch]">{children}</h2>
  </div>
);

export default SectionTitle;

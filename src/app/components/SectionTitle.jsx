import React from 'react';

// A manual's chapter opening: the section number at poster size, then the title.
const SectionTitle = ({ n, children, tone = 'border-ink' }) => (
  <div className={`flex items-end gap-5 border-b-2 pb-5 sm:gap-8 ${tone}`}>
    <span className="numeral" aria-hidden="true">
      {n}
    </span>
    <h2 className="head max-w-[20ch]">{children}</h2>
  </div>
);

export default SectionTitle;

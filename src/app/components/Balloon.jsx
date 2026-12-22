import React from 'react';

const SIZES = {
  default: 'h-8 w-8 text-sm',
  small: 'h-6 w-6 text-xs sm:h-7 sm:w-7',
};

/** A numbered yellow callout. */
const Balloon = ({ n, size = 'default', className = '', style }) => (
  <span
    className={`inline-flex shrink-0 items-center justify-center rounded-full border-2 border-ink bg-signal font-extrabold text-ink ${SIZES[size]} ${className}`}
    style={style}>
    {n}
  </span>
);

export default Balloon;

import { useEffect, useState } from 'react';

/**
 * Index of the last block whose top has passed the reading line (a fraction of
 * the viewport height), or -1 above the first one. `getNodes` must be stable.
 */
export default function useCurrentBlock(getNodes, line) {
  const [current, setCurrent] = useState(-1);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const y = window.innerHeight * line;
      let index = -1;
      getNodes().forEach((node, i) => {
        if (node && node.getBoundingClientRect().top <= y) index = i;
      });
      setCurrent(index);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [getNodes, line]);

  return current;
}

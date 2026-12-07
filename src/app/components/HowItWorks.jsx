'use client';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import ExplodedDrawing, { PARTS } from './ExplodedDrawing';
import useCurrentBlock from './useCurrentBlock';
import SectionTitle from './SectionTitle';

const STAGE_MS = 1500;

const STEPS = [
  {
    title: 'It collects.',
    body: 'On a schedule, Sarrafli visits 14 Tunisian banks and the Central Bank of Tunisia and reads their published exchange rates.',
    parts: [3, 4],
  },
  {
    title: 'It keeps, serves and ships.',
    body: 'The rates are stored in a database and an API hands them to the site. It all runs in Docker on a server, and GitHub Actions ships each change.',
    parts: [1, 2, 5],
  },
  {
    title: 'It speaks three languages.',
    body: 'The site reads in French, English and Arabic, laid out right to left for Arabic.',
    parts: [0],
  },
];

const FAULTS = [
  { status: 'A source stopped answering.', lit: [4], row: 0 },
  { status: 'The scheduled job caught it.', lit: [3], row: 0 },
  { status: 'Retrying automatically.', lit: [3], row: 0 },
  { status: 'Still failing, so an email alert goes out.', lit: [3], row: 1 },
];

const TROUBLES = [
  ['A bank page stops answering', 'The job retries by itself', 'Nobody'],
  ['It still fails after retrying', 'An email alert is sent', 'Me'],
];

const Balloon = ({ n }) => (
  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink bg-signal text-sm font-extrabold text-ink">
    {n}
  </span>
);

const Troubleshooting = ({ fault, onBreak }) => {
  const playing = fault >= 0 && fault < FAULTS.length;
  const current = fault >= 0 ? FAULTS[Math.min(fault, FAULTS.length - 1)] : null;

  return (
    <>
      <div className="on-paper mt-6 overflow-x-auto rounded-[3px] border-2 border-ink bg-paper text-ink">
        <table className="w-full border-collapse text-left text-sm sm:text-base [&_td]:p-2 [&_th]:p-2 sm:[&_td]:p-3 sm:[&_th]:p-3">
          <caption className="sr-only">Troubleshooting: what happens when a source fails</caption>
          <thead>
            <tr className="border-b-2 border-ink bg-shade">
              <th scope="col" className="w-[40%] align-bottom font-bold">
                Problem
              </th>
              <th scope="col" className="w-[37%] align-bottom font-bold">
                What happens
              </th>
              <th scope="col" className="align-bottom font-bold">
                Who steps in
              </th>
            </tr>
          </thead>
          <tbody>
            {TROUBLES.map((cells, row) => (
              <tr
                key={cells[0]}
                className={`border-b border-rule align-top transition-colors last:border-b-0 ${current?.row === row ? 'bg-signal' : ''}`}>
                {cells.map((cell) => (
                  <td key={cell}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        {/* The scroll margin keeps a focused button clear of the pinned drawing. */}
        <button type="button" className="btn btn-paper under-figure" aria-disabled={playing} onClick={() => !playing && onBreak()}>
          {playing ? 'Playing…' : fault === -1 ? 'Break one source' : 'Break it again'}
        </button>
        <p className="min-h-[1.5rem] font-bold" role="status">
          {current?.status}
        </p>
      </div>
      <p className="mt-3 text-sm">A drawing of how Sarrafli handles failure, not a live feed.</p>
    </>
  );
};

/**
 * Cover plus section 1. One drawing stays on screen (on wide screens) while the
 * explanation scrolls past it; it separates, it is never redrawn.
 */
const HowItWorks = ({ children }) => {
  const [fault, setFault] = useState(-1);
  const [wide, setWide] = useState(true);
  const blocks = useRef([]);
  const getBlocks = useCallback(() => blocks.current, []);
  // Block 0 is the cover, so -1 below means "on the cover". On small screens the
  // pinned drawing covers the top, so the reading line sits lower.
  const active = Math.max(useCurrentBlock(getBlocks, wide ? 0.5 : 0.8), 0) - 1;

  useEffect(() => {
    const query = window.matchMedia('(min-width: 64rem)');
    const sync = () => setWide(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (fault < 0 || fault >= FAULTS.length) return undefined;
    const timer = setTimeout(() => setFault((f) => f + 1), STAGE_MS);
    return () => clearTimeout(timer);
  }, [fault]);

  const watching = active === STEPS.length;
  // The walkthrough shows while it plays, and afterwards only beside its own text.
  const playing = fault >= 0 && fault < FAULTS.length;
  const shownFault = playing || watching ? fault : -1;
  const lit =
    shownFault >= 0
      ? FAULTS[Math.min(shownFault, FAULTS.length - 1)].lit
      : watching
        ? [3]
        : (STEPS[active]?.parts ?? []);

  const track = (index) => (node) => {
    blocks.current[index + 1] = node;
  };

  return (
    <div className="on-cobalt bg-cobalt text-paper">
      <div className="wrap lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.04fr)] lg:gap-x-12">
        <div ref={track(-1)} data-step="-1" className="lg:col-start-1 lg:row-start-1">
          {children}
        </div>

        {/* `contents` on small screens lets the drawing, without its caption, stay
            pinned through section 1. */}
        <div className="contents lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:block">
          <figure className="contents lg:sticky lg:top-[var(--header)] lg:z-10 lg:flex lg:h-[calc(100svh-var(--header))] lg:flex-col lg:justify-center lg:bg-cobalt lg:py-6">
            <div className="pinned-figure sticky top-[var(--header)] z-10 -mx-[var(--gutter)] border-b-2 border-paper bg-cobalt px-[var(--gutter)] py-2 lg:static lg:mx-0 lg:border-b-0 lg:px-0 lg:py-0 lg:pr-[30%]">
              {/* Both cuts are in the server HTML and CSS picks one, so phones never flash the wide one. */}
              <ExplodedDrawing
                open={active >= 0}
                compact
                lit={lit}
                fault={shownFault}
                className="pinned-drawing mx-auto block h-[30svh] w-full lg:hidden"
              />
              <ExplodedDrawing
                open={active >= 0}
                lit={lit}
                fault={shownFault}
                className="mx-auto hidden h-auto max-h-[calc(100svh-var(--header)-6rem)] w-full lg:block"
              />
            </div>
            <figcaption className="mt-2 text-sm lg:mt-5 lg:border-t lg:border-paper lg:pt-3">
              <strong className="font-extrabold">Fig. 1</strong> Sarrafli, a system of mine, taken apart. It is live at{' '}
              <a href="https://sarrafli.net/" target="_blank" rel="noopener" className="font-bold underline">
                sarrafli.net
              </a>
              .
            </figcaption>
          </figure>
        </div>

        <section id="how" className="under-figure pb-16 pt-14 lg:col-start-1 lg:row-start-2 lg:pb-24 lg:pt-8">
          {/* Small screens have no printed labels on the drawing, so it gets a key. */}
          <ol className="mb-12 grid grid-cols-[repeat(auto-fill,minmax(min(100%,8rem),1fr))] gap-x-4 gap-y-3 text-sm lg:hidden" aria-label="Parts of Fig. 1">
            {PARTS.map((part, i) => (
              <li key={part.name} className="flex items-start gap-2">
                <Balloon n={i + 1} />
                <span>
                  <span className="block font-bold">{part.name}</span>
                  {part.note}
                </span>
              </li>
            ))}
          </ol>

          <SectionTitle n={1} tone="border-paper">
            How it works
          </SectionTitle>

          {STEPS.map((step, i) => (
            <div
              key={step.title}
              ref={track(i)}
              data-step={i}
              className="border-b border-paper py-10 lg:flex lg:min-h-[56svh] lg:flex-col lg:justify-center">
              <h3 className="subhead">{step.title}</h3>
              <p className="mt-4 max-w-[46ch] text-lg leading-relaxed">{step.body}</p>
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold" aria-label="Parts involved">
                {step.parts.map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <Balloon n={p + 1} />
                    {PARTS[p].name}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div
            ref={track(STEPS.length)}
            data-step={STEPS.length}
            className="pt-10 lg:flex lg:min-h-[80svh] lg:flex-col lg:justify-center">
            <h3 className="subhead">When something breaks.</h3>
            <p className="mt-4 max-w-[46ch] text-lg leading-relaxed">
              Software that runs unattended has to look after itself, and say so when it cannot.
            </p>
            <Troubleshooting fault={fault} onBreak={() => setFault(0)} />
          </div>
        </section>
      </div>
    </div>
  );
};

export default HowItWorks;

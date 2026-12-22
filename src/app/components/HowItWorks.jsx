'use client';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import Balloon from './Balloon';
import ExplodedDrawing, { Caption, PARTS, PartsKey } from './ExplodedDrawing';
import useCurrentBlock from './useCurrentBlock';

const STAGE_MS = 1500;

const STEPS = [
  {
    title: 'It collects.',
    body: 'On a schedule, Sarrafli visits 14 Tunisian banks, the Central Bank of Tunisia and La Poste Tunisienne, and reads their published exchange rates.',
    parts: [3, 4],
  },
  {
    title: 'It keeps, serves and ships.',
    body: 'The rates are stored in a database and an API hands them to the site. It all runs in Docker on an OVH VPS, and GitHub Actions ships each change.',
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

const BREAK_LABELS = ['Break one source', 'Playing…', 'Break it again'];

const TROUBLES = [
  ['A bank page stops answering', 'The job retries by itself', 'Nobody'],
  ['It still fails after retrying', 'An email alert is sent', 'Me'],
];

const Troubleshooting = ({ fault, onBreak }) => {
  const playing = fault >= 0 && fault < FAULTS.length;
  const current = fault >= 0 ? FAULTS[Math.min(fault, FAULTS.length - 1)] : null;
  const label = BREAK_LABELS[playing ? 1 : fault === -1 ? 0 : 2];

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
          {/* The labels share one cell, so the button keeps the widest one's width. */}
          <span className="grid">
            {BREAK_LABELS.map((text) => (
              <span key={text} className={`[grid-area:1/1] ${text === label ? '' : 'invisible'}`}>
                {text}
              </span>
            ))}
          </span>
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
 * The inside of the Sarrafli sheet. One drawing stays on screen while the
 * explanation scrolls past it; it separates, it is never redrawn.
 */
const HowItWorks = ({ titleId }) => {
  const [fault, setFault] = useState(-1);
  const [wide, setWide] = useState(true);
  // The wide drawing arrives closed and comes apart once the sheet is in place.
  const [apart, setApart] = useState(false);
  const blocks = useRef([]);
  const getBlocks = useCallback(() => blocks.current, []);
  // On small screens the pinned drawing covers the top, so the reading line sits lower.
  const active = useCurrentBlock(getBlocks, wide ? 0.5 : 0.8);

  useEffect(() => {
    const timer = setTimeout(() => setApart(true), 450);
    return () => clearTimeout(timer);
  }, []);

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
    blocks.current[index] = node;
  };

  return (
    <div className="on-cobalt">
      <div className="wrap lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.04fr)] lg:gap-x-12">
        {/* `contents` on small screens lets the drawing, without its caption, stay
            pinned while the text scrolls. */}
        <div className="contents lg:col-start-2 lg:row-start-1 lg:block">
          <figure className="contents lg:sticky lg:top-[var(--header)] lg:z-10 lg:flex lg:h-[calc(100svh-var(--header))] lg:flex-col lg:justify-center lg:py-6">
            <div className="pinned-figure sticky top-[var(--header)] z-10 -mx-[var(--gutter)] border-b-2 border-paper bg-cobalt px-[var(--gutter)] py-2 lg:static lg:mx-0 lg:border-b-0 lg:px-0 lg:py-0 lg:pr-[30%]">
              {/* CSS picks one of the two cuts. */}
              <ExplodedDrawing
                compact
                lit={lit}
                fault={shownFault}
                className="pinned-drawing mx-auto block h-[30svh] w-full lg:hidden"
              />
              <ExplodedDrawing
                open={apart}
                lit={lit}
                fault={shownFault}
                className="mx-auto hidden h-auto max-h-[calc(100svh-var(--header)-6rem)] w-full lg:block"
              />
            </div>
            <Caption className="mt-2 lg:mt-5 lg:border-t lg:border-paper lg:pt-3" linkClassName="under-figure" />
          </figure>
        </div>

        <div className="pb-16 pt-10 lg:col-start-1 lg:row-start-1 lg:pb-24 lg:pt-16">
          <h2 id={titleId} className="head border-b-2 border-paper pb-5">
            How it works
          </h2>
          <PartsKey className="mt-8" />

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
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;

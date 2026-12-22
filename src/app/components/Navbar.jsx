'use client';
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Bars2Icon, XMarkIcon } from '@heroicons/react/24/solid';
import useCurrentBlock from './useCurrentBlock';

const SECTIONS = [
  { n: 1, title: 'Work', id: 'projects' },
  { n: 2, title: 'Services', id: 'services' },
  { n: 3, title: 'About', id: 'about' },
  { n: 4, title: 'Contact', id: 'contact' },
];

const sectionNodes = () => SECTIONS.map(({ id }) => document.getElementById(id));

const Navbar = () => {
  const [menu, setMenu] = useState(false);
  const header = useRef(null);
  const toggle = useRef(null);
  // The open section's tab is inked.
  const current = SECTIONS[useCurrentBlock(sectionNodes, 0.4)]?.id;

  useEffect(() => {
    if (!menu) return undefined;
    const close = (event) => {
      if (event.key !== 'Escape') return;
      setMenu(false);
      toggle.current?.focus();
    };
    // The menu lies over the page, so a press outside the header closes it.
    const dismiss = (event) => {
      if (!header.current.contains(event.target)) setMenu(false);
    };
    window.addEventListener('keydown', close);
    window.addEventListener('pointerdown', dismiss);
    return () => {
      window.removeEventListener('keydown', close);
      window.removeEventListener('pointerdown', dismiss);
    };
  }, [menu]);

  // The menu closes once focus moves on to the page. No target means a click on
  // something unfocusable (Safari does this for links), so it stays open.
  const closeOnLeave = ({ currentTarget, relatedTarget }) => {
    if (relatedTarget && !currentTarget.contains(relatedTarget)) setMenu(false);
  };

  return (
    <header ref={header} onBlur={closeOnLeave} className="sticky top-0 z-40 border-b-2 border-ink bg-paper">
      <nav className="wrap header-bar flex h-[calc(var(--header)-2px)] items-stretch justify-between gap-[min(1rem,3vw)]" aria-label="Contents">
        <Link href="/#" className="flex min-w-0 items-center gap-3 leading-tight lg:whitespace-nowrap">
          <span className="text-lg font-extrabold leading-tight tracking-tight" style={{ fontVariationSettings: "'wdth' 112" }}>
            Dhia Bejaoui
          </span>
          <span className="hidden border-l border-rule pl-3 text-sm text-muted xl:inline">Owner&apos;s manual</span>
        </Link>

        <div className="ml-auto hidden items-stretch gap-4 lg:flex">
          <ul className="flex items-stretch">
            {SECTIONS.map(({ title, id }) => {
              const isOpen = current === id;
              return (
                <li key={id} className="flex">
                  <a
                    href={`#${id}`}
                    aria-current={isOpen ? 'location' : undefined}
                    className={`flex items-center whitespace-nowrap border-y-[3px] border-t-transparent px-3 text-sm font-semibold transition-colors ${isOpen ? 'border-b-cobalt text-cobalt' : 'border-b-transparent hover:border-b-ink'}`}>
                    {title}
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener"
            className="btn btn-cobalt my-auto !min-h-[2.5rem] whitespace-nowrap !px-4 !text-sm">
            Download CV
          </a>
        </div>

        {/* Thumb tabs on the page edge; the open one is inked and pulled out. */}
        <ul className="index-tabs fixed right-0 top-[4.5rem] hidden flex-col lg:flex">
          {SECTIONS.map(({ n, title, id }) => {
            const isOpen = current === id;
            return (
              <li key={id} className="-mt-0.5 first:mt-0">
                <a
                  href={`#${id}`}
                  aria-current={isOpen ? 'location' : undefined}
                  className={`flex h-[min(7.7rem,calc((100svh-5rem)/4))] w-[3.25rem] flex-col items-center gap-1 overflow-hidden rounded-l-lg border-2 border-r-0 border-ink py-1 transition-[transform,background-color,color] duration-200 ease-[var(--ease-out)] focus-visible:translate-x-0 focus-visible:[outline-offset:-6px] ${isOpen ? 'translate-x-0 bg-ink text-paper focus-visible:outline-paper' : 'translate-x-2 bg-paper text-ink hover:translate-x-0'}`}>
                  <span className="text-[length:min(1.5rem,3.4svh)] font-black leading-none" style={{ fontVariationSettings: "'wdth' 64" }}>
                    {n}
                  </span>
                  <span className="whitespace-nowrap text-[length:min(0.75rem,1.7svh)] font-bold [writing-mode:vertical-rl]">{title}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <button
          ref={toggle}
          type="button"
          aria-expanded={menu}
          aria-controls="contents-menu"
          onClick={() => setMenu((v) => !v)}
          className="btn-frame my-auto min-w-[2.75rem] lg:hidden">
          {menu ? <XMarkIcon className="h-5 w-5" aria-hidden="true" /> : <Bars2Icon className="h-5 w-5" aria-hidden="true" />}
          <span className="header-label">Contents</span>
        </button>
      </nav>

      {menu && (
        <ul id="contents-menu" className="menu-in wrap absolute inset-x-0 top-full max-h-[calc(100svh-var(--header))] overflow-y-auto overscroll-contain border-y-2 border-ink bg-paper pb-3 lg:hidden">
          {SECTIONS.map(({ n, title, id }) => (
            <li key={id} className="border-b border-rule">
              <a href={`#${id}`} onClick={() => setMenu(false)} className="flex items-baseline gap-4 py-3 text-lg font-bold active:bg-shade">
                <span className="w-5 text-2xl font-black text-cobalt" style={{ fontVariationSettings: "'wdth' 64" }}>
                  {n}
                </span>
                {title}
              </a>
            </li>
          ))}
          <li>
            <a href="/resume.pdf" target="_blank" rel="noopener" className="block py-3 text-lg font-bold text-cobalt active:bg-shade">
              Download CV
            </a>
          </li>
        </ul>
      )}
    </header>
  );
};

export default Navbar;

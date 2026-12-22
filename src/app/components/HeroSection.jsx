import React from 'react';
import ExplodedDrawing, { Caption, PartsKey } from './ExplodedDrawing';

const HeroSection = () => {
  return (
    <div className="cover-in on-cobalt bg-cobalt text-paper">
      <div className="wrap lg:grid lg:min-h-[calc(100svh-var(--header))] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.04fr)] lg:gap-x-12">
        <div className="flex flex-col justify-center pb-8 pt-10 lg:py-8">
          <h1
            className="text-[clamp(min(3.75rem,18.75vw),min(7.6vw,13vh),6rem)] font-extrabold leading-[0.92] tracking-[-0.03em]"
            style={{ fontVariationSettings: "'wdth' 116" }}>
            Dhia
            <br />
            Bejaoui
          </h1>
          <p className="rise subhead mt-6 max-w-[18ch] border-t-2 border-paper pt-5">
            I build software that stays running.
          </p>
          <p className="rise mt-4 max-w-[46ch] text-lg [animation-delay:50ms]">Fullstack and systems engineer. I build web apps, APIs and the data pipelines behind them.</p>

          <div className="rise mt-7 flex flex-wrap gap-4 [animation-delay:90ms]">
            <a href="#projects" className="btn btn-paper">
              See the work
            </a>
            <a href="/resume.pdf" target="_blank" rel="noopener" className="btn btn-outline">
              Download CV
            </a>
          </div>

          <p className="rise mt-7 [animation-delay:130ms]">
            <a href="#contact" className="hit font-bold underline">
              Available for work
            </a>
          </p>
        </div>

        <figure className="flex flex-col justify-center pb-12 lg:py-6">
          <div className="lg:pr-[30%]">
            <ExplodedDrawing compact className="mx-auto block h-auto max-h-[75svh] w-full lg:hidden" />
            <ExplodedDrawing className="mx-auto hidden h-auto max-h-[calc(100svh-var(--header)-6rem)] w-full lg:block" />
          </div>
          <PartsKey className="mt-5" />
          <Caption className="mt-5 border-t border-paper pt-3" />
        </figure>
      </div>
    </div>
  );
};

export default HeroSection;

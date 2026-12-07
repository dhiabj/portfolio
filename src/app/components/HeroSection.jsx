import React from 'react';
import Link from 'next/link';
import HowItWorks from './HowItWorks';

const HeroSection = () => {
  return (
    <HowItWorks>
      <div className="flex flex-col justify-center pb-8 pt-10 lg:min-h-[calc(100svh-var(--header))] lg:py-8">
        <h1
          className="text-[clamp(min(3.75rem,18.75vw),min(7.6vw,13vh),6rem)] font-extrabold leading-[0.92] tracking-[-0.03em]"
          style={{ fontVariationSettings: "'wdth' 116" }}>
          Dhia
          <br />
          Bejaoui
        </h1>
        <p className="subhead mt-6 max-w-[18ch] border-t-2 border-paper pt-5">
          I build software that stays running.
        </p>
        <p className="mt-4 text-lg">Fullstack and systems engineer in Bizerte, Tunisia (UTC+1).</p>

        <div className="mt-7 flex flex-wrap gap-4">
          <Link href="#projects" className="btn btn-paper">
            See the work
          </Link>
          <a href="/resume.pdf" target="_blank" rel="noopener" className="btn btn-outline">
            Download CV
          </a>
        </div>

        <p className="mt-7">
          <Link href="#contact" className="hit font-bold underline">
            Available for work
          </Link>
        </p>
      </div>
    </HowItWorks>
  );
};

export default HeroSection;

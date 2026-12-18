import React from 'react';

// [group, tools]. The tools I reach for most; the full list is in About.
const KEY = [
  ['Languages', ['TypeScript', 'JavaScript', 'Python']],
  ['Front end', ['React', 'Next.js', 'React Native', 'Tailwind CSS']],
  ['Back end', ['Node.js', 'NestJS', 'FastAPI']],
  ['Data', ['PostgreSQL', 'MongoDB']],
  ['Testing', ['Playwright', 'Vitest', 'Jest']],
  ['Tooling', ['Docker', 'GitHub Actions', 'Claude Code']],
];

const HeroSection = () => {
  return (
    <div className="on-cobalt bg-cobalt text-paper">
      <div className="wrap grid gap-x-12 gap-y-14 pb-14 pt-10 lg:min-h-[calc(100svh-var(--header))] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.04fr)] lg:items-center lg:py-10">
        <div>
          <h1
            className="text-[clamp(min(3.75rem,18.75vw),min(7.6vw,13vh),6rem)] font-extrabold leading-[0.92] tracking-[-0.03em]"
            style={{ fontVariationSettings: "'wdth' 116" }}>
            Dhia
            <br />
            Bejaoui
          </h1>
          <p className="mt-6 max-w-[56ch] border-t-2 border-paper pt-5 text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
            Software engineer who takes Figma designs to live products and builds the back end behind them. I work in
            TypeScript with Next.js and NestJS, and I have shipped Stripe payments, a React Native app and a live data
            platform that real users rely on.
          </p>

          <div className="mt-7 flex flex-wrap gap-4">
            <a href="#projects" className="btn btn-paper">
              See the work
            </a>
            <a href="/resume.pdf" target="_blank" rel="noopener" className="btn btn-outline">
              Download CV
            </a>
          </div>

          <p className="mt-7">
            <a href="#contact" className="hit font-bold underline">
              Available for work
            </a>
          </p>
        </div>

        {/* A manual's key: what it is made of, in plain rows. */}
        <section aria-labelledby="key" className="on-paper border-2 border-ink bg-paper p-6 text-ink sm:p-8 lg:mr-[3%]">
          <h2 id="key" className="subhead">
            Technical Skills
          </h2>
          <dl className="mt-5 border-t-2 border-ink text-lg">
            {KEY.map(([group, tools]) => (
              <div
                key={group}
                className="grid grid-cols-[min(7.5rem,30vw)_minmax(0,1fr)] gap-x-4 border-b border-rule py-3.5">
                <dt className="font-bold">{group}</dt>
                <dd>{tools.join(', ')}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm">
            The ones I reach for most.{' '}
            <a href="#about" className="hit font-bold text-cobalt underline">
              Full list under About
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
};

export default HeroSection;

import React from 'react';
import SectionTitle from './SectionTitle';

const SKILL_GROUPS = [
  { label: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'PHP'] },
  {
    label: 'Front end',
    items: [
      'React',
      'Next.js',
      'Vue.js',
      'React Native',
      'Tailwind CSS',
      'Redux',
      'Pinia',
      'TanStack Query',
      'next-intl',
      'Zod',
      'React Hook Form',
    ],
  },
  { label: 'Back end', items: ['Node.js', 'Express.js', 'NestJS', 'FastAPI', 'Symfony'] },
  { label: 'Data', items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Firebase'] },
  { label: 'Testing', items: ['Jest', 'Vitest', 'Playwright', 'Detox'] },
  { label: 'Tooling', items: ['Claude Code', 'Docker', 'GitHub Actions', 'Git'] },
];

// [school, field and city, graduation]
const EDUCATION = [
  ['ESPRIT', 'Engineering & Technologies, Tunis', 'December 2024'],
  ['ISSATM', 'Applied Sciences & Technology, Mateur', 'July 2021'],
];

// [name, issuer and date, public verification page]
const CERTIFICATIONS = [
  [
    'AWS Certified Cloud Practitioner',
    'Amazon Web Services, December 2026',
    'https://www.credly.com/badges/96db21f8-2c49-4905-8d82-bca099c69d32/public_url',
  ],
  [
    'Apollo Graph Developer, Associate',
    'Apollo GraphQL, November 2026',
    'https://www.apollographql.com/tutorials/certifications/ca82fd68-31f2-4d2e-bfdf-5ed895df3cd2',
  ],
  [
    'Claude Code 101',
    'Anthropic, April 2026',
    'https://academy.claude.com/verify/a85ca04ee2cd9be338f489bb2ad570d5',
  ],
  [
    'Claude Code in Action',
    'Anthropic, April 2026',
    'https://academy.claude.com/verify/c59cf5c9dc5b4fe13ba2b2509fd9726e',
  ],
  [
    'Introduction to Agent Skills',
    'Anthropic, May 2026',
    'https://academy.claude.com/verify/a93e19345e31ef67a2c5e1c8546c4f3c',
  ],
  [
    'Introduction to Subagents',
    'Anthropic, May 2026',
    'https://academy.claude.com/verify/319b40906b9ea67519ab1b6db7ca8d51',
  ],
];

const AboutSection = () => {
  return (
    <section id="about" className="scroll-mt-16 py-20 lg:py-28">
      <div className="wrap">
        <SectionTitle n={4}>An engineer who thinks in systems, not just screens.</SectionTitle>

        <div className="mt-10 grid gap-6 text-lg leading-relaxed lg:grid-cols-2 lg:gap-12">
          <p className="max-w-[58ch]">
            I work across the whole stack, but I&apos;m happiest where the hard parts live: scraping
            and normalizing messy data, scheduling jobs that retry and alert when something breaks,
            and shaping APIs that stay predictable under load.
          </p>
          <p className="max-w-[58ch]">
            On top of that I build fast, accessible interfaces with React, Next.js and Vue. I like
            shipping things that run in production and keep running, and I pick up whatever a
            project needs to get there.{' '}
            <mark className="box-decoration-clone bg-signal px-1 text-ink">
              I also use Claude Code with custom rules, reusable prompts and skill-based workflows
            </mark>{' '}
            to move faster without lowering engineering standards.
          </p>
        </div>

        <h3 className="subhead mt-20">Specifications</h3>
        <dl className="mt-5 border-t-2 border-ink">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.label}
              className="grid gap-1 border-b border-rule px-3 py-3.5 odd:bg-shade sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6">
              <dt className="font-bold">{group.label}</dt>
              <dd>{group.items.join(', ')}</dd>
            </div>
          ))}
        </dl>

        <h3 className="subhead mt-20">Certification</h3>
        <dl className="mt-5 border-t-2 border-ink">
          {CERTIFICATIONS.map(([name, issuer, url]) => (
            <div
              key={name}
              className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-1 border-b border-rule px-3 py-3.5 sm:grid-cols-[minmax(0,1fr)_19rem_4rem]">
              <dt className="col-span-2 font-bold sm:col-span-1">{name}</dt>
              <dd className="[overflow-wrap:anywhere]">{issuer}</dd>
              <dd className="sm:text-right">
                <a
                  href={url}
                  target="_blank"
                  rel="noopener"
                  aria-label={`Verify ${name}`}
                  className="hit font-bold text-cobalt underline">
                  Verify
                </a>
              </dd>
            </div>
          ))}
        </dl>

        <h3 className="subhead mt-20">Education</h3>
        <dl className="mt-5 border-t-2 border-ink">
          {EDUCATION.map(([school, detail, graduated]) => (
            <div
              key={school}
              className="grid gap-1 border-b border-rule px-3 py-3.5 sm:grid-cols-[12rem_minmax(0,1fr)_auto] sm:gap-6">
              <dt className="font-bold">{school}</dt>
              <dd>{detail}</dd>
              <dd className="sm:text-right">Graduated {graduated}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default AboutSection;

import React from 'react';
import Link from 'next/link';
import SectionTitle from './SectionTitle';

// Pictograms share one 2.5 stroke and one cobalt part each.
// Each service is tied to the figure that proves it.
const SERVICES = [
  {
    name: 'Company websites',
    body: 'A public site for your business, built from reusable, type-safe components with automated tests.',
    proof: ['Fig. 3, Sparkling', '#sparkling'],
    icon: (
      <>
        <rect x="6" y="10" width="44" height="36" />
        <path d="M6 20h44" />
        <rect x="13" y="27" width="16" height="12" className="fill-cobalt" />
        <path d="M35 28h9M35 36h9" />
      </>
    ),
  },
  {
    name: 'Web apps and APIs',
    body: 'The screens and the back end behind them: sign-in, email, databases and the API in between.',
    proof: ['Fig. 4, CodeSensei', '#codesensei'],
    icon: (
      <>
        <rect x="6" y="8" width="26" height="20" />
        <rect x="24" y="30" width="26" height="18" className="fill-cobalt" />
        <path d="M32 18h11v12M13 28v11h11" />
      </>
    ),
  },
  {
    name: 'Data pipelines',
    body: 'Information collected from other sites on a timetable, with retries and an email when something fails.',
    proof: ['Fig. 2, Sarrafli', '#sarrafli'],
    icon: (
      <>
        <circle cx="28" cy="28" r="20" />
        <circle cx="28" cy="28" r="4" className="fill-cobalt" />
        <path d="M28 16v12l9 6M42 8l2 10-10 1" />
      </>
    ),
  },
  {
    name: 'Multilingual interfaces',
    body: 'French, English and Arabic in one product, including right-to-left layouts.',
    proof: ['Fig. 2, Sarrafli', '#sarrafli'],
    icon: (
      <>
        <path d="M6 8h30v22H18l-8 8v-8H6Z" />
        <path d="M50 22H24v20h16l8 8v-8h2Z" className="fill-cobalt" />
      </>
    ),
  },
  {
    name: 'AI features',
    body: 'A language model doing a useful job inside your product, such as reviewing code.',
    proof: ['Fig. 4, CodeSensei', '#codesensei'],
    icon: (
      <>
        <path d="M24 8l5 15 15 5-15 5-5 15-5-15-15-5 15-5Z" />
        <circle cx="43" cy="13" r="6" className="fill-cobalt" />
      </>
    ),
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="scroll-mt-16 pb-20 lg:pb-28">
      <div className="wrap">
        <SectionTitle n={3}>What I can build for you.</SectionTitle>

        <ul>
          {SERVICES.map((service) => (
            <li
              key={service.name}
              className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-[min(1.5rem,7.5vw)] gap-y-3 border-b border-ink py-7 lg:grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,1.2fr)_12rem] lg:gap-x-10">
              <svg
                viewBox="0 0 56 56"
                strokeWidth="2.5"
                strokeLinejoin="round"
                className="h-[min(3.5rem,17.5vw)] w-[min(3.5rem,17.5vw)] fill-none stroke-ink"
                aria-hidden="true">
                {service.icon}
              </svg>
              <h3 className="subhead">{service.name}</h3>
              <p className="col-span-2 max-w-[52ch] text-lg leading-relaxed lg:col-span-1">{service.body}</p>
              <Link
                href={service.proof[1]}
                className="hit col-span-2 w-fit font-bold text-cobalt underline lg:col-span-1 lg:justify-self-end">
                See {service.proof[0]}
              </Link>
            </li>
          ))}
        </ul>

        <Link href="#contact" className="btn btn-cobalt mt-10">
          Tell me what you need
        </Link>
      </div>
    </section>
  );
};

export default ServicesSection;

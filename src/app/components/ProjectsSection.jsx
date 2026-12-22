import React from 'react';
import ProjectCard from './ProjectCard';
import SectionTitle from './SectionTitle';
import SarrafliSheet from './SarrafliSheet';

const projectsData = [
  {
    slug: 'sarrafli',
    title: 'Sarrafli',
    kind: 'Data platform',
    description:
      "Shows today's exchange rates from 14 Tunisian banks, the Central Bank of Tunisia and La Poste Tunisienne, in French, English and Arabic. It collects them on a schedule, tries again when a source fails, and sends an email if it still cannot.",
    callouts: [
      [36, 33, 'The best rate today'],
      [70, 34, 'Currency converter'],
      [82, 9, 'Three languages'],
    ],
    image: '/images/projects/3.png',
    host: 'OVH VPS',
    previewUrl: 'https://sarrafli.net/',
    skills: ['Next.js', 'FastAPI', 'MongoDB', 'APScheduler', 'next-intl', 'Untitled UI', 'Docker', 'Playwright'],
  },
  {
    slug: 'sparkling',
    title: 'Sparkling',
    kind: 'Company website',
    description:
      'The public website of Sparkling Co. Ltd, a Swiss-British software agency and startup studio. Built end to end in under a week with the help of an internal Claude Code plugin, with automated tests from the start.',
    callouts: [
      [56, 28, 'What the company does'],
      [26, 68, 'Booking a call'],
      [47, 5, 'Finding your way'],
    ],
    image: '/images/projects/4.png',
    previewUrl: 'https://www.sparkling.co.com/',
    skills: ['Next.js', 'Tailwind CSS', 'Untitled UI', 'React Hook Form', 'Zod', 'Playwright'],
  },
  {
    slug: 'codesensei',
    title: 'CodeSensei',
    kind: 'AI tooling',
    description:
      'Give it a piece of code and it tells you how to make it better, in several programming languages, using Google Gemini. It has its own sign-in and email.',
    callouts: [
      [35, 28, 'Your code'],
      [92, 37, 'The review'],
      [6, 31, 'Past reviews'],
    ],
    image: '/images/projects/1.png',
    gitUrl: 'https://github.com/dhiabj/CodeSensei',
    previewUrl: 'https://code-sensei-five.vercel.app/',
    skills: ['Vue 3', 'NestJS', 'MongoDB', 'Gemini API', 'Pinia', 'JWT'],
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="scroll-mt-16 py-20 lg:py-28">
      <div className="wrap">
        <SectionTitle n={1}>Systems currently in production.</SectionTitle>
        <div className="mt-12 flex flex-col gap-20 lg:mt-16 lg:gap-24">
          {projectsData.map((project, index) => (
            // Fig. 1 is the exploded drawing, so projects start at 2.
            <ProjectCard
              key={project.slug}
              {...project}
              figure={index + 2}
              action={project.slug === 'sarrafli' ? <SarrafliSheet /> : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

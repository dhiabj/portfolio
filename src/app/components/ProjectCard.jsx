import React from 'react';
import Image from 'next/image';
import { ArrowUpRightIcon } from '@heroicons/react/24/solid';

const bare = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

const Reference = ({ url }) => (
  <a href={url} target="_blank" rel="noopener" className="hit hit-row inline-flex items-start gap-1 font-bold [overflow-wrap:anywhere] text-cobalt underline">
    {/* Long addresses wrap after a dot, slash or hyphen, never inside a word. */}
    <span>
      {bare(url)
        .split(/(?<=[./-])/)
        .map((piece, i) => (
          <React.Fragment key={i}>
            {piece}
            <wbr />
          </React.Fragment>
        ))}
    </span>
    <ArrowUpRightIcon className="mt-1 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
  </a>
);

const Row = ({ label, children }) => (
  <div className="grid grid-cols-[min(6.5rem,32vw)_minmax(0,1fr)] gap-4 border-b border-rule py-2.5 [overflow-wrap:anywhere]">
    <dt className="font-bold">{label}</dt>
    <dd>{children}</dd>
  </div>
);

const Balloon = ({ n, className = '', style }) => (
  <span
    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-signal text-xs font-extrabold text-ink sm:h-7 sm:w-7 ${className}`}
    style={style}>
    {n}
  </span>
);

// Every project is drawn the same way and at the same scale, so they compare.
const ProjectCard = ({ figure, slug, image, title, kind, description, callouts, gitUrl, skills, previewUrl, host, action }) => {
  return (
    <article
      id={slug}
      className="grid scroll-mt-24 items-start gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
      <div className="figure">
        <a
          href={previewUrl}
          target="_blank"
          rel="noopener"
          tabIndex={-1}
          aria-hidden="true"
          className="block border-2 border-ink bg-shade p-3 transition-colors hover:border-cobalt active:bg-rule sm:p-5">
          <span className="relative block aspect-[16/10] border border-ink bg-paper">
            <Image
              src={image}
              alt=""
              fill
              sizes="(max-width: 64rem) 100vw, 740px"
              className="object-cover object-top"
            />
            {callouts.map(([x, y, label], i) => (
              <Balloon
                key={label}
                n={i + 1}
                className="pin absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${x}%`, top: `${y}%`, '--i': i }}
              />
            ))}
          </span>
        </a>
        <ol className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {callouts.map(([, , label], i) => (
            <li key={label} className="flex items-center gap-2">
              <Balloon n={i + 1} />
              {label}
            </li>
          ))}
        </ol>
      </div>

      <div>
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b-2 border-ink pb-3">
          <span className="whitespace-nowrap text-sm font-extrabold">Fig. {figure}</span>
          <h3 className="subhead">{title}</h3>
        </div>
        <p className="mt-4 max-w-[62ch] leading-relaxed">{description}</p>

        <dl className="mt-5 border-t border-rule text-sm">
          <Row label="Type">{kind}</Row>
          <Row label="Built with">{skills.join(', ')}</Row>
          {host && <Row label="Hosted on">{host}</Row>}
          <Row label="Live at">
            <Reference url={previewUrl} />
          </Row>
          {gitUrl && (
            <Row label="Code at">
              <Reference url={gitUrl} />
            </Row>
          )}
        </dl>
        {action && <div className="mt-6">{action}</div>}
      </div>
    </article>
  );
};

export default ProjectCard;

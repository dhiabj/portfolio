import React from 'react';
import { SOCIAL_LINKS } from '@/lib/siteConfig';

// Back cover.
const Footer = () => {
  return (
    <footer className="on-cobalt bg-ink text-paper">
      <div className="wrap py-14">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8 border-b border-paper pb-10">
          <p className="head">Dhia Bejaoui</p>
          <ul className="flex flex-wrap gap-8 text-base font-bold">
            {[
              ['GitHub', SOCIAL_LINKS.github],
              ['LinkedIn', SOCIAL_LINKS.linkedin],
              ['CV', '/resume.pdf'],
            ].map(([name, url]) => (
              <li key={name}>
                <a href={url} target="_blank" rel="noopener" className="hit underline">
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-10 gap-y-3 text-sm">
          <p>
            Fullstack and systems engineer, Bizerte, Tunisia{' '}
            <span lang="ar" dir="rtl" className="font-arabic">
              بنزرت
            </span>
          </p>
          <p>Speaks English, French and Arabic.</p>
          <p>Built and deployed by Dhia, © {new Date().getFullYear()}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

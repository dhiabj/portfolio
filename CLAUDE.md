# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev     # start dev server (Next.js, App Router)
npm run build   # production build
npm run start   # serve production build
npm run lint    # next lint (extends next/core-web-vitals)
```

There is no test suite configured in this repo.

## Commit conventions

- Do NOT add Claude as a co-author on commits. Never append a `Co-Authored-By: Claude ...` trailer (or any similar AI attribution) to commit messages, even if a default instruction says otherwise. This project preference overrides that default.

## Writing style

- No em dashes ("—") anywhere in the project: not in UI copy, code comments, commit messages, or docs. Use a comma, colon, semicolon, or period instead, whichever fits the sentence.

## Architecture

Single-page personal portfolio built with Next.js 13 (App Router) + Tailwind CSS. Deployed at https://dhiabejaoui.com/ (the old https://dhia-portfolio.vercel.app/ domain redirects to it).

- `src/app/page.js` composes the whole site as one page: `Navbar`, then `HeroSection` (the cover), `ProjectsSection`, `ServicesSection`, `AboutSection`, `EmailSection`, then `Footer`. There is no routing beyond this single page.
- `src/app/layout.js` sets global metadata (title template/description/keywords for SEO) and loads two Google fonts as CSS variables (`Archivo` with its width axis as `--font-sans`, `Noto_Kufi_Arabic` as `--font-arabic`).
- `src/app/components/` holds all UI components. `HeroSection` is the cobalt cover with a closed `ExplodedDrawing` (Sarrafli in six layers). `SarrafliSheet` is the button on the Sarrafli figure and the full-page `<dialog>` it opens; inside it `HowItWorks` keeps the drawing sticky while the explanation scrolls and runs the "Break one source" walkthrough. `SectionTitle` is the numbered chapter heading.
- Content is hardcoded as JS data literals inside components rather than pulled from a CMS or JSON files. To add/edit a project, service, skill, or credential, edit these arrays directly:
  - `ProjectsSection.jsx`: `projectsData` array (`slug`, `title`, `kind`, `description`, `image`, `previewUrl`, optional `gitUrl`, `skills`). Order sets the figure numbers (Fig. 2 onward; Fig. 1 is the drawing).
  - `ServicesSection.jsx`: `SERVICES`; each service links to the project (by `slug`) that proves it, and names its figure number by hand.
  - `AboutSection.jsx`: `SKILL_GROUPS`, `CERTIFICATIONS`, and `EDUCATION`.
  - `HowItWorks.jsx` / `ExplodedDrawing.jsx`: `STEPS`, `FAULTS`, `TROUBLES`, and `PARTS`.
  - `Navbar.jsx`: `SECTIONS` (header links and the index tabs on the right edge; the tab numbers must match each `SectionTitle`).

### Design system

The visual identity is a printed consumer owner's manual; the site is light only (`color-scheme: light`). `DESIGN.md` is the full record.

- Palette lives in `tailwind.config.js` under `theme.extend.colors`: `paper`, `shade`, `ink`, `muted`, `rule`, `cobalt`, and `signal`. `signal` yellow is for callouts and cautions only.
- `src/app/globals.css` defines the recurring devices: `.head`, `.subhead`, `.numeral` (width-axis type), `.btn` variants, `.hit` (finger-sized target for a text link), `.under-figure` (scroll margin below the pinned drawing), `.sheet` (the full-page dialog), `.on-cobalt` focus and selection colours, the drawing's `.layer` motion, and a `prefers-reduced-motion` reset.
- Breakpoints are in rem (`theme.screens`), so large text gets the narrow layout. Keep any new media query in rem too.
- The cover and `HowItWorks` each render two cuts of `ExplodedDrawing` (compact and wide) and CSS shows one. `useCurrentBlock` listens in the capture phase so it also follows scrolling inside the sheet. The top plate loads `/_next/image?url=%2Fimages%2Fprojects%2F3.png&w=750&q=75`; update it if that screenshot is renamed.
- Motion is CSS only (the drawing's layers move straight up and down as the reader advances, once on the cover at load, and the scroll entrances in `globals.css`, driven by `animation-timeline: view()` through the `.chapter`, `.figure`, `.pin`, `.reveal` and `.reveal-row` classes), except the sheet's tapped Close, which uses `element.animate` in `SarrafliSheet.jsx` and checks reduced motion itself, because the global CSS reset does not cover it.

### Contact form

`EmailSection.jsx` submits to the `src/app/api/send/route.js` Route Handler, which sends mail via the `resend` package. Both the client form and the API route validate against the shared Zod schema in `src/lib/contactSchema.js` (email, subject 3-120 chars, message 10-2000 chars). A hidden `hp_field` honeypot, read outside the schema, makes the route answer `ok` without sending. There is no rate limit. The client uses `react-hook-form` + `@hookform/resolvers/zod` (`mode: 'onBlur'`); success/error is tracked in local state and rendered inline, there is no toast provider. Required env vars (see `.env.example`): `RESEND_API_KEY`, `TO_EMAIL` (destination inbox, must be the Resend account owner's address unless a custom sending domain is added), and `NEXT_PUBLIC_CONTACT_FALLBACK_EMAIL` (shown in the form's error state as a mailto fallback).

### Notes / gotchas

- Path alias `@/*` maps to `src/*` (configured in `jsconfig.json`).
- Tailwind `content` only scans `src/app/**`.

---
name: Dhia Bejaoui Portfolio
description: A 1970s consumer owner's manual that documents a fullstack and systems engineer like a dependable product.
colors:
  paper: "#FFFFFF"
  shade: "#EDF0F4"
  ink: "#101216"
  muted: "#4A5263"
  rule: "#C3CAD6"
  cobalt: "#1B3FD6"
  signal: "#FFD500"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(min(3.75rem, 18.75vw), min(7.6vw, 13vh), 6rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 116"
  numeral:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(min(6.5rem, 32.5vw), 15vw, 13rem)"
    fontWeight: 900
    lineHeight: 0.74
    fontVariation: "'wdth' 64"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(min(2.25rem, 11.25vw), 4.6vw, 4rem)"
    fontWeight: 750
    lineHeight: 1.02
    letterSpacing: "-0.022em"
    fontVariation: "'wdth' 112"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(min(1.6rem, 9.5vw), 2.4vw, 2.125rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 110"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.43
rounded:
  none: "0px"
  sm: "3px"
  tab: "8px"
  full: "9999px"
spacing:
  gutter: "20px"
  gutter-sm: "32px"
  gutter-lg: "56px"
  row: "14px"
  block: "48px"
  section: "80px"
  section-lg: "112px"
components:
  button-paper:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.cobalt}"
    rounded: "{rounded.sm}"
    padding: "0 24px"
    height: "52px"
  button-paper-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-outline:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "0 24px"
    height: "52px"
  button-outline-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.cobalt}"
  button-cobalt:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "0 24px"
    height: "52px"
  button-cobalt-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "12px 14px"
  input-invalid:
    backgroundColor: "{colors.shade}"
  balloon:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    size: "28px"
  index-tab:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tab}"
    width: "52px"
  index-tab-current:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
---

# Design System: Dhia Bejaoui Portfolio

## Overview

**Creative North Star: "The Owner's Manual"**

The site documents a person the way a good 1970s consumer manual documents an appliance: in plain language, with a cover, numbered chapters, labelled figures, ruled tables and a reply card at the back. The tone is dependable and explanatory. It refuses the dark terminal portfolio.

Pages are white with black ink. Cobalt is the cover stock and fills whole bands edge to edge. Yellow points at things. Everything is printed flat: structure comes from rules, boxes and large numerals, and the one piece of depth is a flat-shaded exploded drawing. One variable family does all the work by changing width, from a condensed cut for numbers to a wide cut for headings.

**Key Characteristics:**
- Light only. White paper, ink type, full-bleed cobalt and ink bands.
- Numbered chapters, numbered figures, numbered balloons.
- Ink rules and ruled tables as the organising device.
- Flat: no shadows, no gradients, near-square corners.
- Plain sentences in sentence case.

## Colors

A printed palette: paper, ink and one cobalt spot colour, with a yellow marker held back for pointing.

### Primary
- **Cover Cobalt** (cobalt): The cover, the Sarrafli sheet, the contact chapter, primary buttons on paper, text links on paper, the filled part of each pictogram, focus rings, selection, caret and scrollbar.

### Secondary
- **Callout Yellow** (signal): Numbered balloons, caution triangles, the drawing layer under discussion, the failed source, the active troubleshooting row, and the marked Claude Code sentence in About. Always carries ink on top.

### Neutral
- **Page White** (paper): Page ground, reply card, tables set on cobalt, and all type on cobalt or ink.
- **Press Black** (ink): Body type, 2px structural rules, the back cover, the current index tab, and the hover fill of solid buttons.
- **Table Tint** (shade): Table head, alternate specification rows, the mount around screenshots, invalid fields.
- **Pencil Grey** (muted): Placeholders and the running title in the header.
- **Hairline Blue-Grey** (rule): 1px dividers between table and list rows.

### Named Rules
**The Pointing Yellow Rule.** Yellow marks the thing being referred to or warned about. It is never a decorative fill, a section ground or a button.

**The Spot Colour Rule.** Cobalt is a flat spot ink: a whole band or a single functional mark. Its only tints are the pale plate sides inside the exploded drawing. On a cobalt band, type, rules and focus rings switch to white.

## Typography

**Display Font:** Archivo variable, width axis (with system-ui, sans-serif)
**Body Font:** Archivo (same family)
**Arabic script:** Noto Kufi Arabic, only for Arabic text, marked `lang="ar"` and `dir="rtl"`.

**Character:** A single grotesque that changes width to change job. Wide and heavy reads like a product nameplate; condensed and black reads like a chapter number.

### Hierarchy
- **Display** (800, wdth 116): The name on the cover.
- **Numeral** (900, wdth 64): Chapter numbers set at poster size beside the chapter title. The same cut, small, numbers the index tabs and contents menu.
- **Headline** (750, wdth 112): Chapter titles, the back-cover name, the sent confirmation. Chapter titles hold to about 20ch.
- **Title** (700, wdth 110): Steps, figure names, service names, table headings, the cover promise.
- **Body** (400, 1.125rem, 1.625): Explanations, held to 40 to 62ch. Dense records (project descriptions, tables) drop to 1rem or 0.875rem.
- **Label** (700, 0.875rem): Field labels, key terms, figure numbers (800). Sentence case, normal tracking.

### Named Rules
**The Wide Words, Narrow Numbers Rule.** Headings use the wide cut; chapter numbers use the condensed cut. Running text stays at normal width.

Headings balance their lines, tables use tabular figures, and underlines sit at 0.22em offset and 1.5px thick.

## Layout

A centred page of 1320px maximum with gutters of 20px, 32px from 640px and 56px from 1024px (wider than the index tabs). Chapters are padded 80px top and bottom, 112px from 1024px. Each chapter opens the same way: a large numeral and title, bottom-aligned, closed by a 2px rule; the title drops under the numeral only when it cannot fit beside it.

Breakpoints are set in rem (the pixel widths here assume 16px text), so a reader with large text gets the narrow layout, as with zoom. Gutters and the smallest display sizes are also capped by viewport width.

Content is laid out like a document: project figures one per row, from 1024px with the figure at seven twelfths and its details beside it (48px column gap, 96px between rows), full-width ruled rows, and two-column definition tables with a fixed term column. Chapter grounds alternate to mark parts of the manual: cobalt for the cover, white for the reference chapters, cobalt for contact, ink for the back cover.

A 64px sticky header carries a 2px ink underline. From 1024px, index tabs sit fixed on the right page edge, and the cover splits into two near-equal columns, text and closed drawing. The Sarrafli sheet uses the same columns with the figure pinned while the text scrolls past it. Below 1024px, the tabs become a Contents menu, the cover drawing carries a two-column key, the sheet's drawing (without its caption) pins under the header at 30svh, and its printed labels move into a two-column key. On narrow screens 500px tall or less (31.25rem), such as a phone on its side or one with very large text, the drawing does not pin and is drawn at 75svh.

## Elevation & Depth

Flat. There are no box shadows. Layering is shown by 2px ink borders, 1px hairlines, a shade mount around screenshots, and solid ground changes. Overlap occurs only where something is pinned (header, tabs, figure), and each pinned surface has an opaque fill.

The exploded drawing is the exception that proves it: its depth is drawn, as isometric plates with two flat side tints and ink outlines, never lit or blurred.

### Named Rules
**The Printed Page Rule.** If an effect could not be printed in flat inks, it does not belong.

## Shapes

Near-square. Buttons, fields, the reply card and table boxes take a 3px corner. Screenshot mounts are fully square. Index tabs round only their outer (left) corners at 8px and drop the right border so they read as cut into the page edge. Circles are reserved for balloons and the sent-confirmation mark.

Line weight carries hierarchy: 2px for structure and controls, 1px for rows. Dashed lines mean paper behaviour or assembly: the reply card's tear-off perforation and the drawing's alignment guides.

## Components

### Buttons
Solid, rectangular, bold, quiet in motion.
- **Shape:** 3px corners, 2px border, minimum height 52px, 24px side padding, 1rem bold.
- **Paper:** The main action on cobalt. Hovers to ink fill with white text.
- **Outline:** The second action on cobalt, white border. Hovers to white fill with cobalt text.
- **Cobalt:** The action on white. Hovers to ink.
- **Press:** Scales to 98% over 0.16s; a busy button does not move. Hover styles apply only where the device can hover.
- **Disabled / busy:** 60% opacity with a progress cursor; the label says what is happening.
- **Focus:** 3px outline at 3px offset, cobalt on paper, white on cobalt or ink.

### Balloons
The manual's reference mark: a yellow disc with a 2px ink ring and an extra-bold ink number, 24 to 32px. A balloon on a figure always has a matching entry in a key or list.

### Figures
A screenshot at 16:10, cropped from the top, inside a 1px ink frame, on a shade mount with a 2px ink border. Balloons sit on the image, the key sits beneath, then a "Fig. N" number on the same baseline as the title over a 2px rule, a short description, and a ruled term and value list. Figures are numbered in one sequence across the page and are cited by number elsewhere.

### Tables and Specification Lists
A 2px ink rule on top, 1px hairlines between rows, bold term in the first column, about 14px row padding. Long inventories stripe alternate rows in shade and join items with commas. A boxed table (2px ink border, shade head) is used for troubleshooting; its active row fills yellow.

### Inputs / Fields
- **Style:** White fill, 2px ink border, 3px corners, bold label above, grey placeholder. All fields are required and the card says so once.
- **Focus:** Border turns cobalt, plus the global focus outline.
- **Error:** Shade fill, with a message under the field led by a yellow caution triangle.

### Navigation
A white header with the name in the wide cut, a hairline-divided running title (from 1280px), and from 1024px the four section links as plain text with a 3px cobalt underline on the current one, then the cobalt CV button. Index tabs carry a condensed number and a vertical title; the current tab is inked and pulled fully out, others sit 8px tucked and slide out on hover. On small screens, a bordered Contents button drops a ruled list with cobalt numbers over the page, without moving it; the list scrolls if the screen is too short, and Escape closes it.

Because the index tabs cross white, cobalt and ink grounds, their focus ring is drawn inside the tab: cobalt on a paper tab, white on the current one, and a focused tab pulls out. A "Skip to content" button appears on first focus.

### Full-page Sheet
A side chapter opened from a figure ("See how Sarrafli works"). A native modal dialog filling the screen on cobalt, with a sticky 64px white bar holding Sarrafli's own logo (the one place its brand colour appears outside a screenshot), its name and a bordered Close button. It slides up over 0.45s, then the drawing comes apart. A tapped Close slides it back down over 0.2s (with reduced motion it only fades, in and out); Escape and keyboard Close are instant. Both return to the button; the page behind does not scroll.

### Reply Card
The contact form as a tear-off card: white on the cobalt band, a scissors drawing and title above a 2px dashed line, fields below.

### Pictograms
Drawn on a 56 unit grid with a 2.5 unit ink stroke, round joins, and exactly one part filled cobalt. Small utility arrows, menu, close and check marks are solid Heroicons.

### Exploded Drawing
Six isometric plates that move only vertically, joined by dashed guides, each with a leader line, balloon and two-line label. Labels are 22 and 18 drawing units, raised to 24 and 20 on desktop screens 640px tall or less. The plate under discussion fills yellow, with darker yellow sides. Plate sides at rest use two pale cobalt tints local to the drawing. Separation eases over 0.8s with `cubic-bezier(0.16, 1, 0.3, 1)`. On load, the cover's plates lift from half closed to closed over the same 0.8s and the callouts and guides fade in behind them; the promise, description, buttons and availability link rise 10px into place, 0 to 130ms apart, while the name stays still. Motion explains a mechanism (coming apart, retrying, an alert arriving); reduced-motion preference collapses it.

### Scrolling
Chapters print in as they come up from the bottom of the screen: the numeral and title rise 3rem, the chapter rule draws from the left, project figures and the reply card rise, a figure's balloons land in number order, and service rows rise one after another. It follows the scroll position (CSS view timelines, shares of the screen height, so each finishes by about halfway up) and reverses on the way back up. The cover, the sheet, running text and tables in About stay still. A browser without view timelines, print, and reduced-motion preference all get the finished page.

## Do's and Don'ts

### Do:
- **Do** open each chapter with its numeral, title and 2px rule, and keep the number matched to its index tab.
- **Do** present facts as ruled tables or term and value lists.
- **Do** number figures in one sequence and cite them by number.
- **Do** keep yellow to balloons, cautions and the item being referred to.
- **Do** switch type, rules and focus rings to white on cobalt, and restore cobalt focus on white cards inside it.
- **Do** write in plain sentences, and say when a drawing is an illustration and not a live feed.

### Don't:
- **Don't** add a dark mode or terminal styling.
- **Don't** add box shadows, gradients, glows or blur.
- **Don't** use yellow as a button, band or ornament.
- **Don't** introduce a second Latin typeface or a monospace face.
- **Don't** set small tracked uppercase kickers above headings.
- **Don't** round cards or buttons beyond 3px.

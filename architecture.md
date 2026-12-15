# Architecture and design

## Design movement

Quiet devotional editorial: a premium temple information page using maroon depth, warm cream surfaces, restrained gold accents, and generous reading rhythm.

## Principles

- Marathi-first clarity with bilingual support where helpful.
- Trust before decoration: official-contact cues, transparent donation guidance, and cautious labels for pending information.
- Mobile-first touch targets, contained modals, and accessible focus states.
- Reuse existing temple imagery and page structure rather than introducing unrelated visual systems.

## Implementation

The page is a React 19 single-page experience served by Vite. `Home.tsx` owns the current page content and lightweight interaction state; `index.css` owns design tokens, responsive behavior, motion, and mobile safe-area handling. Public route metadata is served from `client/public/manus-routes.json`.

## Typography and interaction

Noto Sans Devanagari is used for body/UI text and Noto Serif Devanagari for devotional headings. Motion is calm and GPU-friendly, with reduced-motion fallbacks. Modals lock background scrolling and close through backdrop or Escape where appropriate.

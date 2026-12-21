# 14 — Design Quality Rules (no AI slop)

Read before writing any UI. These rules override mockups and skill suggestions.

## Never
**Type and copy**
- Small uppercase or tracked "eyebrow" labels above headings.
- One word of a headline in another colour, italic or gradient.
- Slogans and filler ("Experience", "Elevate", "Discover", "Where faith meets..."), repeated paragraphs.
- Em-dash flourishes, "A · B · C" strings, arrows stuck on button text, emoji.
- Invented verses, quotes, statistics, testimonials, names or dates.

**Colour and surface**
- Gradients (backgrounds, text, buttons), glows, aurora or blob backgrounds, glassmorphism.
- Purple/indigo defaults; cream background with terracotta.
- Same radius and soft shadow on everything; coloured left-border cards.

**Layout**
- Centred hero with badge pill and two buttons as a reflex.
- Three identical icon cards; icons in tinted circles; bento grids.
- Every section centred, same height, same structure.
- 01/02/03 markers unless the content is a real sequence.

**Motion**
- Fade-up on scroll, hover lift or scale on cards, parallax, cursor effects, animated text, auto carousels.

## Always
- Real church photos; a labelled placeholder until then. No stock or AI-generated people.
- Real content from `02`; missing text is `[CONTENT NEEDED]`.
- Tokens from `design/DESIGN.md`; no one-off colours.
- Left-aligned text, visible focus, 44px touch targets, WCAG AA.
- Hierarchy from size, spacing and order, not decoration.

## React Bits (https://reactbits.dev)
Use shadcn/ui for everything by default. React Bits is MIT + Commons Clause: fine to use in the site, not to resell as components.

| Component | Where | Condition |
|-----------|-------|-----------|
| Masonry | Gallery album | Check bundle size, keyboard use and reduced motion; plain CSS grid if it fails |
| Stepper | `/join` | Only if restyled to tokens with effects toned down and accessible; else shadcn Progress |
| Counter | About page figures | Only once the church supplies real numbers |

Not allowed: backgrounds, text animations, cursor effects, glass, gooey, tilt, spotlight, bento and 3D components.

## Agent skills
| Skill | Use | Install |
|-------|-----|---------|
| frontend-design (Anthropic) | Planning and building pages | `npx skills add anthropics/skills --skill frontend-design` |
| shadcn | Correct component use | `npx skills add shadcn/ui` |
| web-design-guidelines (Vercel) | Review before merge | `npx skills add vercel-labs/agent-skills --skill web-design-guidelines` |
| Impeccable (optional) | Critique and polish | `npx impeccable install` |

## Check before finishing each page
1. Screenshot at 360px and 1280px.
2. Could this page belong to any business if the logo changed? If so, redo it with church content.
3. Search the page against every "Never" item.
4. Remove one decoration that serves no purpose.

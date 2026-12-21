# 16 — Mockups, Real Content and Images

## Mockups (`design/mockups/`, approved)
Follow their layout, spacing and hierarchy. Rebuild with shadcn/ui; do not copy their HTML, Tailwind CDN script or Material Symbols (use Lucide). Where they conflict with `04`, `03` §5 or `14`, the docs win.

Fix while building:
1. **Placeholders** ("Photo needed", "Content needed", dummy codes) are never shipped. Use real content.
2. **Sunday times:** label all services alike (1st, 2nd, 3rd, Lugbara) with Sunday School as a secondary line.
3. **Giving:** use the real dial codes, merchant codes and bank accounts in `02` §6, stored as content, not typed into components. Treasurer verifies before launch.
4. **Ministries:** all 28 from `02` §7 with their taglines.
5. **Register:** build all 4 steps (`04` MEM-1); the success message appears only after submitting.
6. **Mobile menu:** not mocked. Use a shadcn Sheet with the menu in `03` §5.0; Register and Give must be easy to reach.

## Content
Take text from `02`, then from the live site pages. Never invent names, dates, verses, announcements or history. If the church has nothing for a section, hide it or show a plain empty state, and list the gap in `content/MISSING.md`.

## Images (downloaded by the agent)
Download these into `apps/web/public/images/` using these names; crawl the live pages for any others. If the owner has already added a file, keep it. Use `next/image` with honest alt text. If a file is missing, list it in `content/MISSING.md`; do not use stock or generated images.

| Save as | Source |
|---------|--------|
| `brand/logo-light-bg.png` | https://stjohnschurchentebbe.com/assets/images/logo/logoforlightbg.png |
| `brand/logo-dark-bg.png` | https://stjohnschurchentebbe.com/assets/images/logo/logofordarkbg.png |
| `home/church-building.jpeg` | https://stjohnschurchentebbe.com/stadmin/uploads/20260708-142803-4eb4a68a.jpeg |
| `home/worship-service.jpeg` | https://stjohnschurchentebbe.com/stadmin/uploads/20260708-111141-ab92693a.jpeg |
| `team/vicar.jpeg` | https://stjohnschurchentebbe.com/stadmin/uploads/20260708-112725-2ef66f2f.jpeg |
| `team/ian-mutambi.jpeg` | https://stjohnschurchentebbe.com/stadmin/uploads/20260708-112807-26d4c966.jpeg |
| `team/olive-muhanguzi.jpeg` | https://stjohnschurchentebbe.com/stadmin/uploads/20260709-142406-75174da7.jpeg |
| `sermons/2026-07-05.jpeg` | https://stjohnschurchentebbe.com/stadmin/uploads/20260708-135833-56b86222.jpeg |
| `sermons/2026-06-28.jpeg` | https://stjohnschurchentebbe.com/stadmin/uploads/20260708-135802-70557358.jpeg |
| `sermons/2026-06-21.jpeg` | https://stjohnschurchentebbe.com/stadmin/uploads/20260708-135529-f22cdec6.jpeg |
| `ministries/choir.jpeg` | https://stjohnschurchentebbe.com/stadmin/uploads/20260709-143730-76c207e9.jpeg |
| `gallery/<album>/` | From the Gallery page |

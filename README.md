# Bakayaro — IOE Library

Study library for IOE students: generated solutions by subject, plus books,
notes, old questions, codes and videos for BCT, BEI and BCE.

Live: https://nepstylecodes.github.io/site/

## Architecture

Static site, no build step. GitHub Pages serves the repository root.

| File | Purpose |
|---|---|
| `index.html` | Lean page shell: hero, solutions, library |
| `app.js` | Navigation logic (see below) |
| `style.css` | All styling, responsive |
| `effects.js` | Subtle entrance/hover animation |
| `viewer.html` | PDF / HTML reader (Drive preview, PDF.js fallback) |
| `player.html` | Video player with subject playlist |
| `youtube.html` | YouTube course player |
| `data/solutions.json` | Curated solution files, subject-wise |
| `data/*.js` | Library index per program, lazy-loaded |

### Navigation model

No long scrolling lists. The library is a folder drill-down:

```
Program (BCT / BEI / BCE / Sagarmatha / Codes / Videos)
  -> Semester -> Subject -> Files (30 per page, Prev/Next)
```

- Solutions are subject cards, collapsed until opened.
- Search shows matching results only, 30 per page.
- Duplicate copies of the same title are grouped into one row.
- Breadcrumb trail always shows where you are; tap to go back a level.
- Files open in Google Drive preview; private files need the college
  account signed in. No personal files are listed on this site.

## Credits & licenses

Patterns follow established open-source practice; no site was copied.

- Animation: [GSAP](https://gsap.com) via jsDelivr CDN (GSAP standard
  license), reduced-motion respected.
- Fonts: Rubik Glitch, Pirata One, Source Sans 3, JetBrains Mono —
  Google Fonts, SIL Open Font License.
- PDF fallback rendering: [PDF.js](https://mozilla.github.io/pdf.js/)
  (Apache-2.0) in `viewer.html`.
- UI patterns: native `<details>` disclosure cards, breadcrumb and
  pagination navigation with ARIA labels, CSS grid card layout.
- White library sections: warm-white paper panels, hairline borders and
  quiet cards inspired by note/library/collection interfaces (Notion
  database cards, Are.na white grid with captions, Readwise Reader clean
  library rows) — patterns only, no assets or code copied. Dark anime
  hero/navigation balances the white content sections for readability.

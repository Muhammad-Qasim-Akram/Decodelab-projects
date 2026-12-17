# Daywell — DecodeLabs Industrial Training Kit

A responsive daily-planner frontend built with **HTML5, CSS3 and vanilla JavaScript**. It is designed mobile-first and uses no UI framework.

## Run locally

1. Extract the project folder.
2. Open `index.html` in a browser.

For a local development server, run one of these from the project directory:

```bash
# Python
python -m http.server 5500

# Node (if you have a static server installed)
npx serve .
```

Then visit `http://localhost:5500`.

## Features

- Responsive sidebar navigation on desktop and compact mobile header.
- Daily task list: add, complete, delete and clear completed tasks.
- Live progress percentage and task counts.
- Quick notes saved in browser `localStorage`.
- Light/dark theme toggle, with preference saved locally.
- Toast feedback and screen-reader announcements.
- Semantic landmarks, skip link, visible keyboard focus and reduced-motion support.

## Project structure

```text
decodelabs-project-01/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Design system

| Token | Value | Use |
|---|---|---|
| Mocha Mousse | `#A5956E` | Accent, progress, details |
| Ethereal Blue | `#A0D4E0` | Secondary accent |
| Moonlit Grey | `#F2F0EA` | Page background |
| Typography | Montserrat + Inter | Headings + interface |

Only two font families and three font weights are used. Google Fonts are an enhancement; fallback fonts are provided.

## Responsive approach

- **Base / mobile:** one-column content, compact task rows, no persistent sidebar.
- **560px+:** two-column overview, task labels and tags become visible.
- **768px+:** increased spacing and larger touch-friendly task rows.
- **1024px+:** fixed-width desktop sidebar and centered content column.

CSS uses Grid for macro layout, Flexbox for component alignment, `clamp()` for fluid heading size, and `min-width` media queries.

## Accessibility notes

- Semantic `header`, `nav`, `main`, `section`, `article`, `form` and `footer` elements.
- Skip-to-content link and clear page heading hierarchy.
- Explicit accessible names for icon-only buttons and task controls.
- Keyboard-visible focus indicators.
- Live announcements for task actions and progress semantics.
- Reduced-motion preference respected.
- Color is not the only indicator of task completion.

## Performance and audit checklist

- No framework, icon package, or runtime dependency.
- JavaScript is deferred and the page has no large hero image.
- Layout dimensions are CSS-defined to avoid image-driven layout shifts.
- Verify with Lighthouse at mobile and desktop sizes.
- Test keyboard-only navigation, browser zoom at 200%, and a screen reader.
- Check text and control contrast with a WCAG contrast checker.

**Important:** this is a training frontend, not a production task-management service. Tasks are held in page memory; notes and theme preference are stored locally in the current browser. No backend or account sync is included.

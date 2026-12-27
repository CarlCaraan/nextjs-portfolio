# Carl Caraan Portfolio

Personal portfolio of Carl Caraan, live at https://carlcaraan.vercel.app/. It is a single page with a sunset theme inspired by GTA 6, in light and dark.

## Stack

- Next.js 16 (Pages Router) and React 19
- Tailwind CSS 3
- next-themes for the light, dark, and system themes
- Heroicons
- Hosted on Vercel

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
npm start       # serves the production build
```

Vercel deploys every push to `master`.

## Where things are

| To change | Edit |
| --- | --- |
| Project cards | `projects` in `components/ProjectsSection.jsx`. Leave out `demo` or `code` when there is no public link, and that button is hidden |
| Homepage carousel | `projects` in `components/ProjectCarousel.jsx` |
| Work, school, and certificates | `timeline` and `certificates` in `components/ExperienceSection.jsx`. Keep the dates the same as the CV |
| Skills | `skillGroups`, `aiCapabilities`, `aiTools`, and `rustReasons` in `components/about/SkillsSection.jsx` |
| CV | the PDF in `public/downloads`. Its file name is used in `Navbar.jsx` and `SkillsSection.jsx` |
| Page title, description, and link preview | `components/Meta.jsx` and `public/images/og.jpg` |
| Colors and shared button styles | `tailwind.config.js` and `styles/globals.css` |
| Security headers and redirects | `next.config.js` |

Use `violet` for backgrounds and `accent` for text and icons. `accent` changes with the theme so it stays readable.

## Fonts

The site loads the trimmed WOFF2 files in `fonts/web`. The full originals stay in `fonts`.

`Blurry.woff2` only holds the letters of "Full Stack Developer", "Show the code", "Page not found", and "404". The other files hold Latin letters and common symbols. To use other characters, make the file again from the original, for example with the `subset-font` npm package.

## GitHub section

`/api/github` reads the public contributions page and activity feed of the GitHub profile, so it needs no token. Vercel keeps each answer for 5 minutes. The endpoint takes no parameters, because each different URL would skip that cache.

If GitHub changes its page, the parser in `lib/github.js` is the part to fix. The rest of the page keeps working.

## Motion

Sections fade in with CSS only (`.reveal` in `styles/globals.css`). Visitors who prefer reduced motion, and browsers without scroll-driven animations, see the content right away. The carousel has a pause button.

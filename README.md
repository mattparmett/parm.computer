# parm.computer

The Parm Labs website. Built with [Astro](https://astro.build); output is plain static files.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # writes dist/
npm run preview   # serves dist/
```

## Layout

- `src/pages/index.astro`: landing page (hero + View Projects) with the Ratthew portrait (`public/images/ratthew.jpg`, a 900px copy of `assets/ratthew-original.png`).
- `src/pages/projects/index.astro`: project list, grouped by each project's first platform.
- `src/pages/projects/[slug].astro`: one page per project.
- `src/content/projects/*.md`: one file per project. The filename is the URL slug. Frontmatter:
  `title`, `tagline`, `platforms` (Home Server, iPhone, Mac, Apple TV), `status` (In service, In trials, On the bench, Archived) and `order`.
- `public/favicon.svg`: placeholder cheese wedge; replace with the real icon.
- `src/styles/global.css`: colors and type are CSS variables at the top.

## Adding a project

Drop a new Markdown file in `src/content/projects/` with the frontmatter above. It appears on the projects page automatically.

## Deploying

`npm run build` and upload `dist/` to any static host (e.g. Porkbun static hosting, or serve it from the home server's Caddy and point the domain's DNS there).

# Hebron Investments Ltd website

Static site built with [Astro](https://astro.build). Source content comes from the March 2024 company profile and project photos.

## Commands

```sh
npm install        # once
npm run dev        # local dev server at http://localhost:4321
npm run build      # production build into dist/
npm run preview    # serve the built site
```

Upload the contents of `dist/` to any static host (Netlify, Cloudflare Pages, Vercel, or cPanel `public_html`).

## Where things live

| What | File |
|---|---|
| Phone, address, registrations, turnover, client list | `src/data/site.ts` |
| Services and sectors | `src/data/services.ts` |
| Projects (and case studies) | `src/data/projects.ts` |
| Photos | `src/assets/photos/*.jpg` (Astro resizes them at build time) |
| Colours, type, shared styles | `src/styles/global.css` |
| Pages | `src/pages/` |

### Adding a project

1. Put a photo in `src/assets/photos/`, e.g. `my-project.jpg` (max ~2400px wide).
2. Add an entry to `projects` in `src/data/projects.ts` with `photo: 'my-project'`.
3. To give it its own page, add a `caseStudy` block (see Rukungiri High Court for the shape).

## Open items

- The contact form opens WhatsApp with the enquiry pre-filled (no server needed).
- Bulindo Apartments client and details need confirming (`TODO` in `projects.ts`).

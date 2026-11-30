# Saket Pol: personal website

A single-page portfolio built with [Astro](https://astro.build). No client-side framework; the only JavaScript is the light/dark toggle.

## Editing content

All text lives in **`src/data/content.ts`**: profile, projects, research, publication, experience, education, skills and about. Edit that file and the page updates; you shouldn't need to touch the layout files.

- **Project screenshots** go in `public/projects/` and are referenced from `content.ts` as `/projects/<file>.png`.
- **Resume**: replace `public/saket-pol-resume.pdf` (keep the filename, and leave the phone number out).
- **Photo**: `src/assets/saket.jpeg`. Astro resizes and compresses it at build time.

## Running locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs static files to dist/
```

## Design

"Delft ink": cool paper white, blue-black ink and a deep Delft-blue accent, with a matching dark theme. Type is Newsreader (headings and longer prose) with IBM Plex Sans (body), both self-hosted via Fontsource. The arched portrait frame echoes the Gothic windows in the photo. Tokens live at the top of `src/styles/global.css`.

The research chart colours (ochre baseline, blue best model) were checked for colour-blind separation and contrast in both themes.

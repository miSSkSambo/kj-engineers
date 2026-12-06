# KJ Engineers website

A responsive six-route React + TypeScript + Vite website for KJ Engineers.

## Included
- Home, About, Services, Process, Projects and Contact routes (Wouter).
- Shared company, service, values, process, category and route data in `src/data.ts`.
- Original supplied KJ Engineers logo at `public/kj-engineers-logo.webp`; used unchanged in the header, footer and favicon.
- Responsive layouts, semantic landmarks, keyboard focus styles and reduced-motion support.
- Project portfolio categories clearly labelled as illustrative placeholders.
- Contact form validates required fields and opens a pre-filled WhatsApp draft. It does not send or store submissions.

## Run locally
Requires Node.js 18 or later.

```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Deploy to Netlify
Build command: `npm run build`  
Publish directory: `dist`

A `netlify.toml` file is included with SPA routing fallback.

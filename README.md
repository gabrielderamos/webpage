# webpage

My personal portfolio. Vite, TypeScript, Tailwind CSS v4 and Alpine.js, deployed as static assets on Cloudflare Workers.

```
index.html
lang/
  en.ts         English copy, the source of truth
  pt.ts         Portuguese, typed against en.ts
  index.ts      locale detection and switching
src/
  main.ts       Alpine component
  data.ts       projects, jobs, skills
  terminal.ts   commands
  types.ts
  storage.ts
  icons.ts
css/
  app.css         entry: Tailwind + the files below
  theme.css       design tokens, dark theme, animations
  base.css        global element styles
  components.css  custom utilities
  xray.css        easter egg
public/         copied as-is (favicon, humans.txt, pdf/)
```

## Develop

```bash
npm install
npm run dev
```

## Deploy

Connected to Cloudflare Workers through the dashboard: every push to `main` builds (`npm run build`) and goes live at https://webpage.gabrielderamos.workers.dev

The resume download expects `public/pdf/Gabriel-de-Ramos-Resume.pdf`.

## Secrets

There are a few. Start with the browser console.


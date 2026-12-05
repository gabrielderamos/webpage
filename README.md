# webpage

My personal portfolio. Vite, TypeScript, Tailwind CSS v4 and Alpine.js, deployed as static assets on Cloudflare Workers.

```
index.html
src/
  main.ts       Alpine component
  data.ts       projects, jobs, skills
  terminal.ts   commands
  types.ts
  icons.ts
  style.css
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


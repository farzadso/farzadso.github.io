# farzadso.github.io

Personal site. Astro, no UI framework, static output.

## Running it

Needs Node 25 (see `.nvmrc`).

```bash
nvm use
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # static output in dist/
```

## Layout

- `src/data/site.ts` — contact details and the smaller projects
- `src/components/` — page sections, one file each
- `src/content/blog/` — archived posts from 2017
- `src/styles/global.css` — tokens, type scale, motion primitives

Post images live in `public/assets/blog/`.

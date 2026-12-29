# LaneOS documentation site

Source for [laneos.open.ug](https://laneos.open.ug), built with [Nextra](https://nextra.site) 4 on Next.js.

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # static site + search index in ./out
```

- `app/page.jsx`: landing page
- `app/layout.jsx`: navbar, footer, theme colours, metadata
- `content/`: documentation pages (served under `/docs`)
- `components/Logo.jsx`: the LaneOS mark as SVG

`pnpm-workspace.yaml` pins `typescript` to 5.x and `zod` to 4.1.x. Newer versions break Nextra 4.6.1's build (Twoslash can't use TypeScript 7, and zod 4.6 rejects the layout props). Remove the overrides once Nextra supports them.

Deploy by uploading `out/` to any static host. See `content/contributing/docs-site.mdx` for details.

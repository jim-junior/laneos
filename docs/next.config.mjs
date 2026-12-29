import nextra from 'nextra'

const withNextra = nextra({
  // Markdown pages live in ./content and are served under /docs
  contentDirBasePath: '/docs',
  defaultShowCopyCode: true,
  search: { codeblocks: false }
})

export default withNextra({
  // Static export: `pnpm build` writes a self-contained site to ./out
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true
})

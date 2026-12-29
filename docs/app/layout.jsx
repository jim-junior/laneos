import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Banner, Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import { Outfit } from 'next/font/google'
import { Wordmark } from '../components/Logo'
import 'nextra-theme-docs/style.css'
import './globals.css'

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap'
})

const SITE_URL = 'https://laneos.open.ug'
const REPO = 'https://github.com/jim-junior/laneos'

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'LaneOS: an Arch Linux live desktop with GNOME',
    template: '%s | LaneOS'
  },
  description:
    'LaneOS is an Arch Linux live ISO with a preconfigured GNOME desktop, built with Archiso as a technical demonstration of how a Linux distribution image is assembled, booted and released.',
  applicationName: 'LaneOS',
  authors: [{ name: 'Beingana Jim Junior', url: 'https://github.com/jim-junior' }],
  openGraph: {
    type: 'website',
    siteName: 'LaneOS',
    url: SITE_URL,
    images: [{ url: '/logo.png', width: 2172, height: 724, alt: 'LaneOS' }]
  },
  twitter: { card: 'summary_large_image', images: ['/logo.png'] }
}

const banner = (
  <Banner storageKey="laneos-tech-demo">
    LaneOS is a technical demonstration, not a production OS.{' '}
    <a href="/docs/about/project-status/" style={{ textDecoration: 'underline' }}>
      Read what that means →
    </a>
  </Banner>
)

const navbar = (
  <Navbar logo={<Wordmark size={26} />} logoLink="/" projectLink={REPO} />
)

const footer = (
  <Footer>
    <div className="lane-footer">
      <div className="lane-footer-brand">
        <Wordmark size={22} />
        <p>
          An Arch Linux live desktop with GNOME. Built as a technical
          demonstration by{' '}
          <a href="https://github.com/jim-junior" target="_blank" rel="noreferrer">
            Beingana Jim Junior
          </a>{' '}
          &amp; Open UG Labs.
        </p>
      </div>
      <div className="lane-footer-links">
        <a href="/docs/">Docs</a>
        <a href={`${REPO}/releases`}>Releases</a>
        <a href={REPO}>Source</a>
        <a href={`${REPO}/issues`}>Issues</a>
      </div>
      <p className="lane-footer-legal">
        © {new Date().getFullYear()} Beingana Jim Junior. LaneOS is not
        affiliated with Arch Linux or the GNOME Foundation.
      </p>
    </div>
  </Footer>
)

export default async function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning className={outfit.variable}>
      <Head
        color={{
          hue: { light: 224, dark: 222 },
          saturation: { light: 88, dark: 92 },
          lightness: { light: 52, dark: 64 }
        }}
        backgroundColor={{ light: '#ffffff', dark: '#070a1c' }}
      />
      <body>
        <Layout
          banner={banner}
          navbar={navbar}
          footer={footer}
          pageMap={await getPageMap()}
          docsRepositoryBase={`${REPO}/tree/main/docs`}
          editLink="Edit this page on GitHub"
          feedback={{ content: 'Question or found a bug? Open an issue', labels: 'docs' }}
          sidebar={{ defaultMenuCollapseLevel: 1 }}
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}

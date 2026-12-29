import Link from 'next/link'
import { LaneMark } from '../components/Logo'

export const metadata = {
  title: 'LaneOS: an Arch Linux live desktop with GNOME',
  description:
    'Boot a GNOME desktop from a single ISO and see exactly how it was built. LaneOS is an Archiso-based live image made as a technical demonstration.'
}

const REPO = 'https://github.com/jim-junior/laneos'

const features = [
  {
    kicker: 'Boot',
    title: 'Boots on BIOS and UEFI',
    body: 'One hybrid ISO carries Syslinux for legacy BIOS and GRUB for UEFI. Write it to USB or attach it to a VM and pick the live entry.'
  },
  {
    kicker: 'Desktop',
    title: 'GNOME, ready on arrival',
    body: 'GDM signs in as the live user. The desktop starts in dark mode with Files, Firefox, Console, Text Editor and Settings pinned to the dash.'
  },
  {
    kicker: 'Source',
    title: 'One profile, fully readable',
    body: 'Every package, service and default lives in a plain Archiso profile. Read a file, change it and rebuild. No hidden steps.'
  },
  {
    kicker: 'Release',
    title: 'Built in CI, checksummed',
    body: 'Publishing a GitHub Release triggers a clean build in an Arch container. The ISO ships with SHA256SUMS, split into parts if needed.'
  }
]

const pipeline = [
  { label: 'Profile', detail: 'profile/', note: 'packages, airootfs, bootloaders' },
  { label: 'Build', detail: 'mkarchiso', note: 'pacstrap, hooks, EROFS image' },
  { label: 'Image', detail: 'laneos-0.1.0-x86_64.iso', note: 'hybrid BIOS + UEFI' },
  { label: 'Release', detail: 'GitHub Releases', note: 'ISO + SHA256SUMS' }
]

const inside = [
  ['Desktop', ['GNOME Shell', 'GDM', 'Mutter', 'XWayland']],
  ['Apps', ['Firefox', 'Files', 'Console', 'Text Editor', 'Loupe', 'Calculator']],
  ['System', ['NetworkManager', 'PipeWire', 'BlueZ', 'GNOME Disks', 'htop', 'strace']],
  ['Guests', ['QEMU agent', 'SPICE agent', 'Open VM Tools', 'VirtualBox', 'Hyper-V']]
]

function Lanes({ className = '' }) {
  // Decorative parallel lanes at the logo's slant
  return (
    <div className={`lanes ${className}`} aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
    </div>
  )
}

export default function HomePage() {
  return (
    <div className="landing">
      {/* ───────────── Hero ───────────── */}
      <section className="hero">
        <Lanes />
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="pill">
              <span className="pill-dot" /> Technical demonstration · v0.1.0
            </span>
            <h1>
              Boot a desktop.
              <br />
              <span className="accent">See how it was built.</span>
            </h1>
            <p className="lede">
              LaneOS is an Arch Linux live image with a preconfigured GNOME
              desktop. It exists to show, end to end, how a Linux distribution
              is assembled, booted and released, and every step is in the
              repository for you to read.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={`${REPO}/releases`}>
                Download the ISO
              </a>
              <Link className="btn btn-ghost" href="/docs/">
                Read the docs <span aria-hidden="true">→</span>
              </Link>
            </div>
            <p className="hero-meta">
              x86-64 · BIOS &amp; UEFI · Runs in GNOME Boxes, QEMU, VirtualBox
              and VMware
            </p>
          </div>

          <div className="hero-visual" aria-label="A LaneOS desktop session">
            <div className="screen">
              <div className="topbar">
                <span>Activities</span>
                <span>Tue 29 Dec 14:02</span>
                <span className="tray">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
              <div className="window">
                <div className="window-bar">
                  <span className="window-title">live@laneos: ~</span>
                  <span className="window-ctl">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
                <div className="term">
                  <div className="term-row">
                    <div className="term-logo">
                      <LaneMark size={92} />
                    </div>
                    <div className="term-info">
                      <p>
                        <b>live</b>@<b>laneos</b>
                      </p>
                      <p className="rule">-----------</p>
                      <p>
                        <b>OS</b> LaneOS 0.1.0 x86_64
                      </p>
                      <p>
                        <b>Base</b> Arch Linux
                      </p>
                      <p>
                        <b>Kernel</b> linux
                      </p>
                      <p>
                        <b>DE</b> GNOME
                      </p>
                      <p>
                        <b>WM</b> Mutter (Wayland)
                      </p>
                      <p>
                        <b>Terminal</b> gnome-console
                      </p>
                    </div>
                  </div>
                  <p className="term-line">
                    <span className="prompt">[live@laneos ~]$</span>
                    <span className="caret" />
                  </p>
                </div>
              </div>
              <div className="dash">
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Features ───────────── */}
      <section className="section">
        <div className="section-head">
          <p className="eyebrow">What you get</p>
          <h2>A small, honest distribution you can take apart.</h2>
          <p>
            LaneOS stays close to upstream Arch Linux and Archiso, so what you
            learn from it carries over to building your own images.
          </p>
        </div>
        <div className="features">
          {features.map(f => (
            <article className="feature" key={f.title}>
              <span className="feature-kicker">{f.kicker}</span>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ───────────── Pipeline ───────────── */}
      <section className="section section-tint">
        <div className="section-head">
          <p className="eyebrow">How it is made</p>
          <h2>From a folder of config files to a bootable ISO.</h2>
          <p>
            The same four stages run on your machine with{' '}
            <code>scripts/build.sh</code> and in GitHub Actions when a release
            is published.
          </p>
        </div>
        <ol className="pipeline">
          {pipeline.map((step, i) => (
            <li key={step.label}>
              <span className="step-num">0{i + 1}</span>
              <span className="step-label">{step.label}</span>
              <code>{step.detail}</code>
              <span className="step-note">{step.note}</span>
            </li>
          ))}
        </ol>
        <p className="center-link">
          <Link href="/docs/architecture/">Explore the architecture →</Link>
        </p>
      </section>

      {/* ───────────── Quick start ───────────── */}
      <section className="section">
        <div className="section-head">
          <p className="eyebrow">Quick start</p>
          <h2>Try it in a VM, or build it yourself.</h2>
        </div>
        <div className="quick">
          <div className="quick-card">
            <h3>Try a release</h3>
            <p>Download the ISO and SHA256SUMS, then verify before booting.</p>
            <pre>
              <code>
                <span className="c"># in the download folder</span>
                {'\n'}sha256sum -c SHA256SUMS
                {'\n'}
                {'\n'}
                <span className="c"># or boot straight into QEMU</span>
                {'\n'}qemu-system-x86_64 -enable-kvm -m 4G \
                {'\n'}  -cdrom laneos-0.1.0-x86_64.iso
              </code>
            </pre>
            <Link href="/docs/getting-started/download/">Download and verify →</Link>
          </div>
          <div className="quick-card">
            <h3>Build from source</h3>
            <p>On an x86-64 Arch Linux host with sudo and internet access.</p>
            <pre>
              <code>
                sudo pacman -Syu --needed git archiso grub
                {'\n'}git clone {REPO}.git
                {'\n'}cd laneos
                {'\n'}bash scripts/build.sh
                {'\n'}
                {'\n'}
                <span className="c"># ISO is written to ./out</span>
              </code>
            </pre>
            <Link href="/docs/contributing/building/">Build guide →</Link>
          </div>
        </div>
      </section>

      {/* ───────────── Inside ───────────── */}
      <section className="section section-tint">
        <div className="section-head">
          <p className="eyebrow">Inside the image</p>
          <h2>Just enough to be useful in a live session.</h2>
        </div>
        <div className="inside">
          {inside.map(([group, items]) => (
            <div className="inside-group" key={group}>
              <h3>{group}</h3>
              <ul>
                {items.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="center-link">
          <Link href="/docs/using-laneos/whats-included/">See the full package list →</Link>
        </p>
      </section>

      {/* ───────────── Notice ───────────── */}
      <section className="section">
        <div className="notice">
          <div className="notice-mark">
            <LaneMark size={64} />
          </div>
          <div>
            <h2>Built to demonstrate, not to daily-drive.</h2>
            <p>
              LaneOS has no installer, signs in automatically with an empty
              password, and keeps nothing after reboot. That makes it a good
              lab for learning how live images work and a poor choice for
              anything you depend on. Run it in a VM or on hardware you trust.
            </p>
            <Link href="/docs/about/project-status/">Read the project status →</Link>
          </div>
        </div>
      </section>

      {/* ───────────── Credits ───────────── */}
      <section className="section credits-section">
        <div className="credits">
          <img
            className="avatar"
            src="https://github.com/jim-junior.png?size=192"
            alt="Beingana Jim Junior"
            width="96"
            height="96"
          />
          <div>
            <p className="eyebrow">Created by</p>
            <h2>Beingana Jim Junior</h2>
            <p>
              LaneOS is designed and maintained by Beingana Jim Junior with
              Open UG Labs, as an open exploration of how Linux distributions
              are put together.
            </p>
            <div className="credit-links">
              <a className="btn btn-primary btn-sm" href="https://github.com/jim-junior">
                github.com/jim-junior
              </a>
              <Link className="btn btn-outline btn-sm" href="/docs/about/credits/">
                Credits &amp; acknowledgements
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── CTA ───────────── */}
      <section className="cta">
        <Lanes className="lanes-cta" />
        <div className="cta-inner">
          <h2>Take LaneOS for a drive.</h2>
          <p>Grab the latest ISO, or fork the profile and make it your own.</p>
          <div className="hero-actions">
            <a className="btn btn-light" href={`${REPO}/releases`}>
              Get the latest release
            </a>
            <Link className="btn btn-ghost" href="/docs/contributing/">
              Start contributing →
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

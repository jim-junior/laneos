# LaneOS

![](./assets/logo.png)

**An Arch Linux live desktop with GNOME, built by Jim Junior Beingana & Open UG Labs.**

[Documentation](https://laneos.open.ug) · [Download a release](https://github.com/jim-junior/laneos/releases) · [Build status](https://github.com/jim-junior/laneos/actions/workflows/release.yml) · [Report an issue](https://github.com/jim-junior/laneos/issues)

LaneOS lets you try a GNOME desktop on an x86-64 machine without installing it. Boot the ISO to browse with Firefox, manage files with Nautilus, or open GNOME Console to inspect hardware and troubleshoot a network.

This repository contains the [Archiso](https://wiki.archlinux.org/title/Archiso) profile, desktop defaults and build scripts. The profile targets both UEFI (GRUB) and legacy BIOS (Syslinux).

> [!IMPORTANT]
> LaneOS is a development live image. GDM is configured to sign in automatically as `live` with an empty password. Use it in a trusted environment. Changes to the live filesystem disappear after reboot. Writes to mounted disks persist.

## Try LaneOS in GNOME Boxes

1. Open [Releases](https://github.com/jim-junior/laneos/releases) and download `SHA256SUMS` and the matching ISO into an empty folder. If you see numbered parts, download **every part** from that release.
2. Verify the image using the commands below.
3. In GNOME Boxes, click **+**, select the local ISO and allocate 4 GB of RAM as a starting point.
4. Start the virtual machine and select the live boot entry. GDM should take you directly to GNOME.

### Verify the download

Open a terminal in the download folder. For a split image, reassemble the parts first. Skip this command if you downloaded a single ISO.

```bash
# Replace 0.1.0 with the version you downloaded.
iso=laneos-0.1.0-x86_64.iso
cat "$iso".part[0-9][0-9][0-9] > "$iso"
```

For either download format, verify the complete image on Linux.

```bash
sha256sum -c SHA256SUMS
```

Continue only if the ISO reports `OK`. If verification fails, check for missing parts or files from different releases.

## What's included

| Area                 | Components                                                         |
| -------------------- | ------------------------------------------------------------------ |
| Desktop              | GNOME Shell, GDM, Mutter, XWayland                                 |
| Everyday apps        | Firefox, Files (Nautilus), Console, Text Editor, Loupe, Calculator |
| Networking and audio | NetworkManager, BlueZ, PipeWire, WirePlumber                       |
| System tools         | GNOME Disks, System Monitor, htop, strace, Git, Vim, Nano          |
| Virtual machines     | SPICE agent, QEMU guest agent, Open VM Tools                       |

See the [package list](profile/packages.x86_64) for the complete selection.

## Build locally on Arch Linux

Use an x86-64 Arch Linux host or VM with internet access and sudo privileges. GNOME is installed inside the image, so the build machine can use any desktop or run headless.

```bash
sudo pacman -Syu --needed git archiso grub
git clone https://github.com/jim-junior/laneos.git
cd laneos
bash scripts/build.sh
```

The script writes the ISO to `out/` and creates a fresh directory under `work/` for each build. Local filenames use the build date by default. The build host needs GRUB because Archiso uses `grub-install` to prepare UEFI boot support.

## Customize the image

| File or directory                                  | What to change                                         |
| -------------------------------------------------- | ------------------------------------------------------ |
| [profile/profiledef.sh](profile/profiledef.sh)     | Image name, version, boot modes and compression        |
| [profile/packages.x86_64](profile/packages.x86_64) | Applications, drivers and system packages              |
| [profile/airootfs/](profile/airootfs/)             | Files and service configuration inside the live system |
| [profile/pacman.conf](profile/pacman.conf)         | Package repositories used during the build             |
| [scripts/build.sh](scripts/build.sh)               | Local build command and output directories             |

For example, to include a custom wallpaper, put the image in `profile/airootfs/usr/share/backgrounds/laneos/`. After rebuilding, look for it in `/usr/share/backgrounds/laneos/` inside the VM. Selecting it as the default requires a GNOME settings change.

## Publish a release

The [release workflow](.github/workflows/release.yml) starts when a maintainer **publishes a GitHub Release**. Pushing a tag alone does not start the build.

1. Choose the commit to release and create a release with a tag such as `v0.1.0`.
2. Publish the release and follow the build in [Actions](https://github.com/jim-junior/laneos/actions/workflows/release.yml).
3. Check that the ISO or all numbered parts and `SHA256SUMS` appear under the release assets.

The workflow builds in a privileged Arch Linux container and uses the tag version for the ISO filename. Images of 2 GiB or larger are split into 1,900 MiB parts. The release page is visible while the build runs, so assets may take time to appear.

## Documentation

The full documentation lives at [laneos.open.ug](https://laneos.open.ug). Its source is a [Nextra](https://nextra.site) site in [`docs/`](docs/). Run `pnpm install && pnpm dev` inside that folder to work on it locally.

## Contributing

For a desktop change, build the ISO and test it in a fresh VM. Check automatic login, networking, audio and application startup. Include a screenshot for visible changes.

When [reporting a bug](https://github.com/jim-junior/laneos/issues/new), include the release tag or commit, hardware or VM details, boot mode, steps to reproduce and any relevant error output.

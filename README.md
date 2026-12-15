# Monsoon Terminal UI

[![Pages workflow](https://github.com/brajesh31-dev/monsoon-terminal-ui/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/brajesh31-dev/monsoon-terminal-ui/actions/workflows/pages.yml) · [MIT](LICENSE)

**A small dispatch desk set behind rain-streaked station glass.** Its split-flap board responds to a real ordered queue: insert a service, change its order, or dispatch the head so the next train becomes Ready.

[Live gallery](https://brajesh31-dev.github.io/monsoon-terminal-ui/) · [Architecture](docs/ARCHITECTURE.md) · [Accessibility](ACCESSIBILITY.md) · [Release checklist](RELEASE.md)

## Contents

- [Controls](#controls)
- [Quickstart](#quickstart)
- [Install from GitHub Packages](#install-from-github-packages)
- [Interaction and APIs](docs/INTERACTION.md)
- [Artwork and fictional data](NOTICE)
- [Support and troubleshooting](SUPPORT.md)
- [Contributor guide](CONTRIBUTING.md)
- [Project checklist](docs/CHECKLIST.csv)

## Controls

| Control | Element | Use |
| --- | --- | --- |
| [Dispatch Queue](dispatch-queue/README.md) | `<monsoon-dispatch-queue>` | Insert, reorder and dispatch example services with split-flap feedback. |
| [Connection Margin](connection-margin/README.md) | `<monsoon-connection-margin>` | Compare time before departure and walking time against a fixed fictional buffer. |
| [Platform Switch](platform-switch/README.md) | `<monsoon-platform-switch>` | Stage a platform without changing the confirmed platform, then apply or cancel. |

![Real Chromium samples of the dispatch board before, at contact, and after insertion](docs/visuals/dispatch-study.png)

## Quickstart

Serve with `python3 -m http.server 8000 --bind 127.0.0.1`, open the root or `/dispatch-queue/`. Sample trains are fictional: this package is not connected to rail systems or live departures.

~~~html
<script type="module" src="./dispatch-queue/dispatch-queue.js"></script>
<monsoon-dispatch-queue services="R14,G20,N06"></monsoon-dispatch-queue>
~~~

Use Up and Down to reorder with the keyboard, or drag a grip. Each flip takes up first, pivots through the middle with a bright split, then settles. The live queue, text statuses and event update immediately and are not delayed by the decorative animation. Reduced motion renders the final flap at once.

[Interaction and APIs](docs/INTERACTION.md) · [Verification](docs/VERIFICATION.md)

Use `npm pack ./dispatch-queue --ignore-scripts` for an independent local archive.

## Install from GitHub Packages

| Channel | Verified option |
| --- | --- |
| Browser | [Open the gallery](https://brajesh31-dev.github.io/monsoon-terminal-ui/) or run one standalone route. No registry needed. |
| GitHub Packages | The [umbrella and three standalone packages](https://github.com/users/brajesh31-dev/packages?repo_name=monsoon-terminal-ui) are listed at `1.0.0`. |
| GitHub Release | [v1.0.0](https://github.com/brajesh31-dev/monsoon-terminal-ui/releases/tag/v1.0.0) includes four npm tarballs, the source ZIP and `SHA256SUMS`. Check the hash before installing an archive. |
| Public npm | A separate channel; a GitHub release or package listing is not evidence of availability on npmjs.com. |

Add the scope to the **consuming project's** `.npmrc`:

~~~ini
@brajesh31-dev:registry=https://npm.pkg.github.com
~~~

Follow the [GitHub npm registry authentication guide](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry). Keep tokens out of tracked files. Install only what you use:

~~~sh
npm install @brajesh31-dev/monsoon-terminal-ui-dispatch-queue@1.0.0
npm install @brajesh31-dev/monsoon-terminal-ui-connection-margin@1.0.0
npm install @brajesh31-dev/monsoon-terminal-ui-platform-switch@1.0.0
~~~

Alternatively, install `@brajesh31-dev/monsoon-terminal-ui@1.0.0` to register all three. Import client-side. If registry authentication is unavailable, download the matching release tarball, verify it against `SHA256SUMS`, and pass its local path to `npm install`.

Original artwork and code © 2026 Brajesh Kumar, [MIT](LICENSE). See [community expectations](CODE_OF_CONDUCT.md) and [support](SUPPORT.md).

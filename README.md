# Monsoon Terminal UI

**A small dispatch desk set behind rain-streaked station glass.** Its split-flap board responds to a real ordered queue: insert a service, change its order, or dispatch the head so the next train becomes Ready.

[Live gallery](https://brajesh31-dev.github.io/monsoon-terminal-ui/) · [Architecture](docs/ARCHITECTURE.md) · [Accessibility](ACCESSIBILITY.md) · [Release checklist](RELEASE.md)

## Contents

- [Controls](#controls)
- [Quickstart](#quickstart)
- [Install from GitHub Packages](#install-from-github-packages)
- [Interaction and APIs](docs/INTERACTION.md)
- [Artwork and fictional data](NOTICE)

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

Authenticate the `@brajesh31-dev` scope for GitHub Packages, then install the standalone tool you need:

~~~sh
npm install @brajesh31-dev/monsoon-terminal-ui-dispatch-queue
npm install @brajesh31-dev/monsoon-terminal-ui-connection-margin
npm install @brajesh31-dev/monsoon-terminal-ui-platform-switch
~~~

The alternative umbrella `@brajesh31-dev/monsoon-terminal-ui` registers all three. Import client-side in the browser. Public npm is separate. Original artwork and code © 2026 Brajesh Kumar, [MIT](LICENSE).

# Contributing to Monsoon Terminal

Keep the terminal a fictional dispatch desk. The gallery and each standalone route use the same native browser modules; changes must not depend on the gallery shell or a live transit feed.

## Reproduce before changing a control

1. Record the exact release version or commit and open the affected standalone route from a local HTTP server.
2. Reproduce the issue with the smallest fictional queue or time budget that shows it. Write down the initial state, user action, expected committed state, and observed result.
3. Use the gallery only after the standalone route works. It can uncover duplicate registration, asset-path and mixed-control problems.

```sh
npm ci --ignore-scripts
npm test
npm run test:packages
npm run build
CHROME_PATH=/path/to/chromium npm run test:browser
```

See [verification](docs/VERIFICATION.md) for the scope of the tests. Run the local gallery according to the [README quickstart](README.md#quickstart). Package tests are offline install checks; they do not publish a registry package.

## Keep interactions consistent

| Control | Review before shipping |
| --- | --- |
| Dispatch Queue | Insert after testing both queue order and focus. Move a service with the keyboard and pointer. Cancel a drag and check the old committed order remains; dispatch the head and check Ready moves to the next service. |
| Connection Margin | Test a positive result, zero, and a negative result. Recheck the exact example inputs when a numeric label changes. |
| Platform Switch | Test staging, Apply, and Cancel. While staged, the current confirmed platform must remain unchanged. |

Repeat input checks with keyboard, touch at a narrow width, and the operating system's reduced-motion preference. Confirm the semantic value and event commit before decorative flaps finish moving. Include a short before-and-after recording if you change the motion. Use original or properly licensed assets and keep the relevant notices.

## Submit for review

Use one changed file per meaningful commit. Include the exact demo route, reproduction or intended behavior, and which checks you ran. Link the actual evidence rather than assuming a screenshot proves accessibility. Report a browser or integration failure using the [terminal issue form](https://github.com/brajesh31-dev/monsoon-terminal-ui/issues/new/choose). Report possible vulnerabilities privately using [SECURITY.md](SECURITY.md). See [RELEASE.md](RELEASE.md) for release gates; a pull request or local test does not itself authorize publishing.

# Support

This project is a fictional station dispatch desk. It is not a source of train schedules or a tool for operating infrastructure. Use sample service IDs and synthetic values in all public reproductions.

## Choose the right place

| What happened | Where to start |
| --- | --- |
| A control gives the wrong result or an input method fails | Open the [terminal control issue form](https://github.com/brajesh31-dev/monsoon-terminal-ui/issues/new/choose) after reproducing on the standalone route. |
| Integration or event behavior is unclear | Read [interaction and APIs](docs/INTERACTION.md), then share a small example showing how you imported the element and listened for changes. |
| Install or registry resolution fails | Check the [README install section](README.md#install-from-github-packages) and the [release checks](RELEASE.md). Tell maintainers which registry or archive you used and the exact version. Redact credentials. |
| A report contains a vulnerability, secret or private information | Follow the [private security process](SECURITY.md); do not put private data in a public issue. |

## Troubleshoot by control

- **Dispatch Queue:** If the order appears wrong after a drag, compare the order before the gesture, during the preview and after release or cancellation. The order commits before the split-flap art settles. Include the service IDs and which one was Ready before and after.
- **Connection Margin:** Include the departure and walking time values, the displayed buffer verdict, and whether you crossed zero. This tool calculates an example margin; it does not query a routing service.
- **Platform Switch:** Distinguish the confirmed platform from the staged choice. Report whether you pressed Apply, pressed Cancel, or changed focus before the displayed state diverged.
- **Assets or registration:** Try a standalone route over HTTP, not a direct file URL. Check the import path and avoid loading the umbrella solely to re-register an already imported individual component.

For an actionable report, include the Pages or standalone URL, exact version or commit, browser and version, viewport or device, input method and reduced-motion setting. Share a short clip if it shows the issue; do not send passwords, access tokens, personal details or real rail schedules.

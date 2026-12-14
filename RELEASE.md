# Release checks

Verify exact main with contract, browser, and independent package tests plus hosted Pages, CodeQL, Dependabot, secret and malware gates. Confirm the exact public Pages revision and resolve all open issues or pull requests that could affect the release.

Dispatch the GitHub Release with that exact revision, then confirm tag, source, individual and umbrella archives and checksums. Verify authenticated GitHub Packages installs and independently compare tagged files from the GitHub-backed CDN. Public npm stays owner-managed.

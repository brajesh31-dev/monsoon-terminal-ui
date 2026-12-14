# Local verification

Run `npm ci --ignore-scripts`, `npm test`, `npm run build`, `npm run test:packages` and `npm run test:browser`. Set `CHROME_PATH` to your Chromium executable when needed. Tests run the actual gallery and independently imported control routes, cover staged and reduced states and real pointer behavior, and verify offline installs. Other engines and hosted channels are not certified.

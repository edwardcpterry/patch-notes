# Patch Notes contributor guide

Patch Notes is an independent UK music education publisher. Write in British English for secondary-school and sixth-form music teachers. Music Technology, including teaching with Logic Pro, is the current focus. See [the brand and architecture guide](docs/brand-and-architecture.md) for the design system and scope.

## Site conventions

- Keep the site static and use relative URLs. Use the existing HTML, CSS and native JavaScript modules before adding a dependency. The Netlify build assembles a public artifact and generates metadata with Node.js.
- Keep the landmarks, section IDs and public links stable. Use native links for navigation and buttons for actions. Preserve keyboard focus, visible focus indicators, touch targets and reduced-motion preferences.
- Use the shared CSS tokens and components. Keep illustrative diagrams deliberate and technically accurate. Use the documented waveform mark and maintain clear space, proportions and contrast.
- Keep free teaching notes and knowledge articles in `content.js`. Keep product and category data in `products.js`. Preserve stable IDs. Use `resource-access.js` for approved public sample URLs and verified Payhip links. Leave unconfigured entries as `null`. Confirm pack claims and compatibility before publishing changes to product copy.
- Use `shell.js` for shared navigation and footer links. Use `public-routes.js` for product, free-resource and lab links. Regenerate the checked-in public pages with `node scripts/generate-public-pages.mjs` after editing page templates or resource data. Keep relative paths and add page-specific presentation rules alongside the relevant feature. Label draft policy text, illustrative artwork and suggested sequences clearly.
- Keep standalone studio tools under `studio/tools/`, with separate documents for their controls and audio graphs. Register tool titles, descriptions and classroom challenges in `studio-tools.js`. Use the tool-page chrome for the return link.
- Reuse `lab-panel.js`, `audio.js`, `dsp.js` and `processor.js` for EQ and dynamics. Start audio on user interaction, stop scheduled sources and effect tails when transport stops, and keep imports, recordings and exports on the device. Document any change to audio behaviour.
- Keep source handoffs, unpublished teaching materials and personal data out of the repository. Keep full paid archives, buyer download links and payment secrets in the provider, outside Git. Keep the public website out of payment verification and file entitlements.

## Verification

Run `node scripts/generate-public-pages.mjs --check`, build with `node scripts/build-release.mjs` and serve the output with `python3 -m http.server 4173 --directory dist`. Open `http://localhost:4173`. Use localhost or HTTPS for AudioWorklet loading. Check desktop and mobile navigation, keyboard focus, catalogue filters, product and resource links, configured and unavailable checkout states, the free resource reader and download, the knowledge hub, and all four labs with demo audio, bypass and a local audio file. Check individual Studio tools for playback, Stop, a live parameter change, editing and export where available. Include a touch viewport and report physical-device gaps. Run JavaScript syntax checks and `git diff --check` before opening a pull request.

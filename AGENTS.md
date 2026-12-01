# Patch Notes contributor guide

Patch Notes is an independent UK music education publisher. Write in British English for secondary-school and sixth-form music teachers. Music Technology, including teaching with Logic Pro, is the current focus. See [the brand and architecture guide](docs/brand-and-architecture.md) for the design system and scope.

## Site conventions

- Keep the site buildless and use relative URLs. Use the existing HTML, CSS and native JavaScript modules before adding a tool or dependency.
- Keep the landmarks, section IDs and public links stable. Use native links for navigation and buttons for actions. Preserve keyboard focus, visible focus indicators, touch targets and reduced-motion preferences.
- Use the shared CSS tokens and components. Keep illustrative diagrams deliberate and technically accurate. Use the documented waveform mark and maintain clear space, proportions and contrast.
- Keep resource and article copy in `content.js`. Preserve resource IDs, and show the title, audience or level, and resource type consistently. Describe future resources as planned until there is an actual download.
- Preserve the EQ, compressor, noise gate and limiter labs. Start audio on user interaction and keep uploaded audio local. Keep the displayed response in step with the DSP, and document any change to audio behaviour.
- Keep source handoffs, unpublished teaching materials and personal data out of the repository. Checkout, paid downloads and any future delivery service are separate work.

## Verification

Run `python3 -m http.server 4173` at the repository root and open `http://localhost:4173`. Use localhost or HTTPS for AudioWorklet loading. Check desktop and mobile navigation, keyboard focus, the resource reader and download, the knowledge hub, and all four labs with demo audio, bypass and a local audio file. Run JavaScript syntax checks and `git diff --check` before opening a pull request.

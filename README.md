# Patch Notes

Patch Notes is an independent UK music education publisher. The first subject is Music Technology, with room for Primary, Secondary and GCSE Music.

## Run locally

Run `python3 -m http.server 4173` from the repository root and visit `http://localhost:4173`. The static site has no dependencies or build step. Use localhost or HTTPS so the browser can load the AudioWorklet.

See [the brand and architecture guide](docs/brand-and-architecture.md) for the site structure, design system and stage scope. [AGENTS.md](AGENTS.md) describes contributor conventions and verification steps.

## Deploy to a static host

For Cloudflare Pages or Netlify, connect the GitHub repository, leave the build command empty and use the repository root as the output or publish directory. The host should serve JavaScript modules with a JavaScript MIME type and provide HTTPS. Deploying needs no environment variables.

### GitHub Pages prototype

In the repository's **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/ (root)**, then save. GitHub Pages serves the root directly. Asset paths are relative so they work under the repository subpath. The `.nojekyll` file keeps publication buildless.

## Edit the library

Edit the standalone free resources and knowledge articles in `content.js`. Resources use stable IDs and a pack or lesson type. The reader generates free Markdown downloads directly from the teaching notes.

Edit the teaching catalogue in `products.js`. The catalogue, homepage teasers, free sample listings and product pages all use this file. Give each pack a stable ID, assign a category and include accessible descriptions for approved images. A product page is linked as `product.html?pack=YOUR-ID`, and the category filter can be linked as `teaching-resources.html?category=YOUR-CATEGORY`.

Leave `sampleUrl`, `purchaseUrl` and `priceLabel` as `null` until you have an approved free file, a verified external purchase link and an approved price. Sample links can point to approved public files. Keep the full pack files behind the delivery provider. Check the product and free resource pages after adding a link. See [the catalogue publishing notes](docs/brand-and-architecture.md#catalogue) for the remaining checks.

## Virtual Studio

Open `studio.html` for the tool directory. The nine instruments and editors from the supplied handoff run as separate pages under `studio/tools/`. The EQ and dynamics labs use the same audio engine on the homepage and on the dedicated lab route. Descriptions and classroom challenges live in `studio-tools.js`.

Audio starts from the controls. Audio imports, microphone recordings and WAV rendering stay on the device. The Multitrack Audio Editor needs microphone permission and HTTPS or localhost to record. Import a file if recording is unavailable. See [the Studio guide](docs/virtual-studio.md) for tools, exports and device checks.

### EQ and dynamics labs

- **EQ** uses one Web Audio peaking biquad. The plotted response uses the same digital filter equation.
- **Compressor** uses a linked peak detector, hard-knee dBFS transfer and exponential gain smoothing. Attack and release act on gain.
- **Noise gate** uses linked peak detection, a 12 ms hold and a configurable attenuation range. Attack opens the gate and release closes it.
- **Limiter** uses instantaneous sample-peak reduction with smoothed gain recovery. Its ceiling applies to samples before the separate listening volume control. It has no lookahead or oversampled true-peak detection. High drive can introduce audible distortion.

The graphs show filter response or steady-state transfer curves. They do not show gain trajectories or live metering. The limiter graph takes its input after drive. Bypass routes around the processor and its drive while leaving listening volume in the signal path. Demo loops are synthesised in the browser. Uploaded audio is decoded locally and held in memory. Supported formats depend on the browser. Use mono or stereo audio for the most predictable comparison.

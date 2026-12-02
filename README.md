# Patch Notes

An independent UK music education publisher. The site includes a teaching catalogue, free resources, a Knowledge Hub and 13 interactive Music Technology tools.

## Run and review

Use Node.js 22 or later. Build the review site and serve it locally.

```sh
node scripts/build-release.mjs
python3 -m http.server 4173 --directory dist
```

Open `http://localhost:4173`. Use localhost or HTTPS for Web Audio and microphone permission. The site runs as static files after the build.

## Update the website

| To update | Edit |
| --- | --- |
| Product descriptions, inclusions, subjects and cover or preview artwork | [products.js](products.js) and [the artwork guide](docs/product-artwork.md) |
| Free teaching notes and Knowledge Hub articles | [content.js](content.js) |
| Approved public sample files and verified Payhip links | [resource-access.js](resource-access.js) and [the uploads guide](docs/commerce-and-downloads.md) |
| Studio listings, learning objectives and classroom challenges | [studio-tools.js](studio-tools.js) |
| Standalone tools and shared EQ and dynamics | `studio/tools/`, or `lab-panel.js`, `audio.js`, `dsp.js` and `processor.js` for the shared labs |

Keep resource IDs stable. Upload the full paid ZIPs in Payhip. Use `downloads/free/` for approved public ZIPs.

After updating page templates, products, notes or tools, regenerate the checked-in public pages, then rebuild the review site.

```sh
node scripts/generate-public-pages.mjs
node scripts/generate-public-pages.mjs --check
node scripts/build-release.mjs
```

## Deployment and launch

Netlify builds and publishes `dist/` using [netlify.toml](netlify.toml) and the project's primary HTTPS address. For a local production build, supply the verified base URL through `SITE_URL` or [site-config.js](site-config.js). [Deployment settings](docs/deployment.md) · [Search and sharing](docs/search-and-sharing.md)

Review the [site inventory](docs/website-inventory.md), [test report](docs/pre-launch-testing.md) and [owner launch checklist](docs/launch-checklist.md) before publishing. GitHub Pages can serve the free prototype with purchases disabled. Use the commercial static host for the shop.

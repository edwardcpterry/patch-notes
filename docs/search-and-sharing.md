# Search and sharing

Patch Notes serves static HTML directly from the repository. The public metadata and detail routes are generated from the same catalogue, teaching resource and studio data used by the site. The generated pages are checked in so GitHub Pages and other static hosts can serve them without running a build.

## Public routes

| Content | Public path | Earlier link |
| --- | --- | --- |
| Teaching pack | `synthesis-in-logic-pro.html` | `product.html?pack=synthesis-in-logic-pro` |
| Free resource | `resource-eq-by-ear.html` | `resource.html?resource=eq-by-ear` |
| Lesson 1 sample | `resource-sample-synthesis-in-logic-pro.html` | `resource.html?resource=sample-synthesis-in-logic-pro` |
| EQ and dynamics lab | `studio/eq.html` | `studio/lab.html?lab=eq` |
| Other Virtual Studio tool | `studio/tools/drum-machine.html` | Same path |

Earlier query links still render their content. The shared legacy HTML documents carry a `noindex, follow` directive. Internal links use the generated paths, which let crawlers read the title, description and page content without waiting for JavaScript. The metadata omits the draft contact and site information pages from indexing while their details await confirmation. A sample page becomes indexable after its download is configured.

## Refresh checked-in metadata

After changing a surfaced product, resource, lab, policy status or public page, run these commands from the repository root with Node.js 22 or later.

```sh
node scripts/generate-public-pages.mjs
node scripts/generate-public-pages.mjs --check
```

Edit source data and templates. The generator refreshes generated detail pages, managed head sections, `robots.txt` and the sitemap when configured. Each indexable page has a distinct title and description. Social cards use the branded 1200 × 630 PNG in `assets/brand/social-card.png`. The tracked metadata includes Open Graph text, with fully qualified social image and page URLs emitted when the public base URL is approved. [Open Graph protocol](https://ogp.me/)

The structured data describes the site and publisher, collections, and educational resources. It uses the published content facts in Schema.org types and omits speculative checkout offers and review data. [LearningResource vocabulary](https://schema.org/LearningResource) · [Structured-data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)

## Set the approved public URL

For Netlify, set the verified HTTPS URL as `SITE_URL` in the production build environment. The production build generates metadata and the sitemap in `dist/`. If managing generated pages for another host, you can set `publicBaseURL` in [`site-config.js`](../site-config.js) and regenerate the pages. Include the project path if the site lives beneath one. Review builds omit domain-specific canonical URLs, social image URLs and the sitemap. Site links and images use relative paths. [Deployment settings](deployment.md)

For a local metadata review with a test base URL, use a separate output directory.

```sh
SITE_URL=https://example.test/patch-notes/ node scripts/generate-public-pages.mjs --out-dir /tmp/patch-notes-seo
SITE_URL=https://example.test/patch-notes/ node scripts/generate-public-pages.mjs --out-dir /tmp/patch-notes-seo --check
```

When the final site is live, verify that the canonical and PNG URLs are publicly reachable, and submit the generated sitemap in Search Console. Robots rules are read at the host root. A repository hosted below a project path can submit its sitemap by the actual sitemap URL even if it cannot control the host-level `robots.txt`. [Google sitemap instructions](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) · [Robots file location](https://developers.google.com/search/docs/crawling-indexing/robots/create-robots-txt)

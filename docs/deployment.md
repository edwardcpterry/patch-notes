# Deploy Patch Notes

Patch Notes publishes as a static site on Netlify. GitHub remains the source repository. This setup prepares review and production artefacts without creating a Netlify project or choosing a live domain.

## Build locally

Use Node.js 22 or later. From the repository root, run the generator after changes to source pages or registered content, then build the review site.

```sh
node scripts/generate-public-pages.mjs
node scripts/generate-public-pages.mjs --check
node scripts/build-release.mjs
python3 -m http.server 4173 --directory dist
```

Open `http://localhost:4173/`. Use localhost or HTTPS for browser audio and microphone checks.

The build assembles `dist/` from an explicit list of public modules and brand assets, registered product artwork, generated public HTML, and approved local Lesson 1 sample ZIPs referenced in [`resource-access.js`](../resource-access.js). It checks referenced files, archive signatures and download configuration, and checks public text files for common credential patterns. Repository files, build scripts, planning documents, unpublished artwork and paid archives stay outside the deployment output. Keep the paid ZIPs and customer download links with Payhip, and keep payment keys outside the repository. See the [commerce and downloads guide](commerce-and-downloads.md) for the release process.

Select another output with `--out-dir DIRECTORY`. Use a new or empty directory outside the repository with an existing parent. The builder can replace an output it generated previously. It stages the complete release before replacing that directory. Each rebuild regenerates the allowlisted files, which removes stale assets and ZIPs from earlier output.

## Review and production

| Context | Build command | Output |
| --- | --- | --- |
| Local, Netlify Deploy Previews and branch deploys | `node scripts/build-release.mjs` | `dist/` with `X-Robots-Tag: noindex, nofollow`. |
| Approved Netlify production branch | `node scripts/build-release.mjs --production` | `dist/` with canonical URLs, absolute Open Graph image URLs, sitemap and a corresponding robots directive. |

The review build ignores the production URL and leaves domain-specific metadata out. Netlify reads `_headers` from the published folder. The Python server above serves files for local interaction checks. Header checks need a server that applies `_headers`, such as Netlify. Anyone able to reach a review URL can still read its published contents. [Netlify custom header settings](https://docs.netlify.com/manage/routing/headers/)

On Netlify, production uses the project's primary HTTPS address supplied by Netlify. This can be the assigned Netlify subdomain or a custom domain. Set `SITE_URL` or [`site-config.js`](../site-config.js) only to override that address or build outside the connected Netlify production environment. Include any actual project subpath and a trailing slash. For an isolated production-format test, use a reserved example URL and a temporary output directory. [Netlify build variables](https://docs.netlify.com/build/configure-builds/environment-variables/#deploy-urls-and-metadata)

```sh
review_dir="$(mktemp -d)"
SITE_URL=https://example.test/patch-notes/ node scripts/build-release.mjs --production --out-dir "$review_dir"
```

Check `sitemap.xml`, `robots.txt`, the canonical URL in `index.html`, and a nested Studio tool’s metadata in that output. Keep the example URL in fixtures only. The [search and sharing guide](search-and-sharing.md) explains how to verify metadata on the approved live URL.

## Connect the repository to Netlify

1. In the owner’s Netlify team, choose **Add new project → Import an existing project → GitHub**. Connect the `edwardcpterry/patch-notes` repository. [Netlify’s Git deployment guide](https://docs.netlify.com/start/quickstarts/deploy-from-repository/)
2. Use the repository root as the base directory and `dist` as the publish directory. The checked-in [`netlify.toml`](../netlify.toml) selects Node 22, the build commands and deploy contexts. Keep post-processing and Pretty URLs disabled so the known `.html` paths and relative asset links stay intact. [Build configuration](https://docs.netlify.com/build/configure-builds/file-based-configuration/) · [Pretty URLs](https://docs.netlify.com/build/post-processing/overview/)
3. Review the intended changes on a Deploy Preview or a non-production branch deploy. Set `main` as the production branch after the owner approves publication. Verify the assigned HTTPS address, or set an approved custom domain as the primary domain and redeploy. [Deploy Previews](https://docs.netlify.com/deploy/deploy-types/deploy-previews/) · [Production deploys](https://docs.netlify.com/deploy/deploy-types/production-deploy/)
4. After publication, confirm that the primary URL serves valid HTTPS and a project subpath is present only if it belongs to the actual hosted address. Open the catalogue, a product and a resource detail, then exercise the Virtual Studio and try a sample ZIP if configured. On Chromium and Safari, check Play and Stop, file import and the Multitrack Audio Editor’s microphone permission flow. Microphone access stays same-origin and requires browser permission. [Netlify HTTPS](https://docs.netlify.com/manage/domains/secure-domains/https/)

The site has native modules, scoped browser audio permissions, and a content policy that allows the current inline tool scripts by their generated hashes. Keep preview, product download and checkout approval separate. Public contact details, policy text, ZIPs and Payhip links keep their configured draft or unavailable status until the owner has approved the corresponding content and settings.

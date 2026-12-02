# Patch Notes brand and architecture

## Prototype audit

| Area | What works and can be reused | What this stage updates |
| --- | --- | --- |
| Site shell | The static page and section links are straightforward to serve and share. | Publisher-led home, shared navigation and footer, mobile disclosure navigation and clearer focus states. |
| Resources and knowledge hub | The content module, filter controls, resource reader, free Markdown downloads and article-to-lab links already work. | Consistent illustrated covers and stronger titles, levels and resource types. |
| Virtual Studio | Four labs share audio loading, output level, playback, bypass, parameter controls and visual responses. | Bring the surrounding interface into the brand system while keeping the established audio behaviour. |
| Deployment | Relative paths, native modules and the absence of a build dependency make the site portable. | Retain compatibility with GitHub Pages for the prototype and with commercial static hosting for future use. |

## Architecture

1. Use `index.html` for the homepage, legacy section anchors and quick access to the free library and audio labs. Dedicated routes serve the catalogue, resource details, Virtual Studio, Knowledge Hub, About, Contact and site information. `shell.js` shares the main navigation and footer. The homepage imports its audio lab only when the visitor opens it.
2. Use `style.css` for the responsive layout and design tokens, and `catalogue.css` for catalogue and product components. Keep illustrations in `assets/brand/` and `assets/products/`. The homepage logic lives in `site.js`, the free resources and articles in `content.js`, and catalogue rendering in `catalogue.js`.
3. Share the EQ and dynamics console through `lab-panel.js`, with its engine in `audio.js`, DSP in `dsp.js` and AudioWorklet in `processor.js`. The standalone instruments and editors have their own page and audio graph. Keep audio assets and the worklet same-origin. Local files are decoded in the browser.
4. Keep the website portable between static hosts. Netlify assembles the public files and production metadata into `dist/` with the dependency-free [release build](deployment.md). Serve JavaScript modules with a JavaScript MIME type and use HTTPS in production.

## Visual direction

| Earlier brand guide | Current website direction |
| --- | --- |
| Forest teal `#244F4B` and ivory `#FAF7F0`. The logo example shows a musical note with a folded detail. | Forest green `#21483B` and warm cream `#F6F3E9`. The mark is a cream waveform in a rounded forest square beside the Patch Notes wordmark. |
| Clear, supportive language, DM Sans and Nunito Sans, consistent teaching covers and accurate music technology imagery. | Apply those principles to a restrained editorial site with generous spacing, strong type and diagrams drawn around signals, envelopes and channel controls. |

The November handoff governs the website. The October PDF is an internal reference for teaching materials. The supplied handoff has raster examples inside the PDF and no standalone logo masters. The website waveform is a provisional mark drawn for this stage from the November direction. Review it with the owner before using it as a master for other channels. Use it at native proportions with clear space, and keep its background and waveform distinct on both cream and forest surfaces. Use the site identity without registration or endorsement claims.

### Design tokens

| Token | Value | Use |
| --- | --- | --- |
| Forest | `#21483B` | Wordmark, headings, primary actions and dark studio surfaces |
| Warm cream | `#F6F3E9` | Main paper background and text on forest |
| Sage | `#D7E8D9` | Secondary surfaces and accents |
| Peach | `#F2C6A6` | Resource artwork accents |
| Yellow | `#F4D88A` | Resource artwork accents and focus on dark surfaces |
| Charcoal | `#263330` | Primary copy on light surfaces |
| Focus on light | `#9B6122` | Keyboard focus indicators on light surfaces |
| Card radius | `14px` | Resource and content cards |
| Display type | DM Sans, Arial, sans-serif | Headings and wordmark |
| Reading type | Nunito Sans, system-ui, sans-serif | Body text, teaching content and controls |

Forest on cream scores 9.21:1, charcoal on cream 11.83:1 and forest on sage 8.00:1. The light-surface focus colour scores 4.58:1 against cream. Use yellow for focus on forest, where it scores 7.32:1. Use dark text on the pastel surfaces and reserve subdued borders for decorative separation.

DM Sans and Nunito Sans are self-hosted Latin variable fonts from Google Fonts. Their SIL Open Font License texts are in `assets/fonts/`. The hero and resource-cover SVGs are decorative artwork inspired by signal displays. Use the studio’s labelled response graphs for teaching and interpretation.

Use a single page-width container, generous space between sections, and clear item groupings within each section. Use solid forest for the principal action on cream, an outlined treatment for secondary actions, and native controls for the studio. Keep resource covers consistent in ratio and framing. The title, age or teaching level, and resource type should be available as text beside the cover or on the cover itself.

## Catalogue

`products.js` houses the launch packs and planned subjects. Every product has a stable ID, category and format, overview, draft lesson sequence and outcomes, inclusions, requirements, FAQ and artwork records with alt text and captions. The homepage and catalogue link to the same product details. Category filters use the URL query so filtered links stay shareable on static hosts.

To prepare a pack for release, replace the concept covers and diagrams with approved covers and sample slides, confirm the lesson sequence and exact technical requirements, and add the approved Lesson 1 URL in `resource-access.js`. Set the hosted Payhip URL and price label only once approved. [Commerce and downloads](commerce-and-downloads.md) describes publication and delivery. Check that the free listing explains the distinction between Lesson 1 and the six-lesson pack, and that the purchase link offers the correct deliverable through the provider.

## Publishing scope

The site presents the two confirmed Music Technology teaching packs alongside the existing free materials and four labs. GCSE Music, Secondary Music and Primary Music are planned catalogue categories. The nine tools from the audio handoff are integrated in the [Virtual Studio](virtual-studio.md).

The public contact address and final privacy, licence, terms and returns wording need owner review. Enable commerce only after those are finalised and approved sample files, purchase links and any displayed prices are ready.

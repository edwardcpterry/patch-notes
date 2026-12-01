# Patch Notes brand and architecture

## Prototype audit

| Area | What works and can be reused | What this stage updates |
| --- | --- | --- |
| Site shell | The static page and section links are straightforward to serve and share. | Publisher-led home, shared navigation and footer, mobile disclosure navigation and clearer focus states. |
| Resources and knowledge hub | The content module, filter controls, resource reader, free Markdown downloads and article-to-lab links already work. | Consistent illustrated covers and stronger titles, levels and resource types. |
| Virtual Studio | Four labs share audio loading, output level, playback, bypass, parameter controls and visual responses. | Bring the surrounding interface into the brand system while keeping the established audio behaviour. |
| Deployment | Relative paths, native modules and the absence of a build dependency make the site portable. | Retain compatibility with GitHub Pages for the prototype and with commercial static hosting for future use. |

## Architecture

1. Use `index.html` for the shared shell and homepage. Keep the library, studio and hub at `#library`, `#studio` and `#hub` so existing links keep working.
2. Use `style.css` for the responsive layout, design tokens and shared components, and `assets/brand/` for site artwork and the waveform mark. Keep interactions in `site.js` and editable resources and articles in `content.js`.
3. Keep the Web Audio engine in `audio.js`, DSP in `dsp.js` and the AudioWorklet in `processor.js`. Keep audio assets and the worklet same-origin. Local files are decoded in the browser.
4. Serve the static files from the repository root with no build command. Ensure the deployment serves JavaScript modules with a JavaScript MIME type and uses HTTPS. A host migration does not require changing the application.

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

## Publishing scope

This stage serves the existing free materials and four labs. Primary, Secondary and GCSE Music remain expansion areas. The additional tool prototypes in the source handoff are reference material for later work. They are neither integrated into this release nor redistributed. Account features, checkout, paid teaching materials and download delivery are outside the current stage.

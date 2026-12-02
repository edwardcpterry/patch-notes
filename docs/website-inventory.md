# Website inventory

Patch Notes is an independent UK music education publisher founded by Ed Terry. The current catalogue serves Music Technology for secondary-school and sixth-form teaching. GCSE Music, Secondary Music and Primary Music are marked as planned.

## Pages

| Page | Route | Current features |
| --- | --- | --- |
| Home | `index.html` | Publisher introduction, featured Logic Pro packs, filterable free-resource cards and quick reader, Lesson 1 entries, opt-in EQ and dynamics demo, knowledge and about sections. |
| Teaching Resources | `teaching-resources.html` | Subject filters, two Music Technology pack cards and planned-category states. Links to free resources and pack details. |
| Synthesis in Logic Pro | `synthesis-in-logic-pro.html` | Inclusions, suggested curriculum, technical requirements, two illustrated previews, FAQs, sample and purchase status. |
| Mixing Fundamentals in Logic Pro | `mixing-fundamentals-in-logic-pro.html` | Same product structure, with mixing-specific content and artwork. |
| Free Resources | `free-resources.html` | All resources, teaching pack, individual lesson and Lesson 1 filters with result counts. Three teaching notes and two sample listings. |
| Shaping Sound | `resource-shaping-sound.html` | Three-lesson EQ and dynamics unit, contents, editable Markdown download. |
| EQ by Ear | `resource-eq-by-ear.html` | Guided EQ listening lesson, contents, editable Markdown download. |
| Taming Peaks | `resource-taming-peaks.html` | Compression and limiting lesson, contents, editable Markdown download. |
| Synthesis sample | `resource-sample-synthesis-in-logic-pro.html` | Lesson 1 versus full pack comparison, link to the full pack, pending download status. |
| Mixing sample | `resource-sample-mixing-fundamentals-in-logic-pro.html` | Lesson 1 versus full pack comparison, link to the full pack, pending download status. |
| Virtual Studio | `studio.html` | Directory linking the 13 tools below. A learning objective and classroom challenge accompany each tool. |
| Knowledge Hub | `knowledge-hub.html` | Four audio-processing guides with links to matching labs. |
| About | `about.html` | Publisher, founder and teaching approach. |
| Contact | `contact.html` | Routes to resource, studio and delivery help. Public address awaiting approval. |
| Site Information | `site-information.html` | Draft sections for privacy and audio files, resource licensing, digital delivery, terms, and returns and refunds. |

Earlier detail links through `product.html?pack=…`, `resource.html?resource=…` and `studio/lab.html?lab=…` are retained. The primary navigation uses the standalone paths.

## Virtual Studio

| Tool | Route | Teaching focus |
| --- | --- | --- |
| Synth Engine | `studio/tools/synth-engine.html` | Oscillators, filters, envelopes and modulation. |
| Drum Machine & Step Sequencer | `studio/tools/drum-machine.html` | Step patterns, tempo, swing, song arrangement and WAV export. |
| Sampler | `studio/tools/sampler.html` | Local audio import, trimming, looping, one-shot playback and pitch. |
| Piano Roll & Arrangement Editor | `studio/tools/piano-roll.html` | Pitch-and-time editing, note length, velocity and arrangement. |
| Advanced Mixing Desk | `studio/tools/advanced-mixer.html` | Channel balance, panning, processing, buses and shared effects. |
| Multitrack Audio Editor | `studio/tools/multitrack-editor.html` | Local clip import, recording with permission, edits, mixdown and WAV export. |
| Automation & Modulation Lab | `studio/tools/automation-lab.html` | Drawn automation and repeating modulation. |
| Effects Rack | `studio/tools/effects-rack.html` | Signal chain order, effect parameters and bypass. |
| Acoustics & Reverb Lab | `studio/tools/acoustics-reverb.html` | Direct sound, early reflections and reverberation. |
| EQ Lab | `studio/eq.html` | Frequency, gain and bandwidth with live response. |
| Compressor Lab | `studio/compressor.html` | Threshold, ratio and timing with a transfer curve. |
| Noise Gate Lab | `studio/gate.html` | Threshold, attenuation range and release. |
| Limiter Lab | `studio/limiter.html` | Input drive and sample-peak ceiling. |

Audio starts from a user action. Audio imports, microphone recordings and exports stay on the device. Microphone recording needs a supported browser, permission and HTTPS or localhost. Local file import is the fallback. See the [Studio guide](virtual-studio.md) for device checks.

## Pack specifications and publication status

| Item | Current site | Awaiting input |
| --- | --- | --- |
| Both Logic Pro packs | Each has six connected lessons, editable PowerPoint teaching materials, supporting teacher and student resources, and related interactive activities. Secondary and sixth form is the suggested level. | Confirm exact lesson titles and sequence, and supported Logic Pro versions and devices. The site labels curriculum and outcomes as suggested. |
| Synthesis in Logic Pro | Original audio demonstrations are included in the full pack. | Approved public cover and actual teaching-slide previews. |
| Mixing Fundamentals in Logic Pro | An original five-track mixing project and listening examples are included in the full pack. | Approved public cover and actual teaching-slide previews. |
| Lesson 1 samples | Both packs have sample pages. Both `freeSample` configuration entries are `null`. | Approve each ZIP, its licence, published contents list and download location. |
| Paid packs | Both `checkout` entries are `null`. The site shows purchasing as pending. | Confirm Payhip products, prices, checkout URLs and receipt and file delivery. Put the full pack archives in Payhip. |
| Contact and policies | Contact and Site Information are excluded from indexing while in draft. | Approve public contact, privacy, licence, delivery, site terms, returns and refunds details before sales open. |
| Public URL | `publicBaseURL` is `null`. The tracked pages and a branded sharing PNG are ready for a static host. | Confirm the public HTTPS URL and regenerate canonical, social and sitemap URLs. |

`downloads/free/` contains placement instructions. The three free teaching notes are generated as Markdown from `content.js`. The tracked assets include the original concept covers and educational preview plates. The preview links open the full-size SVGs, with visible captions and alternative text. The provisional waveform mark follows the latest supplied brand direction. Final artwork approval still needs the owner’s review.

## Maintenance map

| Change | Source |
| --- | --- |
| Categories, pack facts, suggested curriculum and artwork descriptions | [products.js](../products.js) |
| Free teaching notes and Knowledge Hub articles | [content.js](../content.js) |
| Public sample and verified Payhip links | [resource-access.js](../resource-access.js) and the [commerce guide](commerce-and-downloads.md) |
| Route names, generated pages and search metadata | [public-routes.js](../public-routes.js), [site-config.js](../site-config.js), [generator](../scripts/generate-public-pages.mjs) and the [search guide](search-and-sharing.md) |
| Site navigation and design | [shell.js](../shell.js), [style.css](../style.css), [brand guide](brand-and-architecture.md) and [artwork templates](product-artwork.md) |
| Studio listings, challenges and audio | [studio-tools.js](../studio-tools.js), [lab-panel.js](../lab-panel.js), [audio.js](../audio.js), [dsp.js](../dsp.js), [processor.js](../processor.js) and the individual tool pages |

Run `node scripts/generate-public-pages.mjs --check` after reviewing generated routes. Run the generator first when source data, templates or public URL settings change.

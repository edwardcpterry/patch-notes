# Pre-launch testing

**2 December 2026** · Patch Notes, `codex/brand-homepage`

The local review build covers the publisher pages, two Logic Pro teaching packs, three downloadable teaching notes, two pending Lesson 1 listings, four Knowledge Hub guides and the 13 Virtual Studio tools. The [website inventory](website-inventory.md) gives every route and the [owner checklist](launch-checklist.md) lists release approvals.

## Website and release checks

| Check | Result | Evidence |
| --- | --- | --- |
| Navigation and layout | Pass · automated | Chromium 156 exercised 28 canonical pages, 12 legacy URLs and five missing or invalid-detail states at 1440, 768, 390 and 320 px under a repository subpath. A separate root-path run exercised the same routes at 1440 and 390 px. The root homepage initially timed out under parallel load and passed on retry with the final release headers. The tests found no broken internal page links or fragments, missing asset requests or unexpected browser errors. |
| Accessibility and keyboard | Pass · automated scope | 100 axe-core 4.11.1 scans at desktop and mobile widths produced zero reported violations, including ten checks served with the final content policy. Checks covered headings and landmarks, colour contrast, input labelling, focused skip links and loading. The browser also exercised mobile menu Escape and focus return, web navigation, and tool controls via keyboard where applicable. This covers the tested states and rules. |
| Catalogue and product consistency | Pass · automated and site review | Home, Teaching Resources and product details use the shared product data. Both packs list six lessons and the teacher/student resources, distinguish their audio material, show proposed sequences, and label their concept previews. Chromium exercised the filters and URL state at 1440, 390 and 320 px. The three planned subjects showed empty states. Full-pack ZIP contents, software compatibility and final prices await owner verification. |
| Free resources | Pass · current and fixture | Browser filters, resource pages and all three genuine Markdown downloads worked. Both real Lesson 1 listings show the pending state and link to their full packs. An isolated browser fixture downloaded a sample ZIP and checked that a configured file for one pack leaves the other pending. |
| Paid-pack handoff | Pass · fixture | Both real product pages display purchasing as unavailable. In the isolated fixture, the configured product exposed the expected Payhip link and display price. The harness intercepted the handoff before it reached the provider. No card or customer data is collected by the site. |
| Rendered images and fonts | Pass · automated and visual | Browser checks found the local assets and both bundled font families. The screenshot review covered all 28 canonical pages at 1440 and 390 px. Product previews were loaded before capturing the full page. The [artwork guide](product-artwork.md) records which illustrations are awaiting approval. |
| Search metadata | Pass · fixture | A production build for the reserved domain `patch-notes.example.test` produced distinct metadata and matching canonical, Open Graph and sitemap URLs. The sitemap contains 24 indexable routes. The other seven HTML files carry page-level noindex directives, including legacy templates, draft information and pending samples. The branded social PNG is 1200 × 630. The review build adds a site-wide noindex response header. |
| Production build and isolation | Pass · automated | Checked-in HTML and metadata regeneration check, JS syntax, TOML parsing and diff checks passed. The build rejected a missing HTTPS base, an HTTP base and an existing unrelated output directory. It assembled public files without source documentation or archives. Generated header tests served the real content policy and verified Chromium could load all Studio routes at the root and under a subpath. |
| Local loading behaviour | Pass · measured | Initial desktop load was about 138 KiB of encoded response bodies across 16 HTTP requests for Home, 120 KiB across 13 for the Synthesis product and 104 KiB across 15 for Virtual Studio. These are local observations before forcing below-fold images to load. The homepage loaded no audio engine at rest. Browser observations showed zero unexpected audio starts and zero outbound requests on the audited routes. |
| Approved Lesson 1 and paid ZIPs | Blocked | Both sample ZIPs and full packs are awaiting approval and upload. Their contents, Logic Pro projects, software compatibility and real download access need a separate release check. |
| Live Payhip, receipts and delivery | Blocked | The owner still needs to configure both verified products, prices and tax settings. Test authorised download access, the receipt and the correct archive with the approved setup. |
| Production Netlify, DNS and social crawlers | Not tested | No production account or domain participated. Test HTTPS, redirect behaviour, response headers, sitemap fetch and a shared link after approving the domain and deploying. |
| Physical iPad and Mac | Not tested | Test Safari, iPad portrait and landscape, touch editing, a real microphone and audio-device permissions, local file import and saving exports. Check VoiceOver and keyboard/zoom with [the launch checklist](launch-checklist.md). |
| Live performance | Not tested | Local resource measurements exclude Netlify CDN, production compression, field performance and school network policy. |

## Virtual Studio browser checks

The Chromium runs used built files from `dist/`. Audio tests exercised real Web Audio signals or decoded exports where described. This measures core behaviour with generated audio and fixtures. Physical speaker output, device permissions and assistive technology remain device checks.

| Tool | Result | Exercised workflows |
| --- | --- | --- |
| Synth Engine | Pass | Held notes, presets, live cutoff and envelope changes, graph updates, keyboard audition, touch octave scrolling and Stop All. |
| Drum Machine & Step Sequencer | Pass | Step editing, keyboard navigation, pattern and song section, live tempo and swing, measured silence on Stop, and a non-silent WAV. |
| Sampler | Pass | Local WAV import and invalid file handling, trim, reverse, live pitch and cutoff, filter bypass, looping, one-shot, touch or keyboard audition and Stop. |
| Piano Roll & Arrangement Editor | Pass | Region select, add, duplicate and delete, note editing, quantise, scroll mode, live tempo and Stop. |
| Advanced Mixing Desk | Pass | Channel EQ, pan, sends and faders, mute/solo, group buses, compression, A/B snapshots, meter response, and clearing the effects tail on Stop. |
| Multitrack Audio Editor | Pass | WAV import, split/duplicate, normalise/reverse, fades, gain, crossfade, track controls and Stop. Non-silent stereo 48 kHz WAV export. Simulated microphone allow and deny, and capture stream release. |
| Automation & Modulation Lab | Pass | Point editing by pointer and keyboard, live LFO and volume changes, source switching, measured playback and cancellation of a pending start. |
| Effects Rack | Pass | Live effect and tempo changes, bypass, touch and keyboard order changes, measured audio, Reset, scheduling and tail cancellation on Stop. |
| Acoustics & Reverb Lab | Pass | Impulse and music demos, live decay, damping, pre-delay and mix, source switching and stopping a long measured tail. |
| EQ, compressor, gate and limiter | Pass | Each direct route opened and processed built-in demo and imported WAV audio. Parameters, graph changes, bypass and Stop were exercised. |

The current WAV export controls are in the Drum Machine and Multitrack Audio Editor. See the [Studio guide](virtual-studio.md) for individual tool features and device checks.

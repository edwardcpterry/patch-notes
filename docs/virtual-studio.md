# Virtual Studio

`studio.html` links to nine self-contained tool pages and four EQ and dynamics lab views. Each of the nine pages keeps its supplied CSS, DOM and browser audio engine in a separate document. The shared `studio/tool-page.js` adds navigation and the classroom guide. Edit descriptions, learning objectives and classroom challenges in `studio-tools.js`.

The EQ, compressor, noise gate and limiter share `lab-panel.js` and the original DSP. The homepage demo stays available at `index.html#studio`. The dedicated links open `studio/eq.html`, `studio/compressor.html`, `studio/gate.html` and `studio/limiter.html` with the same controls and engine. Previous `studio/lab.html?lab=` links are also supported.

## Features and browser checks

| Tool | Desktop and touch-viewport Chromium checks |
| --- | --- |
| Synth Engine | Hold a note on the on-screen keyboard, load a preset, change filter and envelope controls during playback, and stop a long release with Stop All. |
| Drum Machine & Step Sequencer | Edit a 32-step pattern, add an arrangement section, change tempo and swing during playback, stop and export a non-silent WAV. |
| Sampler | Import a local WAV, trim, reverse, change pitch and cutoff during playback, compare filter bypass, check loop and one-shot playback, then stop. |
| Piano Roll & Arrangement Editor | Select, add, duplicate and delete regions, add a note, quantise, switch to scroll mode, change tempo during playback and stop. |
| Advanced Mixing Desk | Adjust channel EQ, pan, sends, group buses and master compression. Compare snapshots, verify meters, and stop the demo and its ambience tail. |
| Multitrack Audio Editor | Import a WAV, select, split and duplicate clips, apply normalisation, reverse, fades, gain and crossfade, mix and stop. Export a non-silent stereo WAV and test recording and failure with simulated microphone inputs. |
| Automation & Modulation Lab | Edit points with pointer and keyboard, change LFO and volume during playback, switch sources and stop, including cancelling a pending start. |
| Effects Rack | Reorder effects with touch and keyboard, change parameters live, compare bypass and verify that Stop clears output before restart. |
| Acoustics & Reverb Lab | Play a synthetic impulse and a demo, change decay, damping, pre-delay and mix live, and stop a long tail. |
| EQ, compressor, noise gate and limiter | Open each direct link, start audio, adjust a parameter and verify graph changes, compare bypass and stop. |

The supplied export controls produce WAV files in Drum Machine and Multitrack Audio Editor. The other supplied tools use on-page graphs and displays.

## Physical iPad checks

A touch viewport in Chromium exercises touch controls and layout. Run these checks in Safari on a physical iPad to verify Web Audio, file handling and permissions:

1. Open the studio over HTTPS. Rotate between portrait and landscape and try sliders, the on-screen keyboards, grids and Scroll mode.
2. Start and stop each tool twice, including while delay, reverb and release tails are audible. Reopen a page after switching tabs to check playback begins from a new interaction.
3. Import a local WAV in the Sampler and Multitrack Editor. Export WAVs in the Drum Machine and Multitrack Editor, then open the saved files from Files.
4. Try microphone recording in the Multitrack Editor with permission allowed and denied. Recording depends on Safari, device permissions and school settings. Local audio import is the fallback.


## EQ and dynamics implementation

- **EQ** uses one Web Audio peaking biquad. The plotted response uses the same digital filter equation.
- **Compressor** uses a linked peak detector, hard-knee dBFS transfer and exponential gain smoothing. Attack and release act on gain.
- **Noise gate** uses linked peak detection, a 12 ms hold and a configurable attenuation range. Attack opens the gate and release closes it.
- **Limiter** uses instantaneous sample-peak reduction with smoothed gain recovery. Its ceiling applies to samples before the separate listening volume control. It has no lookahead or oversampled true-peak detection. High drive can introduce audible distortion.

The graphs show filter response or steady-state transfer curves. The limiter graph takes its input after drive. Bypass routes around the processor and its drive while leaving listening volume in the signal path. Demo loops are synthesised in the browser. Uploaded audio is decoded locally and held in memory. Supported formats depend on the browser. Use mono or stereo audio for the most predictable comparison.

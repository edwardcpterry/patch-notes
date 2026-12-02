import {studioLabURL} from './public-routes.js';

export const studioGroups = [
  {id: 'create', title: 'Create and arrange'},
  {id: 'mix', title: 'Edit, mix and shape sound'},
  {id: 'labs', title: 'EQ and dynamics labs'},
];

export const studioTools = [
  {
    id: 'synth-engine', group: 'create', title: 'Synth Engine',
    description: 'Build a patch with oscillators, filters, envelopes and modulation.',
    objective: 'Hear how the source waveform and the signal path affect tone and articulation.',
    challenge: 'Use one waveform to make a short pluck and a sustained pad. Compare the envelopes at the same pitch and listening level.',
  },
  {
    id: 'drum-machine', group: 'create', title: 'Drum Machine & Step Sequencer',
    description: 'Programme drum patterns, combine them into a song and export audio.',
    objective: 'Connect step position, tempo and swing to how a rhythm feels.',
    challenge: 'Make a two-bar beat. Hold the tempo and pattern constant while you compare straight and swung playback.',
  },
  {
    id: 'sampler', group: 'create', title: 'Sampler',
    description: 'Load a sound, trim or loop it, then play it at different pitches.',
    objective: 'Distinguish changes to the sample region from changes to playback speed and pitch.',
    challenge: 'Start with a short recording. Find a stable loop, then compare the same region an octave apart.',
  },
  {
    id: 'piano-roll', group: 'create', title: 'Piano Roll & Arrangement Editor',
    description: 'Place notes on a pitch-and-time grid and shape a phrase across the arrangement.',
    objective: 'Use timing, note length and velocity to make deliberate musical choices.',
    challenge: 'Write a short melody, then make a second version with the same pitches. Change the lengths and velocities to make the phrasing distinct.',
  },
  {
    id: 'advanced-mixer', group: 'mix', title: 'Advanced Mixing Desk',
    description: 'Balance channels and compare how pan, processing and shared effects change the mix.',
    objective: 'Use the signal path and meters to connect each mix adjustment to an audible result.',
    challenge: 'Build a balance using levels and pan. Change one channel’s processing, then compare the two versions at a similar listening level.',
  },
  {
    id: 'multitrack-editor', group: 'mix', title: 'Multitrack Audio Editor',
    description: 'Import, arrange and edit audio clips on a shared timeline, then render a WAV mixdown.',
    objective: 'Relate clip position and edits to how overlapping sounds fit together.',
    challenge: 'Import two short clips, adjust their placement and balance, then export a short mix. Listen back for the transition between them.',
    microphone: 'Recording needs HTTPS or localhost, a supported browser and microphone permission. If recording is unavailable or blocked by school settings, import an existing audio file.',
  },
  {
    id: 'automation-lab', group: 'mix', title: 'Automation & Modulation Lab',
    description: 'Draw changes over time and compare them with repeating modulation.',
    objective: 'Distinguish a deliberately drawn automation movement from a repeating LFO.',
    challenge: 'Make a filter open gradually using automation, then compare that movement with a repeating sweep. Explain when you would use each.',
  },
  {
    id: 'effects-rack', group: 'mix', title: 'Effects Rack',
    description: 'Build an effects chain and compare different processing orders and settings.',
    objective: 'Explain why changing the order of processors changes what each one receives.',
    challenge: 'Choose two effects and compare the result when their order is reversed. Keep the source and final listening level consistent.',
  },
  {
    id: 'acoustics-reverb', group: 'mix', title: 'Acoustics & Reverb Lab',
    description: 'Compare the direct sound, early reflections and reverberation.',
    objective: 'Hear how reverb timing and level affect the impression of space.',
    challenge: 'Use the same source to create the impression of two contrasting spaces. Describe which settings made the difference.',
  },
  {
    id: 'eq', group: 'labs', title: 'EQ Lab',
    description: 'Boost or cut a frequency band and see the response change.',
    objective: 'Connect centre frequency, gain and bandwidth to what you hear.',
    challenge: 'Create a narrow boost, then make it wider. Use bypass to compare how much of the sound changes around the centre frequency.',
  },
  {
    id: 'compressor', group: 'labs', title: 'Compressor Lab',
    description: 'Shape peaks with threshold, ratio, attack and release.',
    objective: 'Link the transfer curve and timing controls to changes in level and transient shape.',
    challenge: 'Keep threshold and ratio fixed. Compare a fast attack with a slower one on the same beat and explain the difference.',
  },
  {
    id: 'gate', group: 'labs', title: 'Noise Gate Lab',
    description: 'Attenuate quieter passages while preserving louder material.',
    objective: 'Use threshold, range and release to distinguish wanted sound from quieter material.',
    challenge: 'Set a threshold that reduces noise between hits, then adjust release to preserve the decay you want to hear.',
  },
  {
    id: 'limiter', group: 'labs', title: 'Limiter Lab',
    description: 'Increase input drive and control the maximum sample level.',
    objective: 'Hear and see how a fixed sample ceiling responds as input level rises.',
    challenge: 'Set a ceiling and increase drive in steps. Use bypass at a safe listening level and listen for when the sound starts to lose punch.',
  },
];

export function studioToolURL(tool) {
  return tool.group === 'labs' ? studioLabURL(tool.id) : 'studio/tools/' + tool.id + '.html';
}

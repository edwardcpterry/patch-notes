export const categories = [
  { id: 'music-technology', name: 'Music Technology', planned: false },
  { id: 'gcse-music', name: 'GCSE Music', planned: true },
  { id: 'secondary', name: 'Secondary Music', planned: true },
  { id: 'primary', name: 'Primary Music', planned: true },
];

export const productFormats = {
  pack: 'Teaching pack',
  lesson: 'Individual lesson',
  bundle: 'Bundle',
};

export const products = [
  {
    id: 'synthesis-in-logic-pro',
    title: 'Synthesis in Logic Pro',
    category: 'music-technology',
    format: 'pack',
    sampleTitle: 'Free Lesson 1 sample',
    age: 'Suggested for secondary and sixth form',
    summary: 'Six connected lessons on building and shaping sounds in Logic Pro, with original audio demonstrations.',
    description: 'Teach how a synthesiser generates and shapes sound through listening, comparison and practical work in Logic Pro. Use the editable teaching materials and original audio demonstrations to connect what students hear with the settings they change.',
    outcomes: [
      'Compare the sound of common oscillator waveforms.',
      'Explain how filter cutoff and resonance change a sound.',
      'Shape how a note begins, sustains and ends using an amplitude envelope.',
      'Build a simple patch and explain its main settings.',
    ],
    lessons: [
      { title: 'Meet the synthesiser', description: 'Listen to contrasting patches and trace the main stages that shape a synthesised sound.' },
      { title: 'Oscillators and waveforms', description: 'Compare a small set of waveforms at the same pitch, then describe their different tones.' },
      { title: 'Filters and tone', description: 'Sweep a low-pass filter over a harmonically rich sound and listen for the effect of cutoff and resonance.' },
      { title: 'Envelopes and articulation', description: 'Adjust attack, decay, sustain and release to make short and sustained versions of the same sound.' },
      { title: 'Modulation and movement', description: 'Use a low-frequency oscillator to introduce a steady movement, then compare changes to rate and depth.' },
      { title: 'Design and explain a patch', description: 'Create a patch for a musical purpose and make a short comparison with the starting sound.' },
    ],
    included: [
      'Six connected lessons',
      'Editable PowerPoint teaching materials',
      'Supporting resources for teachers and students',
      'Original audio demonstrations',
      'Related interactive activities',
    ],
    requirements: ['Logic Pro. Supported versions and device compatibility are pending confirmation', 'Headphones or classroom playback', 'PowerPoint or compatible software to edit slides', 'Basic familiarity with playing or entering MIDI notes'],
    faqs: [
      { question: 'Who is the pack aimed at?', answer: 'Secondary and sixth-form learners beginning to explore synthesis are the suggested audience.' },
      { question: 'Does the pack include audio for listening activities?', answer: 'Yes. The full pack includes original audio demonstrations alongside the teaching materials.' },
    ],
    cover: {
      src: 'assets/products/synthesis-cover.svg',
      alt: 'Synthesis in Logic Pro cover concept showing a waveform against a sage technical grid',
      caption: 'Cover concept pending final artwork approval.',
    },
    previews: [
      {
        src: 'assets/products/synthesis-signal-path.svg',
        alt: 'Subtractive synthesis diagram showing audio from oscillator to filter to amplifier',
        caption: 'Illustrative preview · Subtractive signal path. Final teaching slides are pending approval.',
      },
      {
        src: 'assets/products/synthesis-envelope.svg',
        alt: 'Amplitude envelope rising during attack, falling during decay, holding at sustain and falling to zero after note off',
        caption: 'Illustrative preview · The ADSR envelope. Final teaching slides are pending approval.',
      },
    ],
  },
  {
    id: 'mixing-fundamentals-in-logic-pro',
    title: 'Mixing Fundamentals in Logic Pro',
    category: 'music-technology',
    format: 'pack',
    sampleTitle: 'Free Lesson 1 sample',
    age: 'Suggested for secondary and sixth form',
    summary: 'Six connected lessons on mixing in Logic Pro, with an original five-track project and listening examples.',
    description: 'Give learners a practical context for making decisions about balance, tone and dynamics in a mix. Teach the unit around an original five-track project and listening examples, with editable materials to support the practical work.',
    outcomes: [
      'Set levels with room for peaks and build a balance using faders.',
      'Use EQ to address a specific issue you can hear in a mix.',
      'Explain how threshold and ratio affect compression.',
      'Compare changes at similar listening levels and justify a mixing decision.',
    ],
    lessons: [
      { title: 'Listen before mixing', description: 'Set a listening goal and identify which parts of a project need attention.' },
      { title: 'Set levels and leave headroom', description: 'Read the meters, spot high peaks and set workable levels before processing.' },
      { title: 'Build a balance with faders', description: 'Establish the relative levels of the parts and use panning to make deliberate placement choices.' },
      { title: 'EQ in context', description: 'Hear how a change to one track affects the blend, then use bypass to check whether it helps.' },
      { title: 'Control dynamics', description: 'Compare compression settings on one source and hear the effect of threshold, ratio and timing.' },
      { title: 'Compare and refine a mix', description: 'Match the listening level of two versions and describe what improved against the original aim.' },
    ],
    included: [
      'Six connected lessons',
      'Editable PowerPoint teaching materials',
      'Supporting resources for teachers and students',
      'Original five-track mixing project and listening examples',
      'Related interactive activities',
    ],
    requirements: ['Logic Pro. Supported versions and device compatibility are pending confirmation', 'Headphones or suitable monitors', 'PowerPoint or compatible software to edit slides', 'Basic familiarity with audio tracks and playback'],
    faqs: [
      { question: 'What should learners know first?', answer: 'Familiarity with opening a Logic Pro project and playing audio tracks is a suggested starting point.' },
      { question: 'Does the pack include a project to mix?', answer: 'Yes. The full pack includes an original five-track mixing project and listening examples.' },
    ],
    cover: {
      src: 'assets/products/mixing-cover.svg',
      alt: 'Mixing Fundamentals in Logic Pro cover concept showing five channel faders against a warm technical grid',
      caption: 'Cover concept pending final artwork approval.',
    },
    previews: [
      {
        src: 'assets/products/mixing-headroom.svg',
        alt: 'Two digital peak meters showing a signal below full scale and a signal hitting full scale',
        caption: 'Illustrative preview · Peak levels and headroom. Final teaching slides are pending approval.',
      },
      {
        src: 'assets/products/mixing-compression.svg',
        alt: 'A compression transfer curve follows the uncompressed level up to threshold before rising at a shallower angle',
        caption: 'Illustrative preview · Reading a compression curve. Final teaching slides are pending approval.',
      },
    ],
  },
];

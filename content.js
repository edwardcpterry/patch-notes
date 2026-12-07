export const resources = [
  {
    id:"keep-the-beat", type:'lesson', classroomStage:'primary', title:"Keep the Beat",
    duration:"30 min", level:"Years 3–4 · ages 7–9", art:'curves',
    description:"Build a drum pattern in Chrome Music Lab, then take out one hit and keep tapping through the gap.",
    sections:[
      ['In the classroom',"Keep a steady pulse and leave a planned gap in a repeating rhythm."],
      ['In the download','Editable slides, an A4 pupil sheet and a teacher guide. The download includes two original audio examples and a no-screen alternative.']
    ]
  },
  {
    id:"draw-a-tune", type:'lesson', classroomStage:'primary', title:"Draw a Tune",
    duration:"35 min", level:"Years 3–4 · ages 7–9", art:'curves',
    description:"Use three neighbouring rows in Song Maker to draw a little tune and change its shape.",
    sections:[
      ['In the classroom',"Use three pitches to make a short melody and describe its direction."],
      ['In the download','Editable slides, an A4 pupil sheet and a teacher guide. The download includes two original audio examples and a no-screen alternative.']
    ]
  },
  {
    id:"question-and-answer", type:'lesson', classroomStage:'primary', title:"Question and Answer",
    duration:"40 min", level:"Years 5–6 · ages 9–11", art:'curves',
    description:"Write a two-bar musical question, copy its start and change the end to make an answer.",
    sections:[
      ['In the classroom',"Compose two related phrases and explain how ending on a different pitch changes the effect."],
      ['In the download','Editable slides, an A4 pupil sheet and a teacher guide. The download includes two original audio examples and a no-screen alternative.']
    ]
  },
  {
    id:'make-the-groove-move', type:'lesson', title:'Make the Groove Move', duration:'45 min',
    level:'Ages 11–14', art:'curves',
    description:'Make a drum pattern and test how one change affects the groove.',
    sections:[
      ['In the classroom','Pupils build a short beat with the Patch Notes Drum Machine, try one change and compare it with the original.'],
      ['In the download','Editable slides, a printable pupil sheet, a teacher guide with model answers and an offline copy of the tool. No account or DAW needed.']
    ]
  },
  {
    id:'a-hook-in-four-bars', type:'lesson', title:'A Hook in Four Bars', duration:'45 min',
    level:'Ages 11–14', art:'curves',
    description:'Use the piano roll to write a short motif, then repeat and vary it.',
    sections:[
      ['In the classroom','Pupils place notes on the piano roll, listen back and build a four-bar hook by repeating and varying a motif.'],
      ['In the download','Editable slides, a printable pupil sheet, a teacher guide with model answers and an offline copy of the tool. No account or DAW needed.']
    ]
  },
  {
    id:'shaping-sound', type:'pack', title:'Shaping Sound', duration:'3 × 50 min',
    level:'Secondary and sixth form',
    description:'A three-lesson unit on EQ, dynamics and making informed mix decisions.',
    sections:[
      ['Unit overview','By the end of the unit, students can describe the effect of EQ and dynamics by ear, choose a processor for a specific mix problem and justify their settings. Use headphones, one browser per pair and the studio demos. Set a comfortable listening level before playback.'],
      ['Lesson 1 · Frequency and EQ (50 min)','Starter (5 min): list three sounds with different pitches. Model (10 min): sweep a narrow EQ boost and ask students to describe what becomes prominent. Practice (20 min): pairs compare low, mid and high boosts using bypass after each move. Apply (10 min): each pair tames a harsh sound and records their settings. Exit ticket (5 min): explain why cutting one band changes tone without changing pitch.'],
      ['Lesson 2 · Dynamics and compression (50 min)','Starter (5 min): compare a loud and quiet drum hit. Model (10 min): set a low threshold and raise the ratio while students observe the transfer curve. Practice (20 min): use identical threshold and ratio settings to compare 2 ms and 60 ms attacks. Apply (10 min): select a setting that preserves the attack, then explain the trade-off. Exit ticket (5 min): predict the output of a −12 dBFS input at a −24 dBFS threshold and 4:1 ratio.'],
      ['Lesson 3 · Gates, limiters and evaluation (50 min)','Starter (5 min): identify background noise during pauses in the gate demo. Model (10 min): move the gate threshold until quiet passages drop, then show the limiter ceiling on the limiter demo. Practice (20 min): learners tune the gate to preserve a tail and choose a limiter setting that avoids excessive flattening. Apply (10 min): choose a processor for room noise between hits and another for sample peaks. Exit ticket (5 min): explain a situation where each would be a poor choice.'],
      ['Student worksheet','For each trial write down the processor, settings, what changed in the graph, what you heard and why your next adjustment makes sense. In the final comparison, use bypass and match listening levels as closely as possible.'],
      ['Assessment and differentiation','A secure response links a specific setting to a graph feature and an audible difference. At 4:1, an input 12 dB above threshold becomes 3 dB above threshold, so the answer is −21 dBFS in steady state. Provide vocabulary prompts such as bright, dull, transient and tail. Extension: predict how increasing Q changes the sound either side of the selected frequency.']
    ]
  },
  {
    id:'eq-by-ear',type:'lesson',title:'EQ by Ear',duration:'45 min',
    level:'Ages 14–18',art:'eq',
    description:'Build confidence with frequency, gain and Q through guided listening.',
    sections:[
      ['Learning objective','Identify three frequency regions by ear and use one peaking EQ band to make a deliberate tonal change. Prepare headphones and open the EQ lab.'],
      ['Starter and model (15 min)','Listen to the untreated studio demo. Ask students to pick out bass, chord and percussion. Set gain to +9 dB and Q to 2. Compare 80 Hz, 850 Hz and 6 kHz, using bypass after each setting. Name the musical element that changes most each time.'],
      ['Paired investigation (20 min)','Partner A chooses a band. Partner B describes the change without looking, then checks the graph. Repeat with cuts and exchange roles. Compare Q 0.5 and Q 5 with frequency and gain held constant.'],
      ['Plenary (10 min)','Choose one setting to soften brightness while keeping the low end clear. Write down frequency, gain and Q and explain the choice. A good response identifies the affected region and describes how a negative gain changes it.']
    ]
  },
  {
    id:'taming-peaks',type:'lesson',title:'Taming Peaks',duration:'50 min',
    level:'Ages 14–18',art:'peaks',
    description:'Compare compression and limiting with the same drum loop.',
    sections:[
      ['Learning objective','Use a transfer curve to distinguish a compressor ratio from a limiter ceiling and describe how each affects drum peaks.'],
      ['Model (15 min)','Play the compressor demo. Set threshold to −24 dBFS and compare ratios of 1:1 and 4:1. Use −12 dBFS as a worked input. Output is −12 dBFS at 1:1 and −21 dBFS at 4:1 in steady state.'],
      ['Investigation (25 min)','Keep the compressor threshold and ratio fixed while comparing 2 ms and 60 ms attacks. Record which keeps more of the drum onset. Open the limiter lab, set drive to +6 dB, and compare −3 and −12 dBFS ceilings against bypass. Match listening levels as closely as possible and describe the changes.'],
      ['Assessment (10 min)','Explain why a limiter can hold sample peaks to a ceiling while this compressor can let short peaks through. Extension: compare two limiter release settings and note any change in the recovery after strong hits.']
    ]
  }
];

export const articles = [
  {title:'What does an equaliser change?', lab:'eq', text:['An equaliser changes the level of selected frequencies. A peaking band boosts or cuts around its centre frequency. Higher Q concentrates the change around the centre, while lower Q affects a wider region.','Start with a moderate boost and sweep the frequency to identify a sound. Then compare with bypass and try a cut if that region is too prominent.']},
  {title:'Threshold, ratio, attack and release',lab:'compressor',text:['A compressor reduces the level of signals above its threshold. At 4:1, each additional 4 dB above threshold becomes 1 dB of output increase once the gain settles.','Attack controls how quickly gain reduction builds. Release controls how quickly gain recovers. Compare fast and slow attack on the same drum loop.']},
  {title:'When should you use a noise gate?',lab:'gate',text:['A gate attenuates signals below a threshold by a configured range. It can reduce noise in pauses but cannot remove noise underneath a sound that has opened the gate.','Set the threshold above the unwanted noise and below the notes you want to keep. If tails sound clipped, try a lower threshold or a longer release.']},
  {title:'What a limiter ceiling actually means',lab:'limiter',text:['A sample-peak limiter caps the amplitude of individual samples. Inter-sample peaks can still exceed that ceiling once a signal is reconstructed. A true-peak limiter estimates those peaks with oversampling.','Increase input drive with the ceiling held constant. Peaks hit the ceiling more often, and too much drive can make the loop sound flatter or distorted.']}
];

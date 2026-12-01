import {linear} from './dsp.js';

export const labs = {
  eq: {
    title:'Equaliser', description:'Boost or cut a band and change how broadly it affects neighbouring frequencies.',
    caption:'Frequency response · Hz horizontally, gain in dB vertically.',
    controls:[['frequency','Frequency',40,12000,1,850,' Hz'],['gain','Gain',-18,18,.5,9,' dB'],['q','Bandwidth (Q)',.3,8,.1,1,'']]
  },
  compressor:{
    title:'Compressor',description:'Reduce peaks above a threshold and hear how attack and release change the punch of the beat.',
    caption:'Steady-state transfer curve · input and output levels in dBFS. The dashed line shows unity gain.',
    controls:[['threshold','Threshold',-48,0,1,-23,' dBFS'],['ratio','Ratio',1,16,.5,4,':1'],['attack','Attack',1,100,1,12,' ms'],['release','Release',10,800,5,150,' ms']]
  },
  gate:{
    title:'Noise gate',description:'Turn down quieter passages. Listen for the noise between hits and what happens to their tails.',
    caption:'Steady-state transfer curve · below threshold, the range control determines attenuation.',
    controls:[['threshold','Threshold',-65,0,1,-34,' dBFS'],['range','Range',0,80,1,32,' dB'],['attack','Attack',1,100,1,4,' ms'],['release','Release',10,750,5,90,' ms']]
  },
  limiter:{
    title:'Limiter',description:'Set a sample-peak ceiling, then drive the input to hear how the limiter controls the highest peaks.',
    caption:'Steady-state transfer curve after input drive · the ceiling caps sample peaks.',
    controls:[['threshold','Ceiling',-30,0,.5,-8,' dBFS'],['drive','Input drive',0,18,.5,7,' dB'],['release','Release',10,500,5,65,' ms']]
  }
};

function demoBuffer(context, mode) {
  const rate = context.sampleRate;
  const duration = 4;
  const buffer = context.createBuffer(1, duration * rate, rate);
  const samples = buffer.getChannelData(0);
  let seed = 21;
  for (let i = 0; i < samples.length; i++) {
    const time = i / rate;
    const beat = Math.floor(time / .5);
    const phase = time % .5;
    const hat = time % .25;
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const noise = seed / 2147483648 - 1;
    const kick = Math.sin(2 * Math.PI * (48 * phase + 4 * (1 - Math.exp(-32 * phase)))) * Math.exp(-19 * phase);
    const bass = Math.sin(2 * Math.PI * [65.4, 65.4, 77.8, 58.3][beat % 4] * phase) * Math.exp(-6 * phase);
    const snare = beat % 2 ? noise * Math.exp(-25 * phase) : 0;
    const chord = (Math.sin(2 * Math.PI * 261.6 * phase) + Math.sin(2 * Math.PI * 830.6 * phase)) * Math.exp(-9 * phase);
    const hit = (kick * .49 + bass * .19 + snare * .38 + chord * .13) * Math.min(1, phase * 250);
    const signal = mode === 'gate' && beat % 2 ? hit * .08 : hit;
    samples[i] = signal + noise * (mode === 'gate' ? .023 : .004) + noise * .08 * Math.exp(-66 * hat);
  }
  return buffer;
}

export class StudioAudio {
  async initialise() {
    if (this.ready) return this.ready;
    this.context ??= new AudioContext();
    this.ready = this.context.audioWorklet.addModule(new URL('./processor.js', import.meta.url)).catch(error => {
      this.ready = null;
      throw error;
    });
    return this.ready;
  }

  async decode(file) {
    this.context ??= new AudioContext();
    return this.context.decodeAudioData(await file.arrayBuffer());
  }

  async start(mode, values, buffer, bypass, volume) {
    this.stop();
    const ready = this.initialise();
    await Promise.all([ready, this.context.resume()]);
    const context = this.context;
    this.source = context.createBufferSource();
    this.source.buffer = buffer ?? demoBuffer(context, mode);
    this.source.loop = true;
    this.wet = context.createGain();
    this.dry = context.createGain();
    this.dry.gain.value = +bypass;
    this.wet.gain.value = +!bypass;
    this.output = context.createGain();
    this.output.gain.value = volume;
    this.source.connect(this.dry).connect(this.output);
    if (mode === 'eq') {
      this.effect = context.createBiquadFilter();
      this.effect.type = 'peaking';
      this.source.connect(this.effect);
    } else {
      this.drive = context.createGain();
      this.effect = new AudioWorkletNode(context, 'patch-dynamics', {
        processorOptions: this.settings(mode, values)
      });
      this.source.connect(this.drive).connect(this.effect);
    }
    this.effect.connect(this.wet).connect(this.output);
    this.output.connect(context.destination);
    this.update(mode, values);
    this.source.start();
  }

  settings(mode, values) {
    return {mode, ratio: 1, range: 0, attack: 1, ...values};
  }

  update(mode, values) {
    if (!this.source) return;
    if (mode === 'eq') {
      this.effect.frequency.value = Math.min(values.frequency, this.context.sampleRate / 2);
      this.effect.gain.value = values.gain;
      this.effect.Q.value = values.q;
    } else {
      this.drive.gain.value = linear(values.drive ?? 0);
      this.effect.port.postMessage(this.settings(mode, values));
    }
  }

  bypass(enabled) {
    if (!this.source) return;
    const now = this.context.currentTime;
    this.wet.gain.setTargetAtTime(+!enabled, now, .008);
    this.dry.gain.setTargetAtTime(+enabled, now, .008);
  }

  volume(value) {
    if (this.source) this.output.gain.setTargetAtTime(value, this.context.currentTime, .01);
  }

  stop() {
    if (!this.source) return;
    this.source.stop();
    for (const node of [this.source, this.effect, this.drive, this.wet, this.dry, this.output]) node?.disconnect();
    this.source = null;
    this.drive = null;
  }
}

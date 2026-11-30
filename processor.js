import {Dynamics} from './dsp.js';

class PatchDynamics extends AudioWorkletProcessor {
  constructor(options) {
    super();
    this.dynamics = new Dynamics(sampleRate);
    this.dynamics.configure(options.processorOptions);
    this.port.onmessage = event => this.dynamics.configure(event.data);
  }

  process(inputs, outputs) {
    const input = inputs[0];
    const output = outputs[0];
    if (!input.length) return true;
    for (let frame = 0; frame < output[0].length; frame++) {
      let peak = 0;
      for (const channel of input) peak = Math.max(peak, Math.abs(channel[frame]));
      const gain = this.dynamics.step(peak);
      for (let channel = 0; channel < output.length; channel++) {
        output[channel][frame] = (input[channel]?.[frame] ?? 0) * gain;
      }
    }
    return true;
  }
}

registerProcessor('patch-dynamics', PatchDynamics);

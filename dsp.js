// Gain curves use dBFS. Stereo channels share a peak detector.
export const db = amplitude => 20 * Math.log10(Math.max(amplitude, 1e-12));
export const linear = decibels => 10 ** (decibels / 20);

export function targetGain(mode, level, threshold, ratio, range) {
  if (mode === 'gate') return level < threshold ? -range : 0;
  const excess = Math.max(0, level - threshold);
  return mode === 'limiter' ? -excess : -excess * (1 - 1 / ratio);
}

export class Dynamics {
  constructor(rate) {
    this.rate = rate;
    this.gain = 1;
    this.hold = 0;
  }

  configure({mode, threshold, ratio, range, attack, release}) {
    Object.assign(this, {mode, threshold, ratio, range});
    this.attack = mode === 'limiter' ? 0 : Math.exp(-1000 / (attack * this.rate));
    this.release = Math.exp(-1000 / (release * this.rate));
    this.floor = linear(-range);
    this.ceiling = linear(threshold);
  }

  step(peak) {
    let target;
    if (this.mode === 'gate') {
      // Keep the gate open across short waveform zero crossings.
      if (peak >= this.ceiling) this.hold = Math.round(this.rate * .012);
      target = this.hold > 0 ? 1 : this.floor;
      this.hold = Math.max(0, this.hold - 1);
    } else {
      target = linear(targetGain(this.mode, db(peak), this.threshold, this.ratio, this.range));
    }
    const opening = this.mode === 'gate' ? target > this.gain : target < this.gain;
    const coefficient = opening ? this.attack : this.release;
    this.gain = target + coefficient * (this.gain - target);
    return this.mode === 'limiter' && peak > 0
      ? Math.min(this.gain, this.ceiling / peak) : this.gain;
  }
}

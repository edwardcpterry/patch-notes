import {labs, StudioAudio} from './audio.js';
import {targetGain, db} from './dsp.js';

const panel = `
<div class="console">
  <div class="lab-picker" role="group" aria-label="Choose an audio lab">
    <button type="button" data-lab="eq" aria-pressed="true">EQ</button><button type="button" data-lab="compressor" aria-pressed="false">Compressor</button><button type="button" data-lab="gate" aria-pressed="false">Noise gate</button><button type="button" data-lab="limiter" aria-pressed="false">Limiter</button>
  </div>
  <div class="console-body">
    <div class="lab-head"><div><h3 id="lab-title"></h3><p id="lab-description"></p></div><label class="bypass"><input id="bypass" type="checkbox"> Bypass</label></div>
    <figure class="graph"><canvas id="graph" aria-hidden="true"></canvas><figcaption id="graph-caption"></figcaption></figure>
    <div class="parameters" id="parameters"></div>
    <div class="transport">
      <button id="play" class="button primary" type="button">Play audio</button>
      <label>Source <select id="source"><option value="demo">Studio demo</option></select></label>
      <label class="upload">Load audio <input id="upload" type="file" accept="audio/*"></label>
      <label class="volume">Listening volume <input id="volume" type="range" min="0" max="1" step=".01" value=".35"></label>
    </div>
    <p class="audio-status" id="audio-status" role="status">Audio starts when you press Play audio.</p>
  </div>
</div>`;

const make = (tag, content, className) => {
  const node = document.createElement(tag);
  if (content != null) node.textContent = content;
  if (className) node.className = className;
  return node;
};

export function mountLabPanel(root, {initialMode = 'eq', onChange = () => {}} = {}) {
  root.innerHTML = panel;
  const $ = selector => root.querySelector(selector);
  const audio = new StudioAudio();
  const params = Object.fromEntries(Object.entries(labs).map(([id,lab]) => [
    id,Object.fromEntries(lab.controls.map(([key,,,,,initial]) => [key,initial]))
  ]));
  const labButtons = [...root.querySelectorAll('[data-lab]')];
  const play = $('#play');
  const source = $('#source');
  const volume = $('#volume');
  const bypass = $('#bypass');
  const status = $('#audio-status');
  let mode = initialMode;
  let playing = false;
  let starting = false;
  let uploaded;
  let uploadVersion = 0;

  async function start() {
    if (starting) return;
    starting = true;
    play.disabled = true;
    labButtons.forEach(button => { button.disabled = true; });
    source.disabled = true;
    $('#upload').disabled = true;
    try {
      await audio.start(mode,params[mode],source.value === 'upload' ? uploaded : null,bypass.checked,+volume.value);
      audio.update(mode,params[mode]);
      audio.bypass(bypass.checked);
      audio.volume(+volume.value);
      playing = true;
      play.textContent = 'Stop audio';
      status.textContent = 'Playing ' + source.selectedOptions[0].textContent + ' on a loop.';
      graph();
    } catch {
      stop('Audio could not start. Try a current browser over HTTPS.');
    } finally {
      starting = false;
      play.disabled = false;
      labButtons.forEach(button => { button.disabled = false; });
      source.disabled = false;
      $('#upload').disabled = false;
    }
  }

  function stop(message = 'Audio stopped.') {
    audio.stop();
    playing = false;
    play.textContent = 'Play audio';
    status.textContent = message;
  }

  function useLab(next) {
    if (starting) return;
    if (mode !== next) stop('Lab changed. Press Play audio to listen.');
    mode = next;
    showLab();
    onChange(mode);
  }

  play.addEventListener('click', () => { if (playing) stop(); else void start(); });
  source.addEventListener('change', () => { if (playing) void start(); });
  volume.addEventListener('input', () => audio.volume(+volume.value));
  bypass.addEventListener('change', () => { audio.bypass(bypass.checked); graph(); });
  $('#upload').addEventListener('change', async event => {
    const file = event.target.files[0];
    if (!file) return;
    const version = ++uploadVersion;
    status.textContent = 'Decoding audio…';
    try {
      const decoded = await audio.decode(file);
      if (version !== uploadVersion) return;
      uploaded = decoded;
      const option = source.querySelector('[value=upload]') ?? new Option('', 'upload');
      option.textContent = file.name;
      if (!option.parentElement) source.add(option);
      if (starting) return;
      stop('Audio loaded. Press Play audio to listen.');
      source.value = 'upload';
    } catch {
      if (version === uploadVersion) status.textContent = 'Could not decode that audio file. Try a WAV or MP3.';
    } finally {
      if (version === uploadVersion) event.target.value = '';
    }
  });

  function showLab() {
    const lab = labs[mode];
    $('#lab-title').textContent = lab.title;
    $('#lab-description').textContent = lab.description;
    $('#graph-caption').textContent = lab.caption;
    labButtons.forEach(button => button.setAttribute('aria-pressed',button.dataset.lab === mode));
    $('#parameters').replaceChildren(...lab.controls.map(([key,name,min,max,step,,unit]) => {
      const label = make('label',null,'parameter');
      const row = make('span');
      const input = make('input');
      const output = make('output',params[mode][key]+unit);
      output.setAttribute('aria-hidden','true');
      Object.assign(input,{type:'range',min,max,step,value:params[mode][key]});
      input.setAttribute('aria-label',name);
      input.setAttribute('aria-valuetext',output.textContent);
      input.addEventListener('input', () => {
        params[mode][key] = +input.value;
        output.textContent = input.value+unit;
        input.setAttribute('aria-valuetext',output.textContent);
        if (playing) audio.update(mode,params[mode]);
        graph();
      });
      row.append(make('span',name),output);
      label.append(row,input);
      return label;
    }));
    graph();
  }

  function eqResponse(freq, {frequency,gain,q}, rate) {
    const a = 10 ** (gain / 40);
    const centre = 2 * Math.PI * Math.min(frequency,rate/2) / rate;
    const alpha = Math.sin(centre) / (2*q);
    const w = 2 * Math.PI * freq / rate;
    const real = 2 * (Math.cos(w)-Math.cos(centre));
    const imaginary = 2 * alpha * Math.sin(w);
    return db(Math.hypot(real,imaginary*a)/Math.hypot(real,imaginary/a));
  }

  const theme = getComputedStyle(document.documentElement);

  function graph() {
    const canvas = $('#graph');
    const {width,height} = canvas.getBoundingClientRect();
    const density = devicePixelRatio || 1;
    canvas.width = Math.round(width*density);
    canvas.height = Math.round(height*density);
    const ctx = canvas.getContext('2d');
    ctx.scale(density,density);
    const eq = mode === 'eq';
    const rate = audio.context?.sampleRate ?? 48000;
    const upper = Math.min(20000,rate/2*.999);
    const minimum = eq ? -24 : -90;
    const maximum = eq ? 24 : 0;
    const left = 45;
    const top = 13;
    const plotW = width-left-18;
    const plotH = height-top-30;
    if (plotW < 1 || plotH < 1) return;
    const y = value => top + (maximum-value)/(maximum-minimum)*plotH;
    const valueAt = fraction => eq ? 20*(upper/20)**fraction : -90+90*fraction;
    const x = value => left + plotW*(eq ? Math.log(value/20)/Math.log(upper/20) : (value+90)/90);
    const line = (x1,y1,x2,y2) => {ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();};
    ctx.strokeStyle = '#354f43';
    ctx.fillStyle = theme.getPropertyValue('--pn-sage').trim();
    ctx.font = '11px monospace';
    ctx.textAlign = 'right';
    for (const value of eq ? [-24,-12,0,12,24] : [-90,-60,-30,0]) {
      line(left,y(value),left+plotW,y(value));
      ctx.fillText(String(value),left-7,y(value)+4);
    }
    ctx.textAlign = 'center';
    for (const value of eq ? [20,100,1000,10000].filter(value => value <= upper) : [-90,-60,-30,0]) {
      line(x(value),top,x(value),top+plotH);
      ctx.fillText(value >= 1000 ? value/1000+'k' : String(value),x(value),height-8);
    }
    if (!eq) {
      ctx.setLineDash([4,4]);
      ctx.strokeStyle = '#7b9787';
      line(left,y(-90),left+plotW,y(0));
      ctx.setLineDash([]);
    }
    const values = params[mode];
    ctx.save();
    ctx.beginPath();
    ctx.rect(left,top-2,plotW,plotH+4);
    ctx.clip();
    ctx.beginPath();
    for (let step = 0; step <= 300; step++) {
      const input = valueAt(step/300);
      const output = eq ? (bypass.checked ? 0 : eqResponse(input,values,rate))
        : input+(bypass.checked ? 0 : targetGain(mode,input,values.threshold,values.ratio,values.range));
      ctx.lineTo(x(input),y(output));
    }
    ctx.strokeStyle = theme.getPropertyValue('--pn-yellow').trim();
    ctx.lineWidth = 2.3;
    ctx.stroke();
    ctx.restore();
  }

  labButtons.forEach(button => button.addEventListener('click', () => useLab(button.dataset.lab)));
  showLab();
  onChange(mode);
  new ResizeObserver(graph).observe($('#graph'));
  return useLab;
}

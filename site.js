import {resources, articles} from './content.js';
import {labs, StudioAudio} from './audio.js';
import {targetGain, db} from './dsp.js';

const $ = selector => document.querySelector(selector);
const make = (tag, content, className) => {
  const node = document.createElement(tag);
  if (content != null) node.textContent = content;
  if (className) node.className = className;
  return node;
};

const reader = $('#reader');
const menuToggle = $('#menu-toggle');
const siteNav = $('#site-nav');
const mobileMenu = matchMedia('(max-width: 819px)');

function setMenu(open) {
  menuToggle.hidden = !mobileMenu.matches;
  menuToggle.setAttribute('aria-expanded', String(mobileMenu.matches && open));
  siteNav.hidden = mobileMenu.matches && !open;
}

mobileMenu.addEventListener('change', () => setMenu(false));
menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') === 'false'));
document.addEventListener('keydown', event => {
  if (event.defaultPrevented || event.key !== 'Escape' || reader.open || menuToggle.getAttribute('aria-expanded') !== 'true') return;
  setMenu(false);
  menuToggle.focus();
});
siteNav.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!mobileMenu.matches || !link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  setMenu(false);
  document.getElementById(link.hash.slice(1))?.focus({preventScroll:true});
});
setMenu(false);

let downloadURL;

function readResource(resource) {
  $('#reader-title').textContent = resource.title;
  $('#reader-type').textContent = resource.type === 'pack' ? 'Teaching pack' : 'Individual lesson';
  $('#reader-body').replaceChildren(...resource.sections.flatMap(([title,body]) => [make('h3',title),make('p',body)]));
  const download = make('a','Download teaching notes','button primary');
  downloadURL = URL.createObjectURL(new Blob([
    '# ' + resource.title + '\n\n' + resource.sections.map(([title,body]) => '## ' + title + '\n\n' + body).join('\n\n') + '\n'
  ], {type:'text/markdown;charset=utf-8'}));
  download.href = downloadURL;
  download.download = resource.id + '.md';
  $('#reader-actions').replaceChildren(download);
  reader.showModal();
}
reader.addEventListener('close', () => URL.revokeObjectURL(downloadURL));

const cards = resources.map(resource => {
  const card = make('article',null,'card');
  const cover = make('header',null,'card-cover');
  if (resource.art) cover.dataset.art = resource.art;
  const type = resource.type === 'pack' ? 'Teaching pack' : 'Individual lesson';
  cover.append(make('p',type,'cover-type'),make('h3',resource.title));
  if (resource.level) cover.append(make('p',resource.level,'cover-level'));
  const body = make('div',null,'card-content');
  const open = make('button',resource.type === 'pack' ? 'View teaching pack' : 'View lesson','button outline');
  open.type = 'button';
  open.setAttribute('aria-label',open.textContent + ' · ' + resource.title);
  open.addEventListener('click', () => readResource(resource));
  body.append(make('p',resource.duration+' · Free','meta'),make('p',resource.description),open);
  card.append(cover,body);
  return card;
});
$('#resources').append(...cards);
const filters = [...document.querySelectorAll('[data-filter]')];
for (const button of filters) button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  filters.forEach(control => control.setAttribute('aria-pressed',control === button));
  cards.forEach((card,index) => { card.hidden = filter !== 'all' && filter !== resources[index].type; });
  $('#resource-status').textContent = cards.filter(card => !card.hidden).length + ' resources shown';
});

const audio = new StudioAudio();
const params = Object.fromEntries(Object.entries(labs).map(([id,lab]) => [
  id,Object.fromEntries(lab.controls.map(([key,,,,,initial]) => [key,initial]))
]));
const labButtons = [...document.querySelectorAll('[data-lab]')];
const play = $('#play');
const source = $('#source');
const volume = $('#volume');
const bypass = $('#bypass');
const status = $('#audio-status');
let mode = 'eq';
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
for (const article of articles) {
  const details = make('details');
  const link = make('a','Try the '+labs[article.lab].title.toLowerCase()+' lab');
  link.href = '#studio';
  link.addEventListener('click', () => useLab(article.lab));
  details.append(make('summary',article.title),...article.text.map(paragraph => make('p',paragraph)),link);
  $('#articles').append(details);
}
showLab();
new ResizeObserver(graph).observe($('#graph'));

import {resources} from './content.js';
import {getClassroomLessonDownload, teachingNotesDownload} from './resource-access.js';
import {freeResourceURL} from './public-routes.js';
import {renderKnowledge} from './knowledge.js';

const $ = selector => document.querySelector(selector);
const make = (tag, content, className) => {
  const node = document.createElement(tag);
  if (content != null) node.textContent = content;
  if (className) node.className = className;
  return node;
};

const reader = $('#reader');
let downloadURL;

function readResource(resource) {
  $('#reader-title').textContent = resource.title;
  $('#reader-type').textContent = resource.type === 'pack' ? 'Teaching pack' : 'Individual lesson';
  $('#reader-body').replaceChildren(...resource.sections.flatMap(([title,body]) => [make('h3',title),make('p',body)]));
  const zip = getClassroomLessonDownload(resource.id);
  const download = make('a',zip ? 'Download classroom pack (ZIP)' : 'Download teaching notes','button primary');
  if (zip) {
    download.href = zip;
    download.download = '';
  } else {
    downloadURL = URL.createObjectURL(teachingNotesDownload(resource));
    download.href = downloadURL;
    download.download = resource.id + '.md';
  }
  const page = make('a','Open resource page','button outline');
  page.href = freeResourceURL(resource.id);
  $('#reader-actions').replaceChildren(download,page);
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
  cards.forEach((card,index) => {
    const resource = resources[index];
    card.hidden = filter !== 'all' &&
      (filter === 'primary' ? resource.classroomStage !== 'primary' : filter !== resource.type);
  });
  $('#resource-status').textContent = cards.filter(card => !card.hidden).length + ' resources shown';
});

const loadLabs = $('#load-home-labs');
const labPanel = $('#lab-panel');

loadLabs.addEventListener('click', async () => {
  const status = $('#lab-load-status');
  loadLabs.disabled = true;
  status.textContent = 'Loading the audio lab…';
  try {
    const {mountLabPanel} = await import('./lab-panel.js');
    mountLabPanel(labPanel);
    status.textContent = '';
    labPanel.querySelector('[data-lab][aria-pressed="true"]').focus();
    loadLabs.hidden = true;
  } catch {
    status.textContent = 'The lab could not load. Try again or open it from the Virtual Studio.';
    loadLabs.disabled = false;
  }
});

renderKnowledge($('#articles'));

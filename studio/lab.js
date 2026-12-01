import {mountLabPanel} from '../lab-panel.js';
import {studioTools} from '../studio-tools.js';

const labs = studioTools.filter(tool => tool.group === 'labs');
const requestedLab = new URLSearchParams(location.search).get('lab');
const initialMode = labs.find(tool => tool.id === requestedLab)?.id ?? 'eq';

function updatePage(id) {
  const tool = labs.find(item => item.id === id);
  document.title = tool.title + ' | Patch Notes';
  document.querySelector('#lab-page-title').textContent = tool.title;
  document.querySelector('#lab-page-description').textContent = tool.description;
  document.querySelector('#lab-objective').textContent = tool.objective;
  document.querySelector('#lab-challenge').textContent = tool.challenge;
  const address = new URL(location.href);
  address.searchParams.set('lab', id);
  history.replaceState(null, '', address);
}

mountLabPanel(document.querySelector('#lab-panel'), {initialMode, onChange: updatePage});

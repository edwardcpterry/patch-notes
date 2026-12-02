import {mountLabPanel} from '../lab-panel.js';
import {studioTools} from '../studio-tools.js';

const labs = studioTools.filter(tool => tool.group === 'labs');
const requestedLab = document.body.dataset.labId ?? new URLSearchParams(location.search).get('lab');
const initialMode = labs.find(tool => tool.id === requestedLab)?.id ?? 'eq';

function updatePage(id) {
  const tool = labs.find(item => item.id === id);
  document.title = tool.title + ' | Patch Notes';
  document.querySelector('#lab-page-title').textContent = tool.title;
  document.querySelector('#lab-page-description').textContent = tool.description;
  document.querySelector('#lab-objective').textContent = tool.objective;
  document.querySelector('#lab-challenge').textContent = tool.challenge;
  const address = new URL(id + '.html', location.href);
  history.replaceState(null, '', address);
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) {
    canonical.href = new URL(id + '.html', canonical.href).href;
    const openGraphURL = document.querySelector('meta[property="og:url"]');
    if (openGraphURL) openGraphURL.content = canonical.href;
  }
}

mountLabPanel(document.querySelector('#lab-panel'), {initialMode, onChange: updatePage});

import {studioGroups, studioTools, studioToolURL} from './studio-tools.js';

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

const directory = document.querySelector('#studio-groups');

for (const group of studioGroups) {
  const section = element('section', '', 'studio-category');
  section.id = group.id;
  section.dataset.group = group.id;
  const title = element('h2', group.title);
  title.id = group.id + '-title';
  section.setAttribute('aria-labelledby', title.id);
  const grid = element('div', '', 'studio-card-grid');
  for (const tool of studioTools.filter(item => item.group === group.id)) {
    const card = element('article', '', 'studio-card');
    const art = element('div', '', 'studio-card-art');
    art.setAttribute('aria-hidden', 'true');
    const content = element('div', '', 'studio-card-content');
    const objective = element('p', tool.objective, 'studio-objective');
    const label = element('strong', 'Learning objective');
    objective.prepend(label);
    const action = element('a', 'Open tool', 'button outline');
    action.href = studioToolURL(tool);
    action.setAttribute('aria-label', 'Open tool · ' + tool.title);
    content.append(element('h3', tool.title), element('p', tool.description), objective, action);
    card.append(art, content);
    grid.append(card);
  }
  section.append(title, grid);
  directory.append(section);
}

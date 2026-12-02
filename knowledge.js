import {articles} from './content.js';
import {studioTools} from './studio-tools.js';
import {studioLabURL} from './public-routes.js';

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

export function renderKnowledge(container, {expanded = false} = {}) {
  for (const article of articles) {
    const tool = studioTools.find(item => item.id === article.lab);
    const entry = element(expanded ? 'article' : 'details', '', 'knowledge-entry');
    entry.id = 'guide-' + article.lab;
    const content = element('div', '', 'knowledge-copy');
    const action = element('a', 'Open the ' + tool.title, 'knowledge-lab-link');
    action.href = studioLabURL(article.lab);
    content.append(...article.text.map(paragraph => element('p', paragraph)), action);
    entry.append(element(expanded ? 'h2' : 'summary', article.title), content);
    container.append(entry);
  }
}

const reference = document.querySelector('#knowledge-guides');
if (reference) renderKnowledge(reference, {expanded: true});

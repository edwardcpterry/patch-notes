import { resources } from './content.js';
import { products } from './products.js';
import { getSampleDownload, getClassroomLessonDownload, teachingNotesDownload } from './resource-access.js';
import { freeResourceURL, productURL } from './public-routes.js';

const resourceTypes = { pack: 'Teaching pack', lesson: 'Individual lesson', sample: 'Free Lesson 1 sample' };
const samples = products
  .filter(product => product.sampleTitle)
  .map(product => ({
    id: 'sample-' + product.id,
    type: 'sample',
    title: product.title,
    level: product.age,
    description: 'Try the first lesson from the full teaching pack.',
    product,
    download: getSampleDownload(product.id),
  }));
const library = [...resources, ...samples];

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function link(href, text, className) {
  const node = element('a', text, className);
  node.href = href;
  return node;
}

function list(items) {
  const node = element('ul');
  node.append(...items.map(item => element('li', item)));
  return node;
}

function createCard(resource) {
  const card = element('article', '', 'free-card');
  const body = element('div', '', 'free-card-body');
  const art = element('img', '', resource.product ? 'free-card-art free-card-art-sample' : 'free-card-art');
  art.src = resource.product?.cover.src ?? 'assets/brand/cover-' + (resource.art ?? 'curves') + '.svg';
  art.alt = '';
  art.loading = 'lazy';
  art.decoding = 'async';
  const metadata = [resource.level, resource.duration].filter(Boolean).join(' · ');
  const actionText = resource.product ? 'View sample' : 'View resource';
  const action = link(freeResourceURL(resource.id), actionText, 'button outline');
  action.setAttribute('aria-label', actionText + ' · ' + resource.title);

  body.append(
    element('p', resource.product?.sampleTitle ?? resourceTypes[resource.type], 'eyebrow'),
    element('h3', resource.title),
    element('p', metadata, 'free-meta'),
    element('p', resource.description, 'free-card-description')
  );
  if (resource.product) {
    const availability = resource.download ? 'Sample available' : 'Download link pending';
    body.append(element('p', availability, 'free-availability'));
  }
  body.append(action);
  card.append(art, body);
  return card;
}

function initDirectory(results) {
  const filters = document.querySelector('.free-filters');
  const choices = [...filters.querySelectorAll('button')];
  const count = document.querySelector('#free-count');
  const selected = new URLSearchParams(location.search).get('type');
  filters.hidden = false;

  function show(type) {
    const matches = type === 'all' ? library : library.filter(resource =>
      type === 'primary' ? resource.classroomStage === 'primary' : resource.type === type
    );
    choices.forEach(choice => choice.setAttribute('aria-pressed', String(choice.dataset.type === type)));
    results.replaceChildren(...matches.map(createCard));
    count.textContent = matches.length === 1 ? '1 resource shown' : matches.length + ' resources shown';
    if (matches.length === 0) results.append(element('p', 'There are no resources of this type yet.'));
  }

  for (const choice of choices) {
    choice.addEventListener('click', () => {
      const address = new URL(location.href);
      const type = choice.dataset.type;
      if (type === 'all') address.searchParams.delete('type');
      else address.searchParams.set('type', type);
      history.replaceState(null, '', address);
      show(type);
    });
  }
  show(choices.some(choice => choice.dataset.type === selected) ? selected : 'all');
}

function downloadNotes(resource) {
  const url = URL.createObjectURL(teachingNotesDownload(resource));
  const download = link(url, 'Download teaching notes', 'button primary');
  download.download = resource.id + '.md';
  window.addEventListener('pagehide', event => {
    if (!event.persisted) URL.revokeObjectURL(url);
  });
  return download;
}

function detailHeading(resource, title) {
  const header = element('header', '', 'wrap free-detail-heading');
  const metadata = [resource.level, resource.duration].filter(Boolean).join(' · ');
  header.append(
    element('p', resource.product?.sampleTitle ?? resourceTypes[resource.type], 'eyebrow'),
    element('h1', title),
    element('p', metadata, 'free-meta'),
    element('p', resource.description, 'intro')
  );
  document.title = title + ' | Patch Notes';
  return header;
}

function renderNotes(host, resource) {
  const header = detailHeading(resource, resource.title);
  const actions = element('div', '', 'actions');
  const zip = getClassroomLessonDownload(resource.id);
  if (zip) {
    const download = link(zip, 'Download classroom pack (ZIP)', 'button primary');
    download.download = '';
    actions.append(download);
    const notes = downloadNotes(resource);
    notes.className = 'button outline';
    actions.append(notes);
    if (resource.classroomStage === 'primary') {
      actions.append(link('https://musiclab.chromeexperiments.com/Song-Maker/', 'Open Song Maker', 'button outline'));
    }
  } else {
    actions.append(downloadNotes(resource));
  }
  header.append(actions);

  const body = element('div', '', 'wrap free-detail-layout');
  const contents = element('nav', '', 'free-detail-contents');
  contents.setAttribute('aria-label', 'Contents');
  contents.append(element('h2', 'Contents'));
  const links = element('ol');
  const notes = element('div', '', 'resource-notes');
  for (const [index, [heading, copy]] of resource.sections.entries()) {
    const id = 'section-' + (index + 1);
    const item = element('li');
    item.append(link('#' + id, heading));
    links.append(item);
    const section = element('section');
    const title = element('h2', heading);
    title.id = id;
    title.tabIndex = -1;
    section.append(title, element('p', copy));
    notes.append(section);
  }
  contents.append(links);
  body.append(contents, notes);
  host.append(header, body);
}

function renderSample(host, resource) {
  const { product, download } = resource;
  const header = detailHeading(resource, product.title + ' · Lesson 1');
  const access = element('section', '', 'sample-detail-access');
  access.setAttribute('aria-labelledby', 'sample-download');
  const accessTitle = element('h2', 'Lesson 1 download');
  accessTitle.id = 'sample-download';
  access.append(accessTitle);
  if (download) {
    access.append(link(download.url, 'Download Lesson 1', 'button primary'));
  } else {
    access.append(element('p', 'The Lesson 1 download link is pending.'));
  }

  header.append(access);
  const hero = element('div', '', 'wrap free-sample-hero');
  const cover = element('figure', '', 'free-sample-cover');
  const image = element('img');
  image.src = product.cover.src;
  image.alt = product.cover.alt;
  cover.append(image, element('figcaption', product.cover.caption));
  hero.append(header, cover);

  const body = element('div', '', 'wrap free-sample-body');
  const comparison = element('section', '', 'free-sample-comparison');
  comparison.setAttribute('aria-labelledby', 'sample-comparison');
  const comparisonTitle = element('h2', 'Lesson 1 and the full pack');
  comparisonTitle.id = 'sample-comparison';
  const grid = element('div', '', 'free-comparison-grid');
  const sample = element('div', '', 'free-comparison-card');
  sample.append(element('h3', 'Free Lesson 1'));
  sample.append(download?.included?.length
    ? list(download.included)
    : element('p', 'The first lesson from this teaching pack.'));
  const full = element('div', '', 'free-comparison-card');
  full.append(
    element('h3', 'Full teaching pack'),
    list(product.included),
    link(productURL(product.id), 'View full teaching pack', 'button outline')
  );
  grid.append(sample, full);
  comparison.append(comparisonTitle, grid);
  body.append(comparison);
  host.append(hero, body);
}

function initDetail(host) {
  const id = document.body.dataset.resourceId ?? new URLSearchParams(location.search).get('resource');
  const resource = library.find(item => item.id === id);
  if (resource) {
    host.replaceChildren();
    if (resource.product) renderSample(host, resource);
    else renderNotes(host, resource);
    return;
  }
  const empty = element('div', '', 'wrap section free-missing');
  empty.append(
    element('h1', 'Resource not found'),
    element('p', 'Choose a resource from the free library.'),
    link('free-resources.html', 'Browse free resources', 'button primary')
  );
  host.append(empty);
}

const directory = document.querySelector('#free-results');
if (directory) initDirectory(directory);
else initDetail(document.querySelector('#resource-detail'));

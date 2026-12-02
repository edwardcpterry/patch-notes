import {categories, productFormats, products} from './products.js';
import {getCheckout, getSampleDownload} from './resource-access.js';
import {productURL, freeResourceURL} from './public-routes.js';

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

function image(asset) {
  const node = element('img');
  node.src = asset.src;
  node.alt = asset.alt;
  node.loading = 'lazy';
  node.decoding = 'async';
  return node;
}

function categoryName(id) {
  return categories.find(category => category.id === id)?.name ?? id;
}

function formatName(product) {
  return productFormats[product.format] ?? 'Teaching resource';
}

function createProductCard(product) {
  const card = element('article', '', 'product-card');
  const cover = figure(product.cover, 'product-card-cover');
  cover.firstElementChild.className = 'product-card-image';
  const body = element('div', '', 'product-card-body');
  const meta = element('p', product.age + ' · ' + formatName(product), 'product-card-meta');
  body.append(
    element('p', categoryName(product.category), 'eyebrow product-card-subject'),
    element('h3', product.title),
    meta,
    element('p', product.summary, 'product-card-summary')
  );
  const viewLabel = product.format === 'pack' ? 'View pack' : 'View ' + formatName(product).toLowerCase();
  const open = link(productURL(product.id), viewLabel, 'button outline');
  open.setAttribute('aria-label', viewLabel + ' · ' + product.title);
  body.append(open);
  card.append(cover, body);
  return card;
}

function initCatalogue() {
  const params = new URLSearchParams(location.search);
  const chosen = params.get('category');
  const initial = categories.some(category => category.id === chosen) ? chosen : 'all';
  const filters = document.querySelector('#catalogue-filters');
  const results = document.querySelector('#catalogue-products');
  const status = document.querySelector('#catalogue-status');
  const empty = document.querySelector('#catalogue-empty');
  const options = [{id: 'all', name: 'All resources'}, ...categories];
  const buttons = options.map(category => {
    const button = element('button', category.name);
    button.type = 'button';
    if (category.planned) {
      button.setAttribute('aria-label', category.name);
      button.setAttribute('aria-describedby', 'planned-category-note');
      button.append(' ', element('span', '(planned)', 'filter-hint'));
    }
    button.addEventListener('click', () => showCategory(category.id));
    return button;
  });

  function showCategory(id, updateAddress = true) {
    buttons.forEach((button, index) => button.setAttribute('aria-pressed', String(options[index].id === id)));
    const matches = id === 'all' ? products : products.filter(product => product.category === id);
    results.replaceChildren(...matches.map(createProductCard));
    results.hidden = matches.length === 0;
    empty.hidden = matches.length > 0;
    if (matches.length) {
      status.textContent = matches.length === 1 ? '1 teaching pack shown.' : matches.length + ' teaching packs shown.';
    } else {
      const selected = options.find(category => category.id === id);
      const title = selected.planned ? selected.name + ' is planned' : 'No packs in ' + selected.name;
      empty.querySelector('h3').textContent = title;
      empty.querySelector('p').textContent = 'Explore the Music Technology catalogue for secondary and sixth-form teaching.';
      status.textContent = title;
    }
    if (updateAddress) {
      const address = new URL(location.href);
      if (id === 'all') address.searchParams.delete('category');
      else address.searchParams.set('category', id);
      history.replaceState(null, '', address);
    }
  }

  empty.querySelector('button').addEventListener('click', () => {
    showCategory('music-technology');
    buttons[options.findIndex(category => category.id === 'music-technology')].focus();
  });
  filters.append(...buttons);
  showCategory(initial, false);
}

function section(id, title, className = 'product-section') {
  const node = element('section', '', className);
  node.id = id;
  const heading = element('h2', title);
  heading.id = id + '-title';
  node.setAttribute('aria-labelledby', heading.id);
  node.append(heading);
  return node;
}

function bulletList(items) {
  const list = element('ul', '', 'product-points');
  list.append(...items.map(item => element('li', item)));
  return list;
}

function createHomeSample(product) {
  const card = element('article', '', 'sample-card');
  const status = getSampleDownload(product.id) ? product.sampleTitle + ' available' : 'Lesson 1 download pending';
  const details = element('details');
  details.append(element('summary', 'What the full pack adds'), bulletList(product.included));
  const actions = element('div', '', 'actions');
  const sampleLink = link(freeResourceURL('sample-' + product.id), 'View free sample', 'button primary');
  sampleLink.setAttribute('aria-label', 'View free sample · ' + product.title);
  const packLink = link(productURL(product.id), 'View pack details', 'button outline');
  packLink.setAttribute('aria-label', 'View pack details · ' + product.title);
  actions.append(sampleLink, packLink);
  card.append(element('h4', product.title), element('p', status, 'sample-status'), details, actions);
  return card;
}

function initHome() {
  const featured = products.filter(product => product.category === 'music-technology').slice(0, 2);
  document.querySelector('#featured-packs').append(...featured.map(createProductCard));
  document.querySelector('#pack-samples').append(...products.filter(product => product.sampleTitle).map(createHomeSample));
}

function figure(asset, className, fullSize = false) {
  const node = element('figure', '', className);
  const artwork = image(asset);
  if (fullSize) {
    const preview = link(asset.src, '', 'product-preview-link');
    preview.setAttribute('aria-label', 'View full-size illustration · ' + asset.alt);
    preview.append(artwork);
    node.append(preview);
  } else {
    node.append(artwork);
  }
  node.append(element('figcaption', asset.caption));
  return node;
}

function createAvailability(product) {
  const availability = section('availability', product.sampleTitle ? 'Sample and purchase' : 'Purchase', 'product-access');
  if (product.sampleTitle) {
    const sample = element('div', '', 'product-access-option');
    const status = getSampleDownload(product.id)
      ? 'Download the sample and see what the full product adds.'
      : 'The Lesson 1 download is pending.';
    sample.append(
      element('h3', product.sampleTitle),
      element('p', status),
      link(freeResourceURL('sample-' + product.id), 'View free sample', 'button outline')
    );
    availability.append(sample);
  }

  const purchase = element('div', '', 'product-access-option');
  purchase.append(element('h3', 'Full ' + formatName(product).toLowerCase()));
  const checkout = getCheckout(product.id);
  const status = element('p', checkout
    ? 'Payhip handles payment and emails your receipt with the download link.'
    : 'Purchasing is not open yet.');
  status.id = 'purchase-status';
  purchase.append(status);
  if (checkout) {
    if (checkout.priceLabel) purchase.append(element('p', checkout.priceLabel, 'product-price'));
    purchase.append(link(checkout.url, 'Continue to Payhip', 'button primary'));
  }
  purchase.append(link('site-information.html#delivery', 'Delivery and purchase information', 'product-delivery-link'));
  availability.append(purchase);
  return availability;
}

function createProductHero(product) {
  const hero = element('header', '', 'wrap product-hero');
  const copy = element('div', '', 'product-hero-copy');
  const subject = element('p', categoryName(product.category) + ' · ' + formatName(product), 'eyebrow');
  const cover = figure(product.cover, 'product-cover');
  cover.firstElementChild.loading = 'eager';
  copy.append(
    subject,
    element('h1', product.title),
    element('p', product.age, 'product-hero-level'),
    element('p', product.description, 'intro')
  );
  const actions = element('div', '', 'actions');
  actions.append(
    link('#curriculum', 'View curriculum', 'button primary'),
    link('#availability', product.sampleTitle ? 'Sample and purchase' : 'Purchase information', 'button outline')
  );
  copy.append(actions);
  hero.append(copy, cover);
  return hero;
}

function createProductSummary(product) {
  const summary = element('div', '', 'wrap product-summary-grid');
  const inclusions = section('inclusions', 'What’s included', 'product-side-section');
  inclusions.append(bulletList(product.included));
  summary.append(inclusions, createAvailability(product));
  return summary;
}

function createProductContent(product) {
  const layout = element('div', '', 'wrap product-layout');
  const main = element('div', '', 'product-story');
  const sidebar = element('div', '', 'product-sidebar');

  const outcomes = section('outcomes', 'Suggested learning outcomes');
  outcomes.append(bulletList(product.outcomes));

  const curriculum = section('curriculum', product.format === 'lesson' ? 'Suggested lesson outline' : 'Suggested lesson sequence');
  const lessons = element('ol', '', 'product-lessons');
  for (const lesson of product.lessons) {
    const item = element('li');
    item.append(element('h3', lesson.title), element('p', lesson.description));
    lessons.append(item);
  }
  curriculum.append(element('p', 'Exact lesson titles are pending confirmation.', 'product-section-note'), lessons);

  const previews = section('previews', 'Resource previews');
  const previewImages = element('div', '', 'product-preview-grid');
  previewImages.append(...product.previews.map(asset => figure(asset, 'product-preview', true)));
  previews.append(previewImages);

  const faqs = section('faqs', 'Frequently asked questions');
  const questions = element('div', '', 'product-faqs');
  for (const {question, answer} of product.faqs) {
    const details = element('details');
    details.append(element('summary', question), element('p', answer));
    questions.append(details);
  }
  faqs.append(questions);

  const requirements = section('requirements', 'Technical requirements', 'product-side-section');
  requirements.append(bulletList(product.requirements));

  main.append(outcomes, curriculum, previews, faqs);
  sidebar.append(requirements);
  layout.append(main, sidebar);
  return layout;
}

function initProduct() {
  const id = document.body.dataset.productId ?? new URLSearchParams(location.search).get('pack');
  const product = products.find(item => item.id === id);
  const root = document.querySelector('#product-detail');
  if (!product) {
    const empty = element('div', '', 'wrap section product-missing');
    empty.append(
      element('h1', 'Teaching pack unavailable'),
      element('p', 'Choose a teaching pack from the catalogue.'),
      link('teaching-resources.html', 'Browse teaching packs', 'button primary')
    );
    root.replaceChildren(empty);
    return;
  }
  document.title = product.title + ' | Patch Notes';
  document.querySelector('meta[name="description"]').content = product.summary;
  root.replaceChildren(createProductHero(product), createProductSummary(product), createProductContent(product));
}

const page = document.body.dataset.page;
if (page === 'home') initHome();
if (page === 'catalogue') initCatalogue();
if (page === 'product') initProduct();

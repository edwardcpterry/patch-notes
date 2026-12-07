import {mkdir, readFile, readdir, rm, writeFile} from 'node:fs/promises';
import {dirname, resolve, posix} from 'node:path';
import {fileURLToPath} from 'node:url';
import {resources} from '../content.js';
import {products, productFormats} from '../products.js';
import {getClassroomLessonDownload, getSampleDownload} from '../resource-access.js';
import {studioTools} from '../studio-tools.js';
import {freeResourceURL, productURL, studioLabURL} from '../public-routes.js';
import {siteConfig} from '../site-config.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const args = process.argv.slice(2);
const check = args.includes('--check');
const aliasesOnly = args.includes('--aliases-only');
const outputOption = args.indexOf('--out-dir');
if (outputOption >= 0 && (!args[outputOption+1] || args[outputOption+1].startsWith('--'))) {
  throw new Error('--out-dir requires a directory');
}
const outputDir = outputOption === -1 ? root : resolve(args[outputOption+1]);
const marker = '<!-- Generated page. Run node scripts/generate-public-pages.mjs. -->';
const headStart = '<!-- SEO metadata start -->';
const headEnd = '<!-- SEO metadata end -->';
const publisher = {
  '@type': 'Organization',
  name: siteConfig.name,
  description: 'Independent UK music education publisher.',
};

function canonicalBase(value) {
  if (value == null || value === '') return null;
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash) {
    throw new Error('The public site URL must be HTTPS with no credentials, query or fragment.');
  }
  if (!url.pathname.endsWith('/')) url.pathname += '/';
  return url;
}

const base = canonicalBase(process.env.SITE_URL ?? siteConfig.publicBaseURL);
const href = route => new URL(route, base).href;
const safe = value => String(value).replace(/[&<>"']/g, character => (
  {'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[character]
));

if (base) publisher.url = href('');
const socialImage = await readFile(resolve(root, siteConfig.socialImage.path));
if (!socialImage.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])) ||
    socialImage.readUInt32BE(16) !== siteConfig.socialImage.width ||
    socialImage.readUInt32BE(20) !== siteConfig.socialImage.height) {
  throw new Error('Update the social image and its configured PNG dimensions together.');
}

const pages = [
  {
    file: 'index.html',
    canonicalPath: '',
    title: 'Patch Notes | Music education, made creative',
    description: 'Patch Notes is an independent UK music education publisher. Explore Logic Pro teaching packs, free classroom resources and interactive audio tools.',
    schema: 'WebSite',
  },
  {
    file: 'teaching-resources.html',
    name: 'Teaching Resources',
    description: 'Browse Patch Notes teaching packs for secondary and sixth-form Music Technology, including Synthesis and Mixing Fundamentals in Logic Pro.',
    schema: 'CollectionPage',
  },
  {
    file: 'free-resources.html',
    name: 'Free Resources',
    description: 'Download free classroom music lessons for ages 7–18, including Chrome Music Lab activities, guided listening and Logic Pro sample lesson pages.',
    schema: 'CollectionPage',
  },
  {
    file: 'studio.html',
    name: 'Virtual Studio',
    description: 'Make, arrange and mix sound in thirteen interactive music technology tools, with listening and production challenges for the classroom.',
    schema: 'CollectionPage',
  },
  {
    file: 'knowledge-hub.html',
    name: 'Knowledge Hub',
    description: 'Short explanations of EQ, compression, noise gates and limiting to use with a lesson or a Patch Notes Virtual Studio session.',
    schema: 'CollectionPage',
  },
  {
    file: 'about.html',
    name: 'About Patch Notes',
    description: 'Learn about Patch Notes, an independent UK music education publisher founded by music teacher and Director of Music Ed Terry.',
    schema: 'AboutPage',
  },
  {
    file: 'contact.html',
    name: 'Contact',
    description: 'Find Patch Notes contact information for teaching resource questions, Virtual Studio feedback and working together.',
    noindex: true,
  },
  {
    file: 'site-information.html',
    name: 'Site Information',
    description: 'Read Patch Notes’ draft information on privacy, resource licences, downloads, terms, returns and refunds.',
    noindex: true,
  },
  {
    file: 'product.html',
    name: 'Teaching Pack',
    description: 'Read the overview, curriculum and teaching materials for a Patch Notes pack from the catalogue.',
    noindex: true,
  },
  {
    file: 'resource.html',
    name: 'Free Resource',
    description: 'Read a free Patch Notes Music Technology classroom resource or see the contents of a Logic Pro lesson sample.',
    noindex: true,
  },
  {
    file: 'studio/lab.html',
    name: 'EQ and Dynamics Labs',
    description: 'Explore EQ, compression, noise gates and limiting with a listening challenge in the Patch Notes Virtual Studio.',
    noindex: true,
  },
];

function resourceSchema(type, level, isFree) {
  return {
    learningResourceType: type,
    ...(level && {educationalLevel: level}),
    ...(isFree && {isAccessibleForFree: true}),
  };
}

function assertIDs(items) {
  for (const item of items) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.id)) throw new Error('Unsupported route ID: ' + item.id);
  }
}

function productAlias(product) {
  const included = product.included.map(item => '<li>' + safe(item) + '</li>').join('');
  return {
    file: productURL(product.id),
    template: 'product.html',
    name: product.title,
    description: product.summary,
    schema: 'LearningResource',
    detail: resourceSchema(productFormats[product.format], product.age),
    main: {
      attribute: 'data-product-id',
      id: product.id,
      host: 'product-detail',
      content: `
  <header class="wrap product-hero-copy">
    <h1>${safe(product.title)}</h1>
    <p class="product-hero-level">${safe(product.age)}</p>
    <p class="intro">${safe(product.description)}</p>
  </header>
  <section class="wrap section">
    <h2>What’s included</h2><ul>${included}</ul>
  </section>`,
    },
  };
}

function freeAlias(resource) {
  const description = resource.description;
  const zip = getClassroomLessonDownload(resource.id);
  const sections = resource.sections.map(([title, copy], index) => (
    '  <section><h2 id="section-' + (index+1) + '">' + safe(title) + '</h2><p>' + safe(copy) + '</p></section>'
  )).join('\n');
  return {
    file: freeResourceURL(resource.id),
    template: 'resource.html',
    name: resource.title,
    description,
    schema: 'LearningResource',
    detail: resourceSchema(resource.type === 'pack' ? 'Teaching pack' : 'Individual lesson', resource.level, true),
    main: {
      attribute: 'data-resource-id',
      id: resource.id,
      host: 'resource-detail',
      content: `
  <header class="wrap free-detail-heading">
    <h1>${safe(resource.title)}</h1>
    <p class="free-meta">${safe(resource.level)} · ${safe(resource.duration)}</p>
    <p class="intro">${safe(description)}</p>${zip ? '\n    <p><a href="' + safe(zip) + '" download>Download classroom pack (ZIP)</a></p>' : ''}
  </header>
  <div class="wrap resource-notes">
${sections}
  </div>`,
    },
  };
}

function sampleAlias(product) {
  const id = 'sample-' + product.id;
  const name = product.title + ' · Lesson 1';
  const description = 'Explore the free Lesson 1 sample for ' + product.title + ' and see what comes in the full teaching pack.';
  const download = getSampleDownload(product.id);
  return {
    file: freeResourceURL(id),
    template: 'resource.html',
    name,
    description,
    noindex: !download,
    schema: 'LearningResource',
    detail: resourceSchema('Lesson sample', product.age, Boolean(download)),
    main: {
      attribute: 'data-resource-id',
      id,
      host: 'resource-detail',
      content: `
  <header class="wrap free-detail-heading">
    <h1>${safe(name)}</h1>
    <p class="intro">${safe(description)}</p>
    <p>${download ? '<a href="' + safe(download.url) + '">Download Lesson 1</a>' : 'The Lesson 1 download link is pending.'}</p>
    <p><a href="${safe(productURL(product.id))}">View full teaching pack</a></p>
  </header>`,
    },
  };
}

assertIDs([...products, ...resources, ...studioTools]);
pages.push(...products.map(productAlias), ...resources.map(freeAlias), ...products.filter(item => item.sampleTitle).map(sampleAlias));
for (const tool of studioTools) {
  const lab = tool.group === 'labs';
  pages.push({
    file: lab ? studioLabURL(tool.id) : 'studio/tools/' + tool.id + '.html',
    ...(lab && {template: 'studio/lab.html', lab: tool}),
    name: tool.title,
    description: tool.description,
    schema: 'LearningResource',
    detail: resourceSchema('Interactive audio tool', null, true),
  });
}

function pageMetadata(page) {
  const title = page.title ?? page.name + ' | ' + siteConfig.name;
  const path = page.canonicalPath ?? page.file;
  const canonical = base && !page.noindex ? href(path) : null;
  const socialPath = posix.relative(posix.dirname(page.file), siteConfig.socialImage.path);
  const {alt, width, height} = siteConfig.socialImage;
  const openGraph = {
    'og:title': title,
    'og:description': page.description,
    'og:type': 'website',
    'og:site_name': siteConfig.name,
    'og:locale': siteConfig.language.replace('-', '_'),
  };
  if (canonical) openGraph['og:url'] = canonical;
  if (base) {
    Object.assign(openGraph, {
      'og:image': href(siteConfig.socialImage.path),
      'og:image:type': 'image/png',
      'og:image:width': width,
      'og:image:height': height,
      'og:image:alt': alt,
    });
  }
  const lines = [
    headStart,
    '<title>' + safe(title) + '</title>',
    '<meta name="description" content="' + safe(page.description) + '">',
    ...Object.entries(openGraph).map(([key, value]) => '<meta property="' + key + '" content="' + safe(value) + '">'),
    '<meta name="twitter:card" content="' + (base ? 'summary_large_image' : 'summary') + '">',
    '<link rel="image_src" href="' + safe(socialPath) + '">',
  ];
  if (page.noindex) lines.push('<meta name="robots" content="noindex, follow">');
  if (canonical) lines.push('<link rel="canonical" href="' + safe(canonical) + '">');
  if (page.schema && !page.noindex) {
    const schema = {
      '@context': 'https://schema.org',
      '@type': page.schema,
      name: page.name ?? siteConfig.name,
      description: page.description,
      inLanguage: siteConfig.language,
      publisher,
      ...(canonical && {url: canonical}),
      ...page.detail,
    };
    const json = JSON.stringify(schema).replaceAll('<', '\\u003c');
    lines.push('<script type="application/ld+json">' + json + '</script>');
  }
  lines.push(headEnd);
  return lines.join('\n');
}

function injectHead(html, page) {
  const head = html.match(/<head\b[^>]*>[\s\S]*?<\/head>/i)?.[0];
  if (!head) throw new Error('Missing head in ' + page.file);
  const clean = head
    .replace(/<!-- SEO metadata start -->[\s\S]*?<!-- SEO metadata end -->/g, '')
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\s+name="description"[^>]*>/i, '')
    .replace(/\s*<\/head>/i, '');
  const rewritten = clean.replace(/\n{3,}/g, '\n\n') + '\n' + pageMetadata(page) + '\n</head>';
  return html.replace(head, () => rewritten);
}

function expandTemplate(html, page) {
  if (page.main) {
    const {attribute, id, host, content} = page.main;
    const target = '<article id="' + host + '"></article>';
    if (!html.includes(target)) throw new Error('Missing empty #' + host + ' in ' + page.template);
    html = html.replace(/<body\b/, '<body ' + attribute + '="' + safe(id) + '"');
    html = html.replace(target, () => '<article id="' + host + '">' + content + '\n</article>');
    html = html.replace(/\s*<noscript>[\s\S]*?<\/noscript>/, '');
  }
  if (page.lab) {
    html = html.replace(/<body\b/, '<body data-lab-id="' + safe(page.lab.id) + '"');
    for (const [id, field] of [
      ['lab-page-title', 'title'],
      ['lab-page-description', 'description'],
      ['lab-objective', 'objective'],
      ['lab-challenge', 'challenge'],
    ]) {
      const tag = id === 'lab-page-title' ? 'h1' : 'p';
      const pattern = new RegExp('(<'+tag+' id="' + id + '">)[\\s\\S]*?(</'+tag+'>)');
      if (!pattern.test(html)) throw new Error('Missing #' + id + ' in ' + page.template);
      html = html.replace(pattern, (_match, opening, closing) => opening + safe(page.lab[field]) + closing);
    }
  }
  return html.replace('<!doctype html>', '<!doctype html>\n' + marker);
}

async function readOptional(path) {
  try {
    return await readFile(path, 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

const outputs = new Map();
const allOutputs = new Set();
for (const page of pages) {
  if (allOutputs.has(page.file)) throw new Error('Duplicate public route ' + page.file);
  allOutputs.add(page.file);
  if (aliasesOnly && !page.template) continue;
  const source = await readFile(resolve(root, page.template ?? page.file), 'utf8');
  const html = page.template ? expandTemplate(source, page) : source;
  outputs.set(page.file, injectHead(html, page));
}

const robots = 'User-agent: *\nDisallow:\n' + (base ? '\nSitemap: ' + href('sitemap.xml') + '\n' : '');
outputs.set('robots.txt', robots);
if (base) {
  const urls = pages.filter(page => !page.noindex).map(page => '  <url><loc>' + safe(href(page.canonicalPath ?? page.file)) + '</loc></url>');
  outputs.set('sitemap.xml', [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls, '</urlset>', '',
  ].join('\n'));
} else {
  outputs.set('sitemap.xml', null);
}

const differences = [];
for (const [relative, value] of outputs) {
  const path = resolve(outputDir, relative);
  const old = await readOptional(path);
  if (old === value) continue;
  const page = pages.find(item => item.file === relative);
  if (old && page?.template && !old.includes(marker)) throw new Error('Refusing to overwrite ' + relative);
  differences.push(relative);
  if (check) continue;
  if (value === null) {
    await rm(path, {force: true});
  } else {
    await mkdir(dirname(path), {recursive: true});
    await writeFile(path, value);
  }
}

for (const directory of ['', 'studio']) {
  const candidates = await readdir(resolve(outputDir, directory)).catch(error => {
    if (error.code === 'ENOENT') return [];
    throw error;
  });
  for (const name of candidates.filter(name => name.endsWith('.html'))) {
    const relative = posix.join(directory, name);
    if (allOutputs.has(relative)) continue;
    const path = resolve(outputDir, relative);
    const html = await readFile(path, 'utf8');
    if (!html.includes(marker)) continue;
    differences.push(relative);
    if (!check) await rm(path);
  }
}
if (check && differences.length) {
  console.error('Public pages need regeneration: ' + differences.join(', '));
  process.exitCode = 1;
} else {
  console.log(check ? 'Public pages and metadata are current.' : 'Updated ' + differences.length + ' public files.');
}

// Public configuration only. Keep full paid archives and customer download links in Payhip.
export const accessByProduct = {
  'synthesis-in-logic-pro': {
    freeSample: null,
    checkout: null,
  },
  'mixing-fundamentals-in-logic-pro': {
    freeSample: null,
    checkout: null,
  },
};

// Optional classroom ZIPs for published free resources, separate from product samples.
export const classroomLessonDownloads = Object.freeze({
  'keep-the-beat': 'downloads/free/patch-notes-keep-the-beat.zip',
  'draw-a-tune': 'downloads/free/patch-notes-draw-a-tune.zip',
  'question-and-answer': 'downloads/free/patch-notes-question-and-answer.zip',
  'eq-by-ear': 'downloads/free/patch-notes-eq-by-ear.zip',
  'taming-peaks': 'downloads/free/patch-notes-taming-peaks.zip',
  'make-the-groove-move': 'downloads/free/patch-notes-make-the-groove-move.zip',
  'a-hook-in-four-bars': 'downloads/free/patch-notes-a-hook-in-four-bars.zip',
});

export function getClassroomLessonDownload(id) {
  if (!Object.hasOwn(classroomLessonDownloads, id)) return null;
  const value = classroomLessonDownloads[id];
  return /^downloads\/free\/[a-z0-9][a-z0-9._-]*\.zip$/.test(value) ? value : null;
}

function accessFor(productId) {
  return Object.hasOwn(accessByProduct, productId) ? accessByProduct[productId] : undefined;
}

function httpsURL(value) {
  if (typeof value !== 'string') return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url : null;
  } catch {
    return null;
  }
}

export function getSampleDownload(productId) {
  const sample = accessFor(productId)?.freeSample;
  if (!sample || typeof sample.url !== 'string') return null;

  const publicFile = /^downloads\/free\/[a-z0-9][a-z0-9._-]*\.zip$/i.test(sample.url);
  const url = publicFile ? sample.url : httpsURL(sample.url)?.href;
  if (!url) return null;
  const included = Array.isArray(sample.included)
    ? sample.included.filter(item => typeof item === 'string' && item.trim())
    : [];
  return {url, included};
}

export function getCheckout(productId) {
  const checkout = accessFor(productId)?.checkout;
  if (checkout?.provider !== 'payhip') return null;

  const url = httpsURL(checkout.url);
  if (!url || url.host !== 'payhip.com' || url.hash) return null;

  const productKey = url.searchParams.get('link') ?? '';
  const isDirectCheckout = url.pathname === '/buy' && /^[a-z0-9]+$/i.test(productKey) &&
    Array.from(url.searchParams.keys()).length === 1;
  const isProductPage = /^\/b\/[a-z0-9]+$/i.test(url.pathname) && !url.search;
  if (!isDirectCheckout && !isProductPage) return null;

  return {
    url: url.href,
    priceLabel: typeof checkout.priceLabel === 'string' ? checkout.priceLabel.trim() : '',
  };
}

export function teachingNotesDownload(resource) {
  const sections = resource.sections.map(([title, body]) => '## ' + title + '\n\n' + body);
  return new Blob(['# ' + resource.title + '\n\n' + sections.join('\n\n') + '\n'], {
    type: 'text/markdown;charset=utf-8',
  });
}

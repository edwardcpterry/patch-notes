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

export function freeResourceURL(id) {
  return 'resource.html?resource=' + encodeURIComponent(id);
}

export function teachingNotesDownload(resource) {
  const sections = resource.sections.map(([title, body]) => '## ' + title + '\n\n' + body);
  return new Blob(['# ' + resource.title + '\n\n' + sections.join('\n\n') + '\n'], {
    type: 'text/markdown;charset=utf-8',
  });
}

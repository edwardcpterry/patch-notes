export function productURL(id) {
  return encodeURIComponent(id) + '.html';
}

export function freeResourceURL(id) {
  return 'resource-' + encodeURIComponent(id) + '.html';
}

export function studioLabURL(id) {
  return 'studio/' + encodeURIComponent(id) + '.html';
}

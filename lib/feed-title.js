const { decode } = require('html-entities');

function normalizeFeedTitle(value) {
  const title = typeof value === 'string' ? value : '';
  // Publishers and older snapshots can carry an extra entity layer after XML parsing.
  const decoded = decode(decode(title, { scope: 'strict' }), { scope: 'strict' });
  return decoded
    .replace(/<(b|strong|i|em|span|a|u|s|small|sup|sub|code)\b[^>]*>(.*?)<\/\1\s*>/gis, '$2')
    .replace(/<br\s*\/?>/gi, ' ')
    .trim();
}

function prepareRssTitle(source, title) {
  return `${normalizeFeedTitle(source)} - ${normalizeFeedTitle(title)}`;
}

module.exports = { normalizeFeedTitle, prepareRssTitle };

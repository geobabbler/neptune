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

function isMissingFeedTitle(value) {
  return ['', 'untitled feed', 'unknown source'].includes(normalizeFeedTitle(value).toLowerCase());
}

function resolveFeedTitle(upstream, fallback) {
  const title = typeof upstream === 'string' ? upstream : upstream?._;
  if (!isMissingFeedTitle(title)) return title.trim();
  return isMissingFeedTitle(fallback) ? 'Untitled Feed' : fallback.trim();
}

module.exports = { normalizeFeedTitle, prepareRssTitle, isMissingFeedTitle, resolveFeedTitle };

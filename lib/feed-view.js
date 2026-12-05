const cheerio = require('cheerio');
const { isMissingFeedTitle, normalizeFeedTitle } = require('./feed-title');

const EXCERPT_LIMIT = 220;
const minute = 60 * 1000;
const hour = 60 * minute;
const day = 24 * hour;
const dateLabel = new Intl.DateTimeFormat('en-US', {
  month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
});

function excerptFromDescription(description) {
  if (!description) return '';
  const $ = cheerio.load(description, null, false);
  $('script, style, template').remove();
  $('br, p, div, li, blockquote, h1, h2, h3, h4, h5, h6').after(' ');
  const text = $.root().text().replace(/\s+/g, ' ').trim();
  if (/^(?:read more|continue reading)(?:\s*(?:[.…]+|→|»))?$/i.test(text)) return '';
  const chars = Array.from(text);
  if (chars.length <= EXCERPT_LIMIT) return text;
  const clipped = chars.slice(0, EXCERPT_LIMIT - 1).join('');
  const boundary = clipped.lastIndexOf(' ');
  const end = boundary > 0 && chars[EXCERPT_LIMIT - 1] !== ' ' ? clipped.slice(0, boundary) : clipped;
  return `${end.trimEnd()}…`;
}

function displayDate(pubDate, now) {
  if (!pubDate) return null;
  const date = new Date(pubDate);
  if (!Number.isFinite(date.getTime())) return null;
  const age = now - date;
  let label = dateLabel.format(date);
  if (age >= 0 && age < 7 * day) {
    if (age < minute) label = 'Just now';
    else if (age < hour) label = `${Math.floor(age / minute)}m ago`;
    else if (age < day) label = `${Math.floor(age / hour)}h ago`;
    else label = `${Math.floor(age / day)}d ago`;
  }
  return { label, iso: date.toISOString(), full: date.toUTCString() };
}

function prepareFeedViewItem({ title, description, link, source, fallbackSource, author, pubDate, imageUrl }, now = Date.now()) {
  const originalSource = normalizeFeedTitle(source);
  const sourceLabel = (isMissingFeedTitle(originalSource) ? normalizeFeedTitle(fallbackSource) : originalSource) || 'Unknown source';
  const normalizedTitle = normalizeFeedTitle(title);
  // Older snapshots can carry the old placeholder both as source and as a title prefix.
  const originalPrefix = originalSource || (fallbackSource ? 'Untitled Feed' : sourceLabel);
  const prefix = [originalPrefix, sourceLabel].map(name => `${name} - `).find(value => normalizedTitle.startsWith(value));
  const headline = prefix ? normalizedTitle.slice(prefix.length).trim() : normalizedTitle;
  return {
    title: headline || normalizedTitle || 'No title',
    excerpt: excerptFromDescription(description),
    link,
    source: sourceLabel,
    author,
    date: displayDate(pubDate, now),
    imageUrl,
  };
}

module.exports = { prepareFeedViewItem };

const { normalizeFeedTitle } = require('./feed-title');
const { deduplicateFeedItems } = require('./unique-feed-items');

const ACTIVITY_DAYS = 90;
const DAY = 86_400_000;
const categoryLabels = new Map([
  ['blog', 'Blog'],
  ['vendor', 'Vendor'],
  ['news', 'News'],
  ['newsletter', 'Newsletter'],
  ['jobs', 'Jobs'],
  ['podcast', 'Podcast'],
  ['video', 'Video'],
]);
const languageNames = new Intl.DisplayNames(['en'], { type: 'language', fallback: 'none' });

function webUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return null;
  try {
    const url = new URL(value.trim());
    return ['https:', 'http:'].includes(url.protocol) ? value.trim() : null;
  } catch {
    return null;
  }
}

function normalizeLanguage(value) {
  if (typeof value !== 'string') return null;
  try {
    const code = new Intl.Locale(value.trim().replace(/_/g, '-')).language;
    return code !== 'und' && languageNames.of(code) ? code : null;
  } catch {
    return null;
  }
}

function declaredFeedLanguage(parsedFeed) {
  const rss = parsedFeed.rss?.channel?.[0];
  const atom = parsedFeed.feed;
  const rdf = parsedFeed['rdf:RDF']?.channel?.[0];
  const scalar = value => typeof value === 'string' ? value : value?._;
  return normalizeLanguage(scalar(rss?.language?.[0]) || rss?.$?.['xml:lang'] ||
    atom?.$?.['xml:lang'] || scalar(rdf?.['dc:language']?.[0]));
}

function countRecentPosts(items, now = Date.now()) {
  const start = now - ACTIVITY_DAYS * DAY;
  return deduplicateFeedItems(items).reduce((count, item) => {
    const date = Date.parse(item.original?.published?.[0] || item.pubDate);
    return count + Number(date >= start && date <= now);
  }, 0);
}

function activityLabel(count) {
  if (!Number.isInteger(count) || count < 0) return null;
  const perWeek = count * 7 / ACTIVITY_DAYS;
  if (perWeek >= 5) return '5+ posts a week';
  if (perWeek >= 2) return 'Several posts a week';
  if (perWeek >= 0.75) return 'About weekly';
  if (count >= 3) return 'About monthly';
  return count > 0 ? 'Occasional' : 'No recent posts observed';
}

function sourceIcon(title, logoUrl) {
  const words = title.match(/[\p{L}\p{N}]+/gu) || [];
  const initials = (words.length > 1 ? words.slice(0, 2).map(word => Array.from(word)[0])
    : Array.from(words[0] || '?').slice(0, 2)).join('').toLocaleUpperCase('en');
  const hue = Array.from(title.toLowerCase()).reduce((hash, char) => (hash * 31 + char.codePointAt(0)) % 360, 0);
  return { initials, hue, logoUrl: webUrl(logoUrl) };
}

function buildSourceDirectory(feeds, metadataIndex) {
  const observations = new Map((metadataIndex?.feeds || []).map(feed => [feed.url, feed]));
  const sources = feeds.map(feed => {
    const observation = observations.get(feed.url);
    const title = normalizeFeedTitle(feed.title) || 'Untitled source';
    const xmlUrl = webUrl(feed.url);
    const website = webUrl(feed.htmlUrl);
    const siteUrl = website && website !== xmlUrl ? website : null;
    const host = url => url ? new URL(url).hostname.replace(/^www\./i, '') : '';
    const domain = host(siteUrl || xmlUrl);
    const category = categoryLabels.has(feed.category) ? feed.category : null;
    const language = normalizeLanguage(feed.language) || normalizeLanguage(observation?.language);
    return {
      title, xmlUrl, siteUrl, domain, feedDomain: host(xmlUrl), category, language,
      categoryLabel: categoryLabels.get(category) || null,
      languageLabel: language ? languageNames.of(language) : null,
      activity: activityLabel(observation?.recentPostCount),
      icon: sourceIcon(title, feed.logoUrl),
    };
  }).sort((a, b) => a.title.localeCompare(b.title, 'en', { sensitivity: 'base' }));

  const options = (key, label) => Array.from(new Map(
    sources.filter(source => source[key]).map(source => [source[key], source[label]]),
  ), ([value, text]) => ({ value, text })).sort((a, b) => a.text.localeCompare(b.text, 'en'));

  return {
    feeds: sources,
    categories: options('category', 'categoryLabel'),
    languages: options('language', 'languageLabel'),
    activityDays: ACTIVITY_DAYS,
  };
}

module.exports = { buildSourceDirectory, countRecentPosts, declaredFeedLanguage, sourceIcon };

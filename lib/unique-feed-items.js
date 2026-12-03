const { decode } = require('html-entities');
const { normalizeFeedTitle } = require('./feed-title');

const trackingParameter = /^(?:utm_[a-z0-9_]+|fbclid|gclid|dclid|msclkid|mc_cid|mc_eid|igshid)$/i;

function compareLink(link) {
  const raw = typeof link === 'string' ? link.trim() : '';
  if (!raw) return {};
  try {
    const url = new URL(raw);
    if (!['http:', 'https:'].includes(url.protocol)) return { key: raw };
    const parameters = url.search ? url.search.slice(1).split('&') : [];
    const retained = parameters.filter(parameter => !trackingParameter.test(new URLSearchParams(parameter).keys().next().value));
    const tracked = retained.length < parameters.length;
    if (tracked) url.search = retained.join('&');
    return { key: url.href, url, tracked };
  } catch {
    return { key: raw };
  }
}

function normalizedText(text) {
  return text.normalize('NFC').replace(/\s+/g, ' ').trim();
}

function fingerprint(item, url) {
  if (!url || !item.pubDate || typeof item.description !== 'string') return null;
  const source = normalizedText(normalizeFeedTitle(item.source)).toLowerCase();
  const title = normalizedText(normalizeFeedTitle(item.title)).toLowerCase();
  const date = new Date(item.pubDate).getTime();
  const description = normalizedText(decode(item.description.replace(/<[^>]+>/g, ' '), { scope: 'strict' }));
  if (!source || source === 'unknown source' || !title || !Number.isFinite(date) || description.length < 80) return null;
  // Only compare different paths from the same publisher/site with matching date,
  // substantive content, and identical non-tracking query/fragment values.
  return JSON.stringify([url.host, url.search, url.hash, source, title, date, description]);
}

function preferCandidate(existing, candidate) {
  const oldPath = existing.link.url?.pathname.replace(/\/$/, '');
  const newPath = candidate.link.url?.pathname.replace(/\/$/, '');
  if (oldPath && newPath && oldPath !== newPath) {
    const suffix = /-(?:[2-9]|[1-9]\d+)$/;
    // This is only a tie-breaker after we've already proven the copies match.
    if (oldPath.replace(suffix, '') === newPath) return true;
    if (newPath.replace(suffix, '') === oldPath) return false;
  }
  return existing.link.tracked && !candidate.link.tracked;
}

function deduplicateFeedItems(items) {
  const byLink = new Map();
  const comparable = [];
  for (const item of items) {
    const link = compareLink(item.link);
    const candidate = { item, link };
    if (link.key && byLink.has(link.key)) {
      const index = byLink.get(link.key);
      if (preferCandidate(comparable[index], candidate)) comparable[index] = candidate;
    } else {
      if (link.key) byLink.set(link.key, comparable.length);
      comparable.push(candidate);
    }
  }

  const unique = [];
  const byContent = new Map();
  for (const candidate of comparable) {
    const key = fingerprint(candidate.item, candidate.link.url);
    if (key && byContent.has(key)) {
      const index = byContent.get(key);
      if (preferCandidate(unique[index], candidate)) unique[index] = candidate;
    } else {
      if (key) byContent.set(key, unique.length);
      unique.push(candidate);
    }
  }
  return unique.map(({ item }) => item);
}

module.exports = { deduplicateFeedItems };

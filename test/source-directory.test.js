const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const cheerio = require('cheerio');
const ejs = require('ejs');
const { parseOPML } = require('../lib/opml');
const { buildSourceDirectory, countRecentPosts, declaredFeedLanguage, sourceIcon } = require('../lib/source-directory');

const url = 'https://feeds.example.net/news.xml';
const fixture = '<opml><body>'
  + '<outline title="Átlas News" htmlUrl="https://www.atlas.example.org/news" xmlUrl="' + url + '"'
  + ' type="rss" category="news" language="fr-CA" defaultImageUrl="https://example.net/cover.jpg" logoUrl="https://example.net/logo.svg"/>'
  + '<outline title="Blog &amp; maps" xmlUrl="https://blog.example.org/feed" type="rss" defaultImageUrl="https://example.net/story.jpg"/>'
  + '<outline title="Jobs" xmlUrl="https://jobs.example.org/rss" htmlUrl="https://jobs.example.org/rss" category="jobs"/>'
  + '</body></opml>';

test('reads curated metadata, defaults safely, and joins declared metadata by feed URL', async () => {
  const feeds = await parseOPML(fixture);
  const directory = buildSourceDirectory(feeds, { feeds: [
    { url, language: 'en-US', recentPostCount: 7 },
    { url: 'https://blog.example.org/feed', language: 'de-DE', recentPostCount: 0 },
  ] });
  const [atlas, blog, jobs] = directory.feeds;
  assert.equal(atlas.title, 'Átlas News');
  assert.equal(atlas.siteUrl, 'https://www.atlas.example.org/news');
  assert.equal(atlas.xmlUrl, url);
  assert.equal(atlas.domain, 'atlas.example.org');
  assert.equal(atlas.feedDomain, 'feeds.example.net');
  assert.equal(atlas.categoryLabel, 'News');
  assert.equal(atlas.languageLabel, 'French');
  assert.equal(atlas.activity, 'About monthly');
  assert.equal(atlas.icon.logoUrl, 'https://example.net/logo.svg');
  assert.equal(blog.languageLabel, 'German');
  assert.equal(blog.categoryLabel, null);
  assert.equal(blog.activity, 'No recent posts observed');
  assert.equal(blog.icon.logoUrl, null);
  assert.equal(jobs.siteUrl, null);
  assert.equal(jobs.activity, null);
  assert.deepEqual(directory.categories.map(option => option.value), ['jobs', 'news']);
  assert.deepEqual(directory.languages.map(option => option.value), ['fr', 'de']);
  assert.deepEqual(sourceIcon('Átlas News', 'javascript:invalid'), { ...atlas.icon, logoUrl: null });
});

test('counts only observations inside the window and uses declared rather than inferred languages', () => {
  const make = (path, pubDate, original = {}) => ({ link: 'https://example.org/' + path, pubDate, original });
  assert.equal(countRecentPosts([
    make('a', '2026-12-04'),
    make('a?utm_source=duplicate', '2026-12-04'),
    make('b', '2026-09-05'),
    make('c', '2026-09-04'),
    make('d', '2026-12-05'),
    make('e', '2026-12-02', { published: ['2026-08-01'] }),
    make('f', 'not a date'),
  ], Date.parse('2026-12-04')), 2);
  assert.equal(declaredFeedLanguage({ rss: { channel: [{ language: ['pt-BR'] }] } }), 'pt');
  assert.equal(declaredFeedLanguage({ feed: { $: { 'xml:lang': 'ja' } } }), 'ja');
  assert.equal(declaredFeedLanguage({ 'rdf:RDF': { channel: [{ 'dc:language': ['it'] }] } }), 'it');
  assert.equal(declaredFeedLanguage({ rss: { channel: [{}] } }), null);
});

test('renders a browsable directory before scripts load, with separate website and RSS links', async () => {
  const feeds = await parseOPML(fixture);
  const html = await ejs.renderFile(path.join(__dirname, '../views/list.ejs'), {
    currentPath: '/list', briefingLink: null, ...buildSourceDirectory(feeds),
  });
  const $ = cheerio.load(html);
  assert.equal($('#source-count').text(), '3 sources');
  assert.ok($('.source-controls').is('[hidden]'));
  const first = $('.source-row').first();
  assert.equal(first.find('h2 a').attr('href'), 'https://www.atlas.example.org/news');
  assert.equal(first.find('.source-rss').attr('href'), url);
  assert.equal(first.find('.source-rss').attr('aria-label'), 'RSS for Átlas News');
  assert.ok(first.attr('data-search').includes('feeds.example.net'));
  assert.equal(first.find('.source-icon img').attr('alt'), '');
  assert.equal($('.source-row').eq(1).find('.source-icon img').length, 0);
  assert.equal($('.source-row').eq(1).find('h2 a').length, 0);
});

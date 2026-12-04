const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const cheerio = require('cheerio');
const ejs = require('ejs');
const { prepareFeedViewItem } = require('../lib/feed-view');

const now = Date.parse('2026-12-03T15:30:00Z');
const article = {
  title: 'Maps Mania - Mapping Airport Terminals',
  source: 'Maps Mania',
  author: 'Keir Clarke',
  pubDate: 'Thu, 03 Dec 2026 12:00:00 GMT',
  link: 'https://example.com/airport',
  imageUrl: 'https://example.com/terminal.png',
  description: '<p>Indoor maps &amp; navigation.</p><img src="inline.png"><p>See the terminals.</p>',
};

test('prepares a source-free headline and plain-text excerpt for HTML only', () => {
  const item = prepareFeedViewItem(article, now);
  assert.equal(item.title, 'Mapping Airport Terminals');
  assert.equal(item.source, 'Maps Mania');
  assert.equal(item.excerpt, 'Indoor maps & navigation. See the terminals.');
  assert.equal(prepareFeedViewItem({ ...article, title: 'A map - and its story' }).title, 'A map - and its story');
  assert.equal(prepareFeedViewItem({ ...article, title: 'Other Source - A map' }).title, 'Other Source - A map');
  assert.equal(article.title, 'Maps Mania - Mapping Airport Terminals');
  assert.match(article.description, /<img/);
});

test('trims long excerpts at word boundaries and omits image-only excerpts', () => {
  const text = 'Mapping airport terminals. '.repeat(20);
  const { excerpt } = prepareFeedViewItem({ ...article, description: `<p>${text}</p>` });
  assert.ok(excerpt.length <= 220);
  assert.match(excerpt, /…$/);
  assert.equal(text[excerpt.length - 1], ' ');
  assert.equal(prepareFeedViewItem({ ...article, description: '<img src="map.png"><style>img { color: red; }</style>' }).excerpt, '');
  assert.equal(prepareFeedViewItem({ ...article, description: '<a href="/article">Read more →</a>' }).excerpt, '');
});

test('shows recent relative times and keeps exact, older dates available', () => {
  const { date } = prepareFeedViewItem(article, now);
  assert.deepEqual(date, {
    label: '3h ago',
    iso: '2026-12-03T12:00:00.000Z',
    full: 'Thu, 03 Dec 2026 12:00:00 GMT',
  });
  assert.equal(prepareFeedViewItem({ ...article, pubDate: '2026-11-03' }, now).date.label, 'Nov 3, 2026');
  assert.equal(prepareFeedViewItem({ ...article, pubDate: 'unknown' }, now).date, null);
});

test('renders a single optional thumbnail and keeps the original link outside the excerpt', async () => {
  const html = await ejs.renderFile(path.join(__dirname, '../views/feeds.ejs'), {
    currentPath: '/view',
    featuredBriefing: null,
    briefingLink: {
      href: '/briefings/geofeeds-briefing-2026-12-03.md',
      label: 'Today’s briefing',
    },
    items: [
      prepareFeedViewItem(article, now),
      prepareFeedViewItem({ ...article, description: '<p>&nbsp;</p>' }, now),
    ],
  });
  const $ = cheerio.load(html);
  const [illustrated, textOnly] = $('.post-row').toArray().map(node => $(node));
  assert.equal(illustrated.find('.post-title a').text(), 'Mapping Airport Terminals');
  assert.equal(illustrated.find('time').attr('datetime'), '2026-12-03T12:00:00.000Z');
  assert.equal(illustrated.find('img').length, 1);
  assert.equal(illustrated.find('img').attr('loading'), 'lazy');
  assert.equal(illustrated.find('.post-excerpt a, .post-excerpt img').length, 0);
  assert.equal(illustrated.find('.post-excerpt + .post-read').attr('href'), article.link);
  assert.equal(illustrated.find('.post-read').text(), 'Read on Maps Mania →');
  assert.ok(textOnly.hasClass('post-row--compact'));
  assert.equal(textOnly.find('.post-thumbnail, .post-excerpt, .post-read').length, 0);
  assert.equal(textOnly.find('a').length, 1);
  assert.equal(textOnly.find('.post-title a').attr('href'), article.link);
  assert.equal(textOnly.find('.post-source').text().trim(), 'Maps Mania');
  assert.equal(textOnly.find('time').text(), '3h ago');
  assert.equal($('.masthead-logo img').attr('alt'), 'GeoFeeds');
  assert.equal($('.masthead-briefing').attr('href'), '/briefings/geofeeds-briefing-2026-12-03.md');
  assert.equal($('.masthead-briefing').text(), 'Today’s briefing');
  assert.deepEqual($('.masthead-nav a').slice(1).map((_, link) => $(link).attr('href')).get(), [
    '/briefings', '/list', '/feed', '#add-a-feed',
  ]);
  assert.equal($('footer #add-a-feed a').length, 3);
});

test('keeps the archive link when there are no briefings to feature', async () => {
  const html = await ejs.renderFile(path.join(__dirname, '../views/feeds.ejs'), {
    currentPath: '/view',
    briefingLink: null,
    featuredBriefing: null,
    items: [],
  });
  const $ = cheerio.load(html);
  assert.equal($('.masthead-briefing').length, 0);
  assert.equal($('.featured-briefing').length, 0);
  assert.equal($('.masthead-nav a[href="/briefings"]').text(), 'Briefing archive');
});

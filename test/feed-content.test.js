const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const ejs = require('ejs');
const xml2js = require('xml2js');
const { getUniqueAggregatedItems } = require('../lib/aggregation-state');
const { prepareRssTitle } = require('../lib/feed-title');
const { prepareFeedViewItem } = require('../lib/feed-view');

const canonical = {
  title: 'GRASS in EAGLE, a heavyweight for spatial science',
  link: 'https://remote-sensing.org/grass-in-eagle-a-heavyweight-for-spatial-science/',
  pubDate: 'Thu, 03 Dec 2026 07:41:36 GMT',
  source: 'Earth Observation News',
  description: 'Some tools make a nice map. GRASS GIS makes sophisticated analysis. It’s been around for decades.',
};
const copy = { ...canonical, link: canonical.link.replace(/\/$/, '-2/') };

test('collapses publisher copies with strong matching evidence and prefers the unsuffixed article', () => {
  assert.deepEqual(getUniqueAggregatedItems([{ items: [copy] }, { items: [canonical] }]), [canonical]);
  assert.deepEqual(getUniqueAggregatedItems([{ items: [canonical, copy] }]), [canonical]);
});

test('ignores known tracking parameters for matching without rewriting the retained article URL', () => {
  const clean = { ...canonical, link: canonical.link + '?q=an%20atlas&view=1' };
  const tracked = { ...clean, link: canonical.link + '?utm_source=mail&q=an%20atlas&fbclid=abc&view=1' };
  const anotherView = { ...clean, link: clean.link.replace('view=1', 'view=2') };
  assert.deepEqual(getUniqueAggregatedItems([{ items: [tracked, clean, anotherView] }]), [clean, anotherView]);
  assert.deepEqual(getUniqueAggregatedItems([{ items: [tracked] }]), [tracked]);
});

test('keeps separate issues, publishers, and articles without enough evidence', () => {
  const separateCases = [
    [canonical, { ...copy, pubDate: 'Fri, 04 Dec 2026 07:41:36 GMT' }],
    [canonical, { ...copy, source: 'Another publisher' }],
    [canonical, { ...copy, link: 'https://other.example/grass-in-eagle/' }],
    [canonical, { ...copy, description: canonical.description + ' This story adds new research findings.' }],
    [{ ...canonical, description: 'Read more' }, { ...copy, description: 'Read more' }],
    [{ ...canonical, link: '' }, { ...copy, link: '' }],
  ];
  for (const items of separateCases) {
    assert.deepEqual(getUniqueAggregatedItems([{ items }]), items);
  }
});

test('escapes RSS XML once and displays decoded titles safely from both new and older snapshots', async () => {
  const source = 'Maps &amp; Data';
  const title = 'Research &amp;amp; <em>design</em> with values < 5 and <grid>';
  const item = {
    source, title, original: {}, pubDate: canonical.pubDate,
    rssTitle: prepareRssTitle(source, title), rssLink: canonical.link, rssDescription: '',
  };
  const rss = await ejs.renderFile(path.join(__dirname, '../views/rss.ejs'), {
    items: [item], feedBaseUrl: 'https://example.org',
  });
  const expected = 'Research & design with values < 5 and <grid>';
  const parsed = (await xml2js.parseStringPromise(rss)).rss.channel[0].item[0];
  assert.match(rss, /Research &amp; design with values &lt; 5 and &lt;grid&gt;/);
  assert.equal(parsed.title[0], `Maps & Data - ${expected}`);
  const prepared = prepareFeedViewItem({ ...item, title: parsed.title[0] });
  assert.equal(prepared.title, expected);
  assert.equal(prepared.source, 'Maps & Data');
  assert.equal(prepareFeedViewItem({
    source: 'Maps &amp; Data',
    title: 'Maps &amp; Data - Research &amp; design',
  }).title, 'Research & design');
  assert.equal(prepareRssTitle('FME', 'Tips & notices'), 'FME - Tips & notices');
});

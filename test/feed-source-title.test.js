const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { parseStringPromise } = require('xml2js');
const { extractFeedItems } = require('../lib/feeds');
const { prepareFeedViewItem } = require('../lib/feed-view');
const { getCachePath, writeItemCache, readItemCache } = require('../lib/mcp-cache');

const fallbackTitle = 'Copernicus Data Space Ecosystem';
const baseUrl = 'https://dataspace.copernicus.eu/rss.xml';

test('uses the OPML title for an empty RSS channel title without overriding a real one', async () => {
  const parse = title => parseStringPromise(`<rss><channel>${title}<link>https://dataspace.copernicus.eu/</link>
    <item><title>Release notes</title><link>https://dataspace.copernicus.eu/news/example</link>
    <pubDate>${new Date().toUTCString()}</pubDate></item></channel></rss>`);
  for (const title of ['<title/>', '<title>   </title>', '']) {
    const feed = extractFeedItems(await parse(title), { baseUrl, fallbackTitle });
    assert.equal(feed.title, fallbackTitle);
    assert.equal(feed.items[0].source, fallbackTitle);
  }
  const feed = extractFeedItems(await parse('<title>Publisher name</title>'), { baseUrl, fallbackTitle });
  assert.equal(feed.items[0].source, 'Publisher name');
});

test('repairs the source label and removes its stale prefix when rendering an older snapshot', () => {
  const item = prepareFeedViewItem({
    source: 'Untitled Feed',
    title: 'Untitled Feed - New data available',
    fallbackSource: fallbackTitle,
  });
  assert.equal(item.source, fallbackTitle);
  assert.equal(item.title, 'New data available');
  assert.equal(prepareFeedViewItem({
    source: 'Publisher name', title: 'Publisher name - An update', fallbackSource: fallbackTitle,
  }).source, 'Publisher name');
});

test('updates placeholder sources on older items retained after a refresh', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'neptune-source-title-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  fs.writeFileSync(getCachePath(dir, baseUrl), '<rss/>');
  const article = { title: 'Older article', link: 'https://dataspace.copernicus.eu/news/older', pubDate: new Date().toISOString() };
  writeItemCache(dir, baseUrl, { title: 'Untitled Feed', items: [{ ...article, source: 'Untitled Feed' }] });
  const refreshed = writeItemCache(dir, baseUrl, { title: fallbackTitle, items: [] });
  assert.equal(refreshed.items[0].source, fallbackTitle);
  assert.equal(readItemCache(dir, baseUrl).items[0].source, fallbackTitle);
});

const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const cheerio = require('cheerio');
const ejs = require('ejs');
const { groupBriefingsByMonth } = require('../lib/briefing-preview');
const { buildSourceDirectory } = require('../lib/source-directory');

const briefingLink = {
  href: '/briefings/geofeeds-briefing-2026-12-03.md',
  label: 'Today’s briefing',
};
const expectedNav = [briefingLink.href, '/briefings', '/list', '/feed', '#add-a-feed'];

const pages = [
  ['feeds', '/view', { featuredBriefing: null, items: [] }, 'Latest posts'],
  ['list', '/list', buildSourceDirectory([{ title: 'Test source', url: 'https://example.com/rss' }]), 'GeoFeeds Sources'],
  ['briefings', '/briefings', { briefingCount: 1, months: groupBriefingsByMonth([
    { title: 'Sample briefing', url: briefingLink.href, dateStr: '2026-12-03', topics: [] },
  ]) }, 'GeoFeeds Briefings (1)'],
  ['briefing', briefingLink.href, { title: 'Sample briefing', html: '<h1>Sample briefing</h1>' }, 'Sample briefing'],
  ['briefing', '/briefings/geofeeds-briefing-2026-12-02.md', { title: 'Older briefing', html: '<h1>Older briefing</h1>' }, 'Older briefing'],
];

for (const [template, currentPath, pageData, heading] of pages) {
  test(`${currentPath} renders the shared masthead and its own primary heading`, async () => {
    const html = await ejs.renderFile(path.join(__dirname, '../views', template + '.ejs'), {
      currentPath, briefingLink, ...pageData,
    });
    const $ = cheerio.load(html);
    assert.equal($('header.site-masthead').length, 1);
    assert.equal($('.masthead-logo').attr('href'), '/view');
    assert.equal($('.masthead-nav .masthead-briefing').text(), briefingLink.label);
    assert.deepEqual($('.masthead-nav a').map((_, link) => $(link).attr('href')).get(), expectedNav);
    const activeLinks = $('.site-masthead [aria-current="page"]').map((_, link) => $(link).attr('href')).get();
    assert.deepEqual(activeLinks, ['/view', '/list', '/briefings', briefingLink.href].includes(currentPath) ? [currentPath] : []);
    assert.equal($('main h1').text(), heading);
    assert.equal($('h1').length, 1);
    assert.equal($('footer #add-a-feed').length, 1);
    assert.equal($('meta[name="viewport"]').attr('content'), 'width=device-width, initial-scale=1');
    assert.equal($('link[href="/styles/masthead.css"]').length, 1);
  });
}

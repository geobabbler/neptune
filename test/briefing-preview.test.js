const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const cheerio = require('cheerio');
const ejs = require('ejs');
const { extractBriefingTopics, formatBriefingDate, groupBriefingsByMonth } = require('../lib/briefing-preview');

test('extracts only the named topic section, cleans inline markdown, and caps the result at three', () => {
  const markdown = [
    '# Daily briefing', '', '## Three Topics That Stood Out', '',
    '**1. [Open mapping](https://example.com) &amp; navigation**', '', 'Story prose.', '',
    '**2. Readable *cartography***', '', 'More prose.', '',
    '**3. A third topic**', '', '**4. Not featured**', '',
    '## Top Posts', '', '**1. Not a topic**',
  ].join('\n');
  assert.deepEqual(extractBriefingTopics(markdown), ['Open mapping & navigation', 'Readable cartography', 'A third topic']);
});

test('supports older topic headings, limited issues, and issues without a topic section', () => {
  assert.deepEqual(extractBriefingTopics("## Today's Themes\n\n### 1. Mapping water\n\n---\n\n### 2. Surveying\n"), [
    'Mapping water', 'Surveying',
  ]);
  assert.deepEqual(extractBriefingTopics('## Highlights\n\n**A community map** — *Publisher*\n\n**Note on Volume**\n\n## Top Posts\n\n**Excluded**'), [
    'A community map',
  ]);
  assert.deepEqual(extractBriefingTopics('## Three Topics That Stood Out\n\n1. **Open data**\n2. **New maps**\n'), ['Open data', 'New maps']);
  assert.deepEqual(extractBriefingTopics('## Quiet Day Across the Feeds\n\nA slow weekend.\n\n## Top Posts\n\n**Not a topic**'), []);
  assert.deepEqual(extractBriefingTopics('```markdown\n## Highlights\n\n**Not a real headline**\n```'), []);
});

const today = {
  dateStr: '2026-12-03',
  title: 'Daily briefing',
  url: '/briefings/geofeeds-briefing-2026-12-03.md',
  topics: ['Open mapping & navigation', 'Readable <cartography>'],
};
const older = { dateStr: '2026-11-30', title: 'Older issue', url: '/briefings/geofeeds-briefing-2026-11-30.md', topics: [] };
const undated = { dateStr: '0000-00-00', title: 'Special issue', url: '/briefings/special.md', topics: [] };
const briefingLink = { href: today.url, label: 'Latest briefing' };

test('groups the archive newest first and makes topic-less and undated issues available', async () => {
  const months = groupBriefingsByMonth([older, undated, today]);
  assert.deepEqual(months.map(m => [m.id, m.label]), [
    ['briefings-2026-12', 'December 2026'], ['briefings-2026-11', 'November 2026'], ['briefings-undated', 'Undated'],
  ]);
  assert.equal(formatBriefingDate('2026-12-03'), 'December 3, 2026');
  assert.equal(formatBriefingDate('2026-02-30'), null);
  const html = await ejs.renderFile(path.join(__dirname, '../views/briefings.ejs'), {
    months, briefingCount: 3, currentPath: '/briefings', briefingLink,
  });
  const $ = cheerio.load(html);
  assert.deepEqual($('.briefing-month-jump a').map((_, link) => $(link).attr('href')).get(), [
    '#briefings-2026-12', '#briefings-2026-11', '#briefings-undated',
  ]);
  assert.equal($('.briefing-archive-entry time').first().text(), 'December 3, 2026');
  assert.equal($('.briefing-archive-entry').first().find('a').attr('href'), today.url);
  assert.deepEqual($('.briefing-archive-entry li').map((_, li) => $(li).text()).get(), today.topics);
  assert.equal($('.briefing-archive-entry').eq(1).find('ul').length, 0);
  assert.equal($('.briefing-archive-entry').last().find('a').text().trim(), 'Special issue');
});

test('renders the featured card before news and keeps its date and link without topic data', async () => {
  for (const topics of [today.topics, []]) {
    const html = await ejs.renderFile(path.join(__dirname, '../views/feeds.ejs'), {
      currentPath: '/view', briefingLink, items: [],
      featuredBriefing: { ...briefingLink, dateStr: today.dateStr, dateLabel: 'December 3, 2026', topics },
    });
    const $ = cheerio.load(html);
    assert.equal($('.featured-briefing + .post-list').length, 1);
    assert.equal($('.featured-briefing h2').text(), 'Latest briefing');
    assert.equal($('.featured-briefing time').attr('datetime'), today.dateStr);
    assert.equal($('.featured-briefing-link').attr('href'), today.url);
    assert.deepEqual($('.featured-briefing li').map((_, li) => $(li).text()).get(), topics);
  }
});

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { getLatestBriefingLink } = require('../lib/briefing-link');

test('selects a published briefing using the Eastern editorial date', async t => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'neptune-briefing-link-'));
  t.after(() => fs.rm(dir, { recursive: true, force: true }));
  await Promise.all([
    fs.writeFile(path.join(dir, 'geofeeds-briefing-2026-12-02.md'), ''),
    fs.writeFile(path.join(dir, 'geofeeds-briefing-2026-12-03.md'), ''),
    fs.writeFile(path.join(dir, 'geofeeds-briefing-2026-12-07.md'), ''),
    fs.writeFile(path.join(dir, 'other.md'), ''),
    fs.mkdir(path.join(dir, 'geofeeds-briefing-2026-12-04.md')),
  ]);

  assert.deepEqual(await getLatestBriefingLink(dir, new Date('2026-12-04T04:59:00Z')), {
    href: '/briefings/geofeeds-briefing-2026-12-03.md',
    label: 'Today’s briefing',
    filename: 'geofeeds-briefing-2026-12-03.md',
    dateStr: '2026-12-03',
  });
  assert.deepEqual(await getLatestBriefingLink(dir, new Date('2026-12-04T05:00:00Z')), {
    href: '/briefings/geofeeds-briefing-2026-12-03.md',
    label: 'Latest briefing',
    filename: 'geofeeds-briefing-2026-12-03.md',
    dateStr: '2026-12-03',
  });
  assert.equal(await getLatestBriefingLink(dir, new Date('2026-12-01T12:00:00Z')), null);
  assert.equal(await getLatestBriefingLink(path.join(dir, 'missing')), null);
});

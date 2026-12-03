const { readdir } = require('node:fs/promises');

const publicationDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/New_York',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

async function getLatestBriefingLink(directory, now = new Date()) {
  const parts = Object.fromEntries(publicationDate.formatToParts(now).map(({ type, value }) => [type, value]));
  const today = `${parts.year}-${parts.month}-${parts.day}`;
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }

  let latest = null;
  for (const entry of entries) {
    if (!entry.isFile()) continue;
    const date = entry.name.match(/^geofeeds-briefing-(\d{4}-\d{2}-\d{2})\.md$/)?.[1];
    if (date && date <= today && (!latest || date > latest.date)) {
      latest = { date, filename: entry.name };
    }
  }
  if (!latest) return null;

  return {
    href: `/briefings/${encodeURIComponent(latest.filename)}`,
    label: latest.date === today ? 'Today’s briefing' : 'Latest briefing',
    filename: latest.filename,
    dateStr: latest.date,
  };
}

module.exports = { getLatestBriefingLink };

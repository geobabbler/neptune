const cheerio = require('cheerio');
const { marked } = require('marked');

const topicSection = /^(?:(?:(?:one|two|three) )?topics?(?: that stood out)?|today['’]s themes|highlights?|what stood out|the story that stood out|what came through)$/i;
const topicNumber = /^\d+[.)]\s+/;
const topicLead = /^(?:\d+[.)]\s+)?\*\*(.+?)\*\*(?:\s+[—–-]\s+\*[^*]+\*)?\s*$/;
const reservedLead = /^(?:why this matters|note on volume|also in the window|top (?:\d+|five) posts)\b/i;
const dayFormat = new Intl.DateTimeFormat('en-US', {
  month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC',
});
const monthFormat = new Intl.DateTimeFormat('en-US', {
  month: 'long', year: 'numeric', timeZone: 'UTC',
});

function extractBriefingTopics(markdown) {
  const tokens = marked.lexer(markdown);
  const start = tokens.findIndex(token => token.type === 'heading' && token.depth === 2 && topicSection.test(token.text.trim()));
  if (start < 0) return [];

  const topics = [];
  const addTopic = raw => {
    if (!raw) return;
    const $ = cheerio.load(marked.parseInline(raw.replace(topicNumber, '')), null, false);
    $('script, style').remove();
    const title = $.root().text().replace(/\s+/g, ' ').trim();
    if (title && !reservedLead.test(title) && !topics.includes(title)) topics.push(title);
  };
  for (let i = start + 1; i < tokens.length && topics.length < 3; i++) {
    const token = tokens[i];
    if (token.type === 'heading' && token.depth <= 2) break;
    if (token.type === 'heading' && token.depth === 3) addTopic(token.text);
    if (token.type === 'paragraph') addTopic(token.text.split('\n', 1)[0].match(topicLead)?.[1]);
    if (token.type === 'list' && token.ordered) {
      for (const item of token.items) {
        addTopic(item.text.split('\n', 1)[0].match(topicLead)?.[1]);
        if (topics.length === 3) break;
      }
    }
  }
  return topics;
}

function parseBriefingDate(dateStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr) || dateStr === '0000-00-00') return null;
  const date = new Date(`${dateStr}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === dateStr ? date : null;
}

function formatBriefingDate(dateStr) {
  const date = parseBriefingDate(dateStr);
  return date ? dayFormat.format(date) : null;
}

function groupBriefingsByMonth(briefings) {
  const months = new Map();
  const ordered = [...briefings].sort((a, b) => b.dateStr.localeCompare(a.dateStr));
  for (const briefing of ordered) {
    const date = parseBriefingDate(briefing.dateStr);
    const key = date ? briefing.dateStr.slice(0, 7) : 'undated';
    if (!months.has(key)) {
      months.set(key, {
        id: `briefings-${key}`,
        label: date ? monthFormat.format(date) : 'Undated',
        entries: [],
      });
    }
    months.get(key).entries.push({
      ...briefing,
      dateLabel: date ? dayFormat.format(date) : null,
    });
  }
  const undated = months.get('undated');
  months.delete('undated');
  return undated ? [...months.values(), undated] : [...months.values()];
}

module.exports = { extractBriefingTopics, formatBriefingDate, groupBriefingsByMonth };

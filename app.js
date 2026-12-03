const express = require('express');
const https = require('https');
const { randomUUID } = require('crypto');
const xml2js = require('xml2js');
const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');
const { Builder } = require('xml2js');
const schedule = require('node-schedule');
const ejs = require('ejs');
const RSS = require('rss');
const { decode } = require('html-entities');
const { marked } = require('marked');
const CONFIG = require('./config');
const { getFeedMetadata } = require('./lib/opml');
const { summarizeText, extractFeedItems, extractImageUrl, extractImageFromHtml, isValidImageUrl, resolveImageUrl, enrichItemsMissingImages } = require('./lib/feeds');
const { fetchAndCacheFeed } = require('./lib/feed-fetch');
const {
  writeAggregationState,
  getUniqueAggregatedItems,
} = require('./lib/aggregation-state');
const { buildServiceMetadata } = require('./lib/service-metadata');
const { prepareFeedViewItem } = require('./lib/feed-view');
const { getLatestBriefingLink } = require('./lib/briefing-link');
const { extractBriefingTopics, formatBriefingDate, groupBriefingsByMonth } = require('./lib/briefing-preview');

// MCP Server imports
const { Server } = require('@modelcontextprotocol/sdk/server/index.js');
const { StreamableHTTPServerTransport } = require('@modelcontextprotocol/sdk/server/streamableHttp.js');
const { DeprecatedSSEServerTransport, legacySseDeprecation } = require('./lib/sse-deprecation');
const {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  isInitializeRequest,
} = require('@modelcontextprotocol/sdk/types.js');
const mcpHelpers = require('./mcp-helpers.js');
const mcpCache = require('./lib/mcp-cache');
const NEPTUNE_MCP_TOOLS = require('./lib/mcp-tools-metadata');

// MCP Response Helpers
const createMcpErrorResponse = (message) => ({
  content: [
    {
      type: 'text',
      text: message,
    },
  ],
  isError: true,
});

const createMcpTextResponse = (data) => ({
  content: [
    {
      type: 'text',
      text: JSON.stringify(data, null, 2),
    },
  ],
});

const app = express();
const port = CONFIG.PORT;

// CLI options
const cliArgs = process.argv.slice(2);
const randomFeedsArg = cliArgs.find(arg => arg.startsWith('--random-feeds='));
const RANDOM_FEED_COUNT = randomFeedsArg
  ? parseInt(randomFeedsArg.split('=')[1], 10) || null
  : null;

// Add EJS configuration
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware for parsing JSON (needed for MCP messages)
app.use(legacySseDeprecation);
app.use(express.json());

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Directory for cache and output
const cacheDir = path.join(__dirname, 'cache');
const outputDir = path.join(__dirname, 'output');
const briefingsDir = path.join(__dirname, 'briefings');

// Ensure directories exist
if (!fs.existsSync(cacheDir)) fs.mkdirSync(cacheDir);
if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir);

// Minimal content filtering (strip HTML tags from titles)
const filterFeedContent = (feedXml) => {
  const $ = cheerio.load(feedXml, { xmlMode: true });
  $('title').each((_, elem) => {
    const text = $(elem).text();
    $(elem).text(text.replace(/<[^>]+>/g, ''));
  });
  return $.xml();
};

// Cached OPML host → title map for renderFeeds
let opmlSourceByHostCache = null;
let opmlSourceByHostMtimeMs = 0;

const getOpmlSourceByHost = async () => {
  const opmlFile = path.join(__dirname, 'feeds.opml');

  try {
    if (!fs.existsSync(opmlFile)) {
      return {};
    }

    const stats = fs.statSync(opmlFile);
    const mtimeMs = stats.mtimeMs;

    // Return cached map if file hasn't changed
    if (opmlSourceByHostCache && opmlSourceByHostMtimeMs === mtimeMs) {
      return opmlSourceByHostCache;
    }

    const opmlContent = fs.readFileSync(opmlFile, 'utf8');
    const opmlResult = await xml2js.parseStringPromise(opmlContent);
    const outlines = opmlResult.opml?.body?.[0]?.outline || [];

    const map = {};
    outlines.forEach((outline) => {
      if (outline.$ && outline.$.xmlUrl) {
        const xmlUrl = outline.$.xmlUrl;
        const title = outline.$.title || outline.$.text || 'Untitled';
        try {
          const urlObj = new URL(xmlUrl);
          const host = urlObj.hostname;
          if (host && !map[host]) {
            map[host] = title;
          }
        } catch (e) {
          // Ignore malformed URLs in OPML
        }
      }
    });

    opmlSourceByHostCache = map;
    opmlSourceByHostMtimeMs = mtimeMs;
    return map;
  } catch (e) {
    console.warn('Warning: could not build OPML source map for renderFeeds:', e.message);
    return {};
  }
};

// Aggregate and render feeds
// This is used for the `/view` HTML endpoint by reading the aggregated RSS
// and turning it into a simple list of items for the template.
const renderFeeds = async (rssFeed) => {
  // Parse the aggregated RSS
  const result = await xml2js.parseStringPromise(rssFeed);

  // Get cached host → title map from OPML
  const opmlSourceByHost = await getOpmlSourceByHost();

  const items = result.rss.channel[0].item || [];
  const now = Date.now();
  const feedItems = items.map((item) => {
    // Extract enclosure image URL if present
    let imageUrl = null;
    if (item.enclosure && Array.isArray(item.enclosure)) {
      const enclosure = item.enclosure[0]; // Take first enclosure
      const type = enclosure.$.type || enclosure.type || '';
      if (type.startsWith('image/')) {
        imageUrl = enclosure.$.url || enclosure.url || '';
      }
    }

    const itemLink = item.link ? item.link[0] : null;
    const description = item.description ? item.description[0] : '';

    // Fallback: description HTML may contain a featured image (older aggregated feeds)
    if (!imageUrl && description) {
      imageUrl = extractImageFromHtml(description, itemLink);
    }

    // Determine source:
    // 1. Prefer <source> element from aggregated RSS
    // 2. Fallback to OPML feed title based on link hostname
    // 3. Last resort: "Unknown source"
    let source = 'Unknown source';
    if (item.source && Array.isArray(item.source) && item.source[0]) {
      const srcNode = item.source[0];
      if (typeof srcNode === 'string') {
        source = srcNode;
      } else if (srcNode._) {
        source = srcNode._;
      }
    } else if (item.link && item.link[0]) {
      try {
        const linkUrl = new URL(item.link[0]);
        const host = linkUrl.hostname;
        if (host && opmlSourceByHost[host]) {
          source = opmlSourceByHost[host];
        }
      } catch (e) {
        // If link is not a valid absolute URL, keep existing source value
      }
    }
    
    return {
      title: item.title ? item.title[0] : 'No title',
      description,
      link: itemLink,
      pubDate: item.pubDate ? item.pubDate[0] : null,
      source,
      author: item.author ? item.author[0] :
        item['dc:creator'] ? item['dc:creator'][0] : null,
      imageUrl: imageUrl || null
    };
  });

  // Sort items by publication date (newest first)
  feedItems.sort((a, b) => {
    const dateA = Date.parse(a.pubDate);
    const dateB = Date.parse(b.pubDate);
    if (!Number.isFinite(dateA)) return Number.isFinite(dateB) ? 1 : 0;
    if (!Number.isFinite(dateB)) return -1;
    return dateB - dateA;
  });

  return feedItems.map(item => prepareFeedViewItem(item, now));
};

async function getMastheadData(currentPath) {
  const briefingLink = await getLatestBriefingLink(briefingsDir).catch(error => {
    console.warn('Could not resolve latest briefing for masthead:', error.message);
    return null;
  });
  return { currentPath, briefingLink };
}

async function getFeedViewData(rssFeed) {
  const [items, masthead] = await Promise.all([renderFeeds(rssFeed), getMastheadData('/view')]);
  const { briefingLink } = masthead;
  let featuredBriefing = null;
  if (briefingLink) {
    let topics = [];
    try {
      const markdown = await fs.promises.readFile(path.join(briefingsDir, briefingLink.filename), 'utf8');
      topics = extractBriefingTopics(markdown);
    } catch (error) {
      console.warn('Could not load featured briefing topics:', error.message);
    }
    featuredBriefing = {
      ...briefingLink,
      dateLabel: formatBriefingDate(briefingLink.dateStr),
      topics,
    };
  }
  return { items, featuredBriefing, ...masthead };
}

// Main aggregation function
const aggregateFeeds = async (useCache = true, lastRefreshTime = null) => {
  try {
    const opmlFile = path.join(__dirname, 'feeds.opml');
    const feeds = await getFeedMetadata(opmlFile);

    console.log(`Found ${feeds.length} feeds in OPML`);

    // Optional: test mode to aggregate a random subset of feeds
    let selectedFeeds = feeds;
    if (RANDOM_FEED_COUNT && RANDOM_FEED_COUNT > 0 && RANDOM_FEED_COUNT < feeds.length) {
      selectedFeeds = [...feeds].sort(() => Math.random() - 0.5).slice(0, RANDOM_FEED_COUNT);
      console.log(
        `Random feed test mode enabled: aggregating ${selectedFeeds.length} of ${feeds.length} feeds`,
      );
    }

    const openstreetmapFeed = feeds.find(f => f.url && f.url.includes('openstreetmap.us'));
    if (openstreetmapFeed) {
      console.log(`OpenStreetMap US feed found: ${openstreetmapFeed.url}, title: ${openstreetmapFeed.title}`);
    } else {
      console.log('OpenStreetMap US feed NOT found in parsed feeds');
      console.log('Sample feed URLs:', feeds.slice(0, 3).map(f => f.url));
    }

    const aggregatedFeeds = [];
    const feedMetadataForIndex = []; // Track metadata for MCP index

    // Process feeds with a simple concurrency limit for better performance
    const concurrencyLimit = CONFIG.AGGREGATION_CONCURRENCY;
    for (let i = 0; i < selectedFeeds.length; i += concurrencyLimit) {
      const chunk = selectedFeeds.slice(i, i + concurrencyLimit);

      await Promise.all(
        chunk.map(async (feed) => {
          const url = feed.url;
          const defaultImageUrl = feed.defaultImageUrl || null;
          const feedTitle = feed.title || url;

          const cachePath = mcpHelpers.getCachePath(cacheDir, url);
          let feedData;

          if (useCache && fs.existsSync(cachePath)) {
            feedData = fs.readFileSync(cachePath, 'utf8');
          } else {
            feedData = await fetchAndCacheFeed(url, cachePath, cacheDir, {
              skipConditional: process.env.FEED_FETCH_FORCE_FULL === '1',
            });
          }

          if (feedData) {
            try {
              const filteredData = filterFeedContent(feedData);
              const parsedFeed = await xml2js.parseStringPromise(filteredData);

              // Determine feed type and extract items (shared helper)
              const feedInfo = extractFeedItems(parsedFeed, {
                baseUrl: url,
                monthsBack: CONFIG.FEED_MONTHS_BACK,
              });

              if (feedInfo && feedInfo.items.length > 0) {
                // WordPress and similar feeds often omit featured images in RSS; try post page og:image first
                feedInfo.items = await enrichItemsMissingImages(feedInfo.items);

                // OPML default image is last resort (after RSS + page fetch)
                if (defaultImageUrl && isValidImageUrl(defaultImageUrl)) {
                  feedInfo.items = feedInfo.items.map((item) => ({
                    ...item,
                    imageUrl: item.imageUrl || defaultImageUrl,
                  }));
                }

                // Write MCP cache files (metadata index and item cache; may merge with prior cache)
                try {
                  const mergedForAgg =
                    mcpCache.writeItemCache(cacheDir, url, feedInfo, {
                      monthsBack: CONFIG.FEED_MONTHS_BACK,
                      maxMergedItems: CONFIG.FEED_MAX_MERGED_ITEMS,
                    }) ?? feedInfo;

                  feedMetadataForIndex.push({
                    url,
                    title: feedTitle,
                    itemCount: mergedForAgg.items.length,
                    lastUpdated: fs.existsSync(cachePath)
                      ? fs.statSync(cachePath).mtime.toISOString()
                      : new Date().toISOString(),
                  });

                  aggregatedFeeds.push(mergedForAgg);
                } catch (cacheError) {
                  // Non-fatal - log but don't fail aggregation
                  console.warn(`Warning: Failed to write MCP cache for ${feedTitle}:`, cacheError.message);
                  aggregatedFeeds.push(feedInfo);
                }
                console.log(`✓ Processed ${feedTitle}: ${feedInfo.items.length} items`);
              } else if (feedInfo && feedInfo.items.length === 0) {
                console.log(
                  `⚠ Feed ${feedTitle} has no items after filtering (likely all items are older than 12 months)`,
                );
              } else if (!feedInfo) {
                console.log(`⚠ Feed ${feedTitle} could not be parsed or has unsupported format`);
              }
            } catch (error) {
              console.error(`✗ Error processing feed ${feedTitle}:`, error.message);
              if (error.stack) {
                console.error(error.stack);
              }
            }
          } else {
            console.log(`✗ Feed ${feedTitle} could not be fetched or cached`);
          }
        }),
      );
    }

    // Write MCP metadata index (for fast feed listing)
    try {
      mcpCache.writeMetadataIndex(cacheDir, feedMetadataForIndex);
    } catch (cacheError) {
      // Non-fatal - log but don't fail aggregation
      console.warn('Warning: Failed to write MCP metadata index:', cacheError.message);
    }

    // Generate RSS output
    const rssFeed = await generateRSSFeed(aggregatedFeeds);
    const rssFile = path.join(outputDir, 'aggregated.xml');
    fs.writeFileSync(rssFile, rssFeed);

    // Generate HTML output based on the generated RSS feed
    const html = await ejs.renderFile(
      path.join(__dirname, 'views', 'feeds.ejs'),
      await getFeedViewData(rssFeed)
    );
    const outputFile = path.join(outputDir, 'aggregated.html');
    fs.writeFileSync(outputFile, html);

    writeAggregationState(outputDir, {
      opmlCount: feeds.length,
      cachedCount: feedMetadataForIndex.length,
      aggregatedFeeds,
      monthsBack: CONFIG.FEED_MONTHS_BACK,
    });

    console.log('Aggregation completed successfully.');
  } catch (error) {
    console.error('Error during aggregation:', error);
  }
};

// (Summarization and feed extraction helpers are now centralized in lib/feeds)

/** Encode path segments so URL attributes satisfy strict RSS/XML validators (no raw non-ASCII in path). */
function toAsciiRssUrl(url) {
  if (!url || typeof url !== 'string') return '';
  try {
    const u = new URL(url.trim());
    const encodedPath = u.pathname
      .split('/')
      .map((seg) => {
        if (!seg) return '';
        try {
          return encodeURIComponent(decodeURIComponent(seg.replace(/\+/g, '%20')));
        } catch {
          return encodeURIComponent(seg);
        }
      })
      .join('/');
    const search = u.search || '';
    const hash = u.hash || '';
    return `${u.protocol}//${u.host}${encodedPath}${search}${hash}`;
  } catch {
    try {
      return encodeURI(url.trim());
    } catch {
      return '';
    }
  }
}

function escapeForRssCDATA(s) {
  // Prevent `]]>` from terminating the CDATA section (must not appear as a literal triple in one CDATA).
  return String(s || '').replace(/\]\]>/g, ']\u2060]\u2060>');
}

/** Bare `&` in HTML snippets breaks feed validators (“Named entity expected”). Leave valid refs like &amp; / &#8212; intact. */
function escapeInvalidAmpersandsInHtml(html) {
  return String(html || '').replace(
    /&(?!(?:#\d{1,7}|#x[\da-fA-F]{1,6}|[a-zA-Z][a-zA-Z0-9]{0,127});)/g,
    '&amp;'
  );
}

function escapeXmlText(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/** Plain-text RSS titles: HTML-like content confuses interoperability checks; normalize then XML-escape. */
function prepareRssTitle(source, title) {
  let t = `${source || ''} - ${title || ''}`;
  try {
    t = decode(t);
  } catch {
    // keep raw t
  }
  t = t.replace(/<[^>]*>/g, '');
  return escapeXmlText(t);
}

/** Wrap snippet so validators do not treat leading "--" etc. as a malformed HTML fragment root. */
function prepareRssDescription(html) {
  const sanitized = escapeInvalidAmpersandsInHtml(html || '');
  const inner = escapeForRssCDATA(sanitized);
  return `<div xmlns="http://www.w3.org/1999/xhtml">${inner}</div>`;
}

// Generate aggregated RSS feed
const generateRSSFeed = async (feeds) => {
  const uniqueItems = getUniqueAggregatedItems(feeds);

  // Sort by publication date (newest first)
  uniqueItems.sort((a, b) => {
    const dateA = a.original.pubDate ? new Date(a.original.pubDate[0]) : new Date(0);
    const dateB = b.original.pubDate ? new Date(b.original.pubDate[0]) : new Date(0);
    return dateB - dateA;
  });

  const rssItems = uniqueItems.map((item) => {
    const linkEnc = item.link ? toAsciiRssUrl(item.link) : '';
    const imgEnc =
      item.imageUrl && typeof item.imageUrl === 'string' ? toAsciiRssUrl(item.imageUrl) : '';
    return {
      ...item,
      rssTitle: prepareRssTitle(item.source, item.title),
      rssDescription: prepareRssDescription(item.description),
      rssLink: linkEnc || item.link,
      rssImageUrl: imgEnc || null,
    };
  });

  // Generate RSS using EJS template
  return await ejs.renderFile(
    path.join(__dirname, 'views', 'rss.ejs'),
    {
      items: rssItems,
      feedBaseUrl: CONFIG.PUBLIC_SITE_URL,
    }
  );
};

// Schedule aggregation using configurable cron expression
schedule.scheduleJob(CONFIG.AGGREGATION_CRON, () => {
  console.log('Scheduled aggregation job started at:', new Date().toLocaleString());
  aggregateFeeds(false);
});

// Rebuild method to forcefully regenerate feeds without using cache
app.post('/rebuild', async (req, res) => {
  try {
    console.log('Rebuild triggered: Regenerating feeds from source.');
    await aggregateFeeds(false);
    res.status(200).send('Rebuild completed successfully.');
  } catch (error) {
    console.error('Error during rebuild:', error.message);
    res.status(500).send('Error during rebuild.');
  }
});

// Endpoint to serve the aggregated HTML
app.get('/view', async (req, res) => {
  try {
    const rssFile = path.join(outputDir, 'aggregated.xml');
    if (!fs.existsSync(rssFile)) {
      return res.status(500).send('Aggregated RSS feed is not available.');
    }

    const rssFeed = fs.readFileSync(rssFile, 'utf8');
    res.render('feeds', await getFeedViewData(rssFeed));
  } catch (error) {
    console.error('Error rendering feeds:', error);
    res.status(500).send('Error rendering feeds.');
  }
});

// Endpoint to serve the aggregated RSS feed (canonical URL; query strings redirect for atom:link interoperability)
app.get('/feed', async (req, res) => {
  try {
    if (req.originalUrl.includes('?')) {
      return res.redirect(301, `${CONFIG.PUBLIC_SITE_URL}/feed`);
    }

    const rssFile = path.join(outputDir, 'aggregated.xml');
    if (!fs.existsSync(rssFile)) {
      return res.status(404).send('Feed not found.');
    }

    res.set('Content-Type', 'application/xml');
    res.send(fs.readFileSync(rssFile, 'utf8'));
  } catch (error) {
    console.error('Error serving RSS feed:', error);
    res.status(500).send('Error serving RSS feed.');
  }
});

// Initial rebuild to ensure feeds are up to date
(async () => {
  console.log('Initial rebuild on startup...');
  await aggregateFeeds(false);
})();

// Add this function to parse OPML and return feed info
const getFeedList = async () => {
  const opmlFile = path.join(__dirname, 'feeds.opml');
  try {
    const feeds = await getFeedMetadata(opmlFile);
    return feeds
      .map(feed => ({
        title: feed.title,
        // For the list page, we want a link users can click; prefer htmlUrl if present,
        // otherwise fall back to xmlUrl. Since lib/opml only exposes xmlUrl, we use that here.
        xmlUrl: feed.url,
      }))
      .sort((a, b) => a.title.localeCompare(b.title)); // Sort alphabetically
  } catch (error) {
    console.error('Error parsing OPML:', error);
    return [];
  }
};

// Update the endpoint to handle async function
app.get('/list', async (req, res) => {
  try {
    const feeds = await getFeedList();
    const html = await ejs.renderFile(
      path.join(__dirname, 'views', 'list.ejs'),
      { feeds, ...await getMastheadData('/list') }
    );
    res.send(html);
  } catch (error) {
    console.error('Error generating feed list:', error);
    res.status(500).send('Error generating feed list');
  }
});

// Briefings list - reads files from briefings folder, extracts document title from first # heading
const getBriefingsList = async ({ includeTopics = false } = {}) => {
  if (!fs.existsSync(briefingsDir)) return [];
  const files = fs.readdirSync(briefingsDir).filter((f) => f.endsWith('.md'));
  const briefings = [];
  for (const file of files) {
    const filePath = path.join(briefingsDir, file);
    let title = file;
    let topics = [];
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      const match = content.match(/^#\s+(.+)$/m);
      if (match) title = match[1].trim();
      if (includeTopics) topics = extractBriefingTopics(content);
    } catch {
      // fallback to filename without extension
      title = path.basename(file, '.md');
    }
    const dateMatch = file.match(/geofeeds-briefing-(\d{4}-\d{2}-\d{2})\.md$/);
    const dateStr = dateMatch ? dateMatch[1] : '0000-00-00';

    briefings.push({
      title,
      filename: file,
      url: `/briefings/${encodeURIComponent(file)}`,
      dateStr,
      ...(includeTopics ? { topics } : {}),
    });
  }
  // Sort by date descending (most recent first)
  briefings.sort((a, b) => b.dateStr.localeCompare(a.dateStr));
  return briefings;
};

/**
 * Plain text from markdown rendered like GET /briefings/:filename — first maxLen
 * chars of the concatenated textual content of marked.parse output (word-truncated).
 */
const briefingPlainFromRenderedHtml = (markdown, maxLen = 1000) => {
  if (!markdown || typeof markdown !== 'string') return '';
  try {
    const fragment = marked.parse(markdown);
    const $ = cheerio.load(`<div id="rss-brief-root">${fragment}</div>`, null, false);
    const rawText = $('#rss-brief-root').text() || '';
    const text = rawText.replace(/\s+/g, ' ').trim();
    return summarizeText(text, maxLen);
  } catch {
    return '';
  }
};

app.get('/briefings', async (req, res) => {
  try {
    const briefings = await getBriefingsList({ includeTopics: true });
    const html = await ejs.renderFile(
      path.join(__dirname, 'views', 'briefings.ejs'),
      {
        briefingCount: briefings.length,
        months: groupBriefingsByMonth(briefings),
        ...await getMastheadData('/briefings'),
      }
    );
    res.send(html);
  } catch (error) {
    console.error('Error generating briefings list:', error);
    res.status(500).send('Error generating briefings list');
  }
});

app.get('/briefings/feed', async (req, res) => {
  try {
    const briefings = await getBriefingsList();
    const proto = (req.headers['x-forwarded-proto'] || req.protocol || 'http').split(',')[0].trim();
    const host = req.get('host') || `localhost:${CONFIG.PORT}`;
    const baseUrl = `${proto}://${host}`.replace(/\/$/, '');

    const channel = {
      title: 'GeoFeeds Briefings',
      description:
        'Neptune-generated GeoFeeds briefings archived as markdown.',
      link: `${baseUrl}/briefings`,
      selfLink: `${baseUrl}/briefings/feed`,
      lastBuildDate: new Date().toUTCString(),
    };

    const items = briefings.map((b) => {
      const filePath = path.join(briefingsDir, b.filename);
      let raw = '';
      try {
        raw = fs.readFileSync(filePath, 'utf8');
      } catch {
        raw = '';
      }

      let description = raw ? briefingPlainFromRenderedHtml(raw, 1000) : '';
      if (!description) {
        description = `Briefing: ${b.title}`;
      }

      let pubDate;
      if (b.dateStr && b.dateStr !== '0000-00-00') {
        pubDate = new Date(`${b.dateStr}T12:00:00.000Z`);
      } else {
        try {
          pubDate = fs.statSync(filePath).mtime;
        } catch {
          pubDate = new Date();
        }
      }

      return {
        title: b.title,
        link: `${baseUrl}${b.url}`,
        description,
        pubDate,
      };
    });

    const xml = await ejs.renderFile(
      path.join(__dirname, 'views', 'briefings-rss.ejs'),
      { channel, items },
      { async: true },
    );
    res.set('Content-Type', 'application/rss+xml; charset=utf-8');
    res.send(xml);
  } catch (error) {
    console.error('Error generating briefings RSS:', error);
    res.status(500).send('Error generating briefings feed');
  }
});

app.get('/briefings/:filename', async (req, res) => {
  const filename = req.params.filename;
  if (filename.includes('..') || path.isAbsolute(filename)) {
    return res.status(400).send('Invalid filename');
  }
  const filePath = path.join(briefingsDir, filename);
  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    return res.status(404).send('Briefing not found');
  }
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const titleMatch = content.match(/^#\s+(.+)$/m);
    const title = titleMatch ? titleMatch[1].trim() : path.basename(filename, '.md');
    const html = marked.parse(content);
    const masthead = await getMastheadData(`/briefings/${encodeURIComponent(filename)}`);
    res.render('briefing', { title, html, ...masthead });
  } catch (error) {
    console.error('Error rendering briefing:', error);
    res.status(500).send('Error rendering briefing');
  }
});

// Add this route at the top of your route definitions
app.get('/', (req, res) => {
  res.redirect(301, '/view');
});

// Add near other endpoints
app.get('/version', (req, res) => {
    const packageJson = require('./package.json');
    res.json({
        name: packageJson.name,
        version: packageJson.version,
        description: packageJson.description
    });
});

const packageJson = require('./package.json');

const getServiceMetadataPayload = async () =>
  buildServiceMetadata({
    outputDir,
    cacheDir,
    opmlFile: path.join(__dirname, 'feeds.opml'),
    packageJson,
    config: CONFIG,
  });

app.get('/metadata', async (req, res) => {
  try {
    res.json(await getServiceMetadataPayload());
  } catch (error) {
    console.error('Error serving metadata:', error);
    res.status(500).json({ error: 'Error serving metadata.' });
  }
});

// ============================================================================
// MCP Server Setup (Streamable HTTP Transport)
// ============================================================================

// Factory to create a configured MCP server (used for both Streamable HTTP and legacy SSE)
function createNeptuneMcpServer() {
  const server = new Server(
    {
      name: 'neptune-feed-cache',
      version: '1.0.0',
    },
    {
      capabilities: {
        tools: {},
      },
    }
  );

  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: NEPTUNE_MCP_TOOLS,
  }));

  // Handle tool calls
  server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  const opmlFile = path.join(__dirname, 'feeds.opml');

  try {
    switch (name) {
      case 'list_cached_feeds': {
        const feeds = await mcpHelpers.getAllCachedFeeds(cacheDir, opmlFile);
        return createMcpTextResponse(feeds);
      }

      case 'get_feed_items': {
        const { feedUrl, limit = 50 } = args;
        const cachePath = mcpHelpers.getCachePath(cacheDir, feedUrl);
        
        // Try item cache first (optimized path)
        let feedInfo = await mcpHelpers.getFeedItemsWithCache(cacheDir, feedUrl, null);
        
        // Fallback to parsing XML if cache miss
        if (!feedInfo) {
          const parsedFeed = await mcpHelpers.parseCachedFeed(cachePath);
          
          if (!parsedFeed) {
            return createMcpErrorResponse(`Feed not found in cache: ${feedUrl}`);
          }

          feedInfo = await mcpHelpers.getFeedItemsWithCache(cacheDir, feedUrl, parsedFeed);
          if (!feedInfo) {
            return createMcpErrorResponse(`Could not parse feed: ${feedUrl}`);
          }
        }

        const items = feedInfo.items.slice(0, limit);
        return createMcpTextResponse({
          feed: {
            title: feedInfo.title,
            link: feedInfo.link,
          },
          items: items,
          totalItems: feedInfo.items.length,
          returnedItems: items.length,
        });
      }

      case 'search_feed_items': {
        const {
          query,
          limit = 20,
          useWordBoundary = true,
          fuzzyTolerance = 1,
          dateFrom = null,
          dateTo = null,
          feedUrls = null,
          perFeedLimit = 10,
          maxDescriptionLength = 300,
          compact = false,
          includeOriginal = false
        } = args;

        const searchResult = await mcpHelpers.searchCachedFeeds(
          cacheDir,
          opmlFile,
          query,
          limit,
          {
            useWordBoundary,
            fuzzyTolerance: Math.max(0, Math.min(2, fuzzyTolerance)), // Clamp between 0-2
            dateFrom,
            dateTo,
            feedUrls,
            perFeedLimit,
            maxDescriptionLength: Math.max(50, Math.min(1000, maxDescriptionLength)), // Clamp between 50-1000
            compact,
            includeOriginal
          }
        );

        return createMcpTextResponse(searchResult);
      }

      case 'get_aggregated_feed': {
        const { limit = 50 } = args;
        const aggregatedFile = path.join(outputDir, 'aggregated.xml');
        
        if (!fs.existsSync(aggregatedFile)) {
          return createMcpErrorResponse('Aggregated feed not found. The feed aggregator may need to run first.');
        }

        const rssFeed = fs.readFileSync(aggregatedFile, 'utf8');
        const parsedFeed = await xml2js.parseStringPromise(rssFeed);
        const feedInfo = mcpHelpers.extractFeedItems(parsedFeed);
        
        if (!feedInfo) {
          return createMcpErrorResponse('Could not parse aggregated feed');
        }

        const items = feedInfo.items.slice(0, limit);
        return createMcpTextResponse({
          feed: {
            title: feedInfo.title || 'Aggregated Feed',
            link: feedInfo.link || '',
          },
          items: items,
          totalItems: feedInfo.items.length,
          returnedItems: items.length,
        });
      }

      case 'get_service_metadata': {
        const metadata = await buildServiceMetadata({
          outputDir,
          cacheDir,
          opmlFile,
          packageJson,
          config: CONFIG,
        });
        return createMcpTextResponse(metadata);
      }

      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  } catch (error) {
    return createMcpErrorResponse(`Error executing tool ${name}: ${error.message}`);
  }
});

  return server;
}

// Streamable HTTP MCP: one transport + server instance per session (SDK requirement).
const mcpStreamableTransports = {};

// Unified MCP endpoint - handles both GET and POST requests
// Streamable HTTP uses a single endpoint for all communication
app.all('/mcp', async (req, res) => {
  const startTime = Date.now();
  const timestamp = new Date().toISOString();
  const clientIp = req.ip || req.connection.remoteAddress || 'unknown';
  
  try {
    // Handle CORS preflight
    if (req.method === 'OPTIONS') {
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, DELETE');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, MCP-Protocol-Version');
      res.status(200).end();
      //console.log(`[${timestamp}] ${req.method} /mcp | IP: ${clientIp} | CORS preflight`);
      return;
    }

    // POST requests require a parsed JSON body (express.json() must run first)
    if (req.method === 'POST' && req.body === undefined) {
      console.error(`[${timestamp}] ${req.method} /mcp | IP: ${clientIp} | Body undefined - check Content-Type and body size limit`);
      if (!res.headersSent) res.status(400).json({ error: 'Request body required. Ensure Content-Type: application/json and body is within size limit.' });
      return;
    }

    const rawSessionId = req.headers['mcp-session-id'];
    const mcpSessionId = Array.isArray(rawSessionId) ? rawSessionId[0] : rawSessionId;
    let transport = mcpSessionId ? mcpStreamableTransports[mcpSessionId] : undefined;

    if (transport && !(transport instanceof StreamableHTTPServerTransport)) {
      if (!res.headersSent) {
        res.status(400).json({
          jsonrpc: '2.0',
          error: {
            code: -32000,
            message: 'Bad Request: Session exists but uses a different transport protocol',
          },
          id: req.body?.id ?? null,
        });
      }
      return;
    }

    if (!transport) {
      if (req.method === 'POST' && req.body && isInitializeRequest(req.body)) {
        transport = new StreamableHTTPServerTransport({
          sessionIdGenerator: () => randomUUID(),
          onsessioninitialized: (sid) => {
            mcpStreamableTransports[sid] = transport;
          },
        });
        transport.onclose = () => {
          const sid = transport.sessionId;
          if (sid && mcpStreamableTransports[sid]) {
            delete mcpStreamableTransports[sid];
          }
        };
        const server = createNeptuneMcpServer();
        await server.connect(transport);
      } else {
        if (!res.headersSent) {
          res.status(400).json({
            jsonrpc: '2.0',
            error: {
              code: -32000,
              message:
                'Bad Request: No valid MCP session. POST initialize (JSON-RPC) first, then send mcp-session-id on subsequent requests.',
            },
            id: req.body?.id ?? null,
          });
        }
        return;
      }
    }

    // Extract MCP request info from body (if JSON-RPC)
    let mcpMethod = null;
    let toolName = null;
    let requestId = null;

    if (req.body && typeof req.body === 'object') {
      mcpMethod = req.body.method || null;
      requestId = req.body.id || null;
      
      // If it's a tool call, extract the tool name
      if (mcpMethod === 'tools/call' && req.body.params && req.body.params.name) {
        toolName = req.body.params.name;
      }
    }

    // Log response info after request completes
    res.on('finish', () => {
      const duration = Date.now() - startTime;
      const statusCode = res.statusCode;
      const statusText = statusCode >= 400 ? 'ERROR' : 'OK';
      
      const logParts = [
        `[${timestamp}]`,
        `${req.method} /mcp`,
        `IP: ${clientIp}`,
      ];
      
      if (mcpMethod) {
        logParts.push(`Method: ${mcpMethod}`);
      }
      if (toolName) {
        logParts.push(`Tool: ${toolName}`);
      }
      if (requestId) {
        logParts.push(`ID: ${requestId}`);
      }
      
      logParts.push(`Status: ${statusCode} ${statusText}`, `Time: ${duration}ms`);
      console.log(logParts.join(' | '));
    });

    if (req.method === 'POST') {
      await transport.handleRequest(req, res, req.body);
    } else {
      await transport.handleRequest(req, res);
    }
  } catch (error) {
    const duration = Date.now() - startTime;
    console.error(`[${timestamp}] ${req.method} /mcp | IP: ${clientIp} | ERROR: ${error.message} | Time: ${duration}ms`);
    console.error(`  Error name: ${error.name} | Body present: ${req.body !== undefined} | Content-Type: ${req.headers['content-type']}`);
    if (error.stack) console.error(error.stack);

    if (!res.headersSent) {
      res.status(500).json({ error: error.message });
    }
  }
});

// MCP info endpoint
app.get('/mcp/info', async (req, res) => {
  const pkg = require('./package.json');
  res.json({
    name: 'neptune-feed-cache',
    version: pkg.version,
    transport: 'streamable-http',
    endpoint: '/mcp',
    current_time: new Date().toISOString(),
    tools: NEPTUNE_MCP_TOOLS,
  });
});

// ============================================================================
// Legacy HTTP+SSE Transport (protocol version 2024-11-05)
// ============================================================================
const sseLog = (msg, err = null) => {
  const ts = new Date().toISOString();
  if (err) {
    console.log(`${ts} [SSE] ${msg}\n${err.stack || err}`);
  } else {
    console.log(`${ts} [SSE] ${msg}`);
  }
};

// Store SSE transports by session ID (no authentication required)
const sseTransports = {};

// GET /sse - establish SSE stream (server -> client)
app.get('/sse', async (req, res) => {
  const clientIp = req.ip || req.connection.remoteAddress || 'unknown';
  sseLog(`GET /sse from ${clientIp}`);
  try {
    const transport = new DeprecatedSSEServerTransport('/messages', res);
    const sessionId = transport.sessionId;
    sseTransports[sessionId] = transport;

    transport.onclose = () => {
      sseLog(`Transport closed for session ${sessionId}`);
      delete sseTransports[sessionId];
    };

    const server = createNeptuneMcpServer();
    await server.connect(transport);
    sseLog(`Established stream for session ${sessionId}`);
  } catch (error) {
    sseLog('Error establishing stream:', error);
    if (!res.headersSent) {
      res.status(500).send('Error establishing SSE stream');
    }
  }
});

// POST /messages - receive client JSON-RPC messages (client -> server)
app.post('/messages', async (req, res) => {
  const sessionId = req.query.sessionId;
  const method = req.body?.method ?? 'unknown';
  sseLog(`POST /messages session=${sessionId} method=${method}`);
  if (!sessionId) {
    res.status(400).send('Missing sessionId parameter');
    return;
  }
  const transport = sseTransports[sessionId];
  if (!transport) {
    sseLog(`Session not found: ${sessionId}`);
    res.status(404).send('Session not found');
    return;
  }
  try {
    await transport.handlePostMessage(req, res, req.body);
  } catch (error) {
    sseLog('Error handling POST:', error);
    if (!res.headersSent) {
      res.status(500).send('Error handling request');
    }
  }
});

// CORS preflight for /sse and /messages
app.options('/sse', (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.status(200).end();
});
app.options('/messages', (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.status(200).end();
});

// Start server
const useHttps = process.env.USE_HTTPS === 'true' || process.argv.includes('--https');

if (useHttps) {
  const certDir = path.join(__dirname, 'certs');
  const keyPath = path.join(certDir, 'key.pem');
  const certPath = path.join(certDir, 'cert.pem');

  // Check if certificates exist
  if (!fs.existsSync(keyPath) || !fs.existsSync(certPath)) {
    console.error('❌ SSL certificates not found!');
    console.error('   Run: node generate-cert.js');
    console.error('   Or set USE_HTTPS=false to use HTTP');
    process.exit(1);
  }

  const options = {
    key: fs.readFileSync(keyPath),
    cert: fs.readFileSync(certPath),
  };

  https.createServer(options, app).listen(port, () => {
    console.log(`✅ Feed aggregator app listening at https://localhost:${port}`);
    console.log(`✅ MCP server (Streamable HTTP) available at https://localhost:${port}/mcp`);
    console.log(`✅ MCP server (legacy HTTP+SSE) available at https://localhost:${port}/sse`);
    console.log(`\n⚠️  Using self-signed certificate. Browsers will show a security warning.`);
    console.log(`   Click "Advanced" → "Proceed to localhost" to continue.`);
  });
} else {
  app.listen(port, () => {
    console.log(`Feed aggregator app listening at http://localhost:${port}`);
    console.log(`MCP server (Streamable HTTP) available at http://localhost:${port}/mcp`);
    console.log(`MCP server (legacy HTTP+SSE) available at http://localhost:${port}/sse`);
  });
}

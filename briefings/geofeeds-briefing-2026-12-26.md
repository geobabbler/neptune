# GeoFeeds Daily Briefing — Saturday, December 26, 2026

*Covering posts from 0800 ET December 25 to 0800 ET December 26. Sources: 234 geospatial feeds.*

---

Quiet day across the feeds. Christmas Day into Saturday brought five posts in total, and one of those is a jobs roundup. Three of the rest have real substance and the fourth is a tree ornament. That's not enough for a full three-topic briefing, so here are the highlights.

---

## Highlights

**1. Thoughts on Metadata for Geoparquet** — *Thoughts & Insights — David G. Smith*
Smith argues that we've made geospatial data easy to move without making it easy to understand. A GeoParquet file can tell you its coordinate reference system but not what `land_use_code` means or how many records failed validation. His fix is to put identity, schema, provenance, quality and governance metadata in the Parquet footer as namespaced JSON, then lean on existing standards such as DCAT, STAC, PROV-O and OpenLineage. He also flags a trap for pipeline builders, since custom metadata can vanish when a file is rewritten unless you deliberately preserve it. Practical cloud-native guidance is still scarce in these feeds, and this one ends with five steps to get started.
→ [Thoughts on Metadata for Geoparquet](https://davidgsmith.net/thoughts/thoughts-on-metadata-for-geoparquet.html)

**2. From boxes to 5.1M tree crown polygons: the NEON dataset, converted with SAM 3** — *Stories by GeoAlert on Medium*
GeoAlert turned bounding boxes from the NEON tree crown dataset into 5,144,094 crown polygons across 39 US sites and released them under CC BY 4.0. Prompting SAM 3 with the raw box did slightly worse than keeping the box, at a mean IoU of 0.637 against 0.640, because the boxes tend to cut crowns short. Growing each box by 1.3 and averaging two image scales beat the hand-drawn boxes by 0.080. The company uses the data to train its own Mapflow product, but it's candid about the limits. No human has reviewed the polygons, the test sets are small, and missed or false trees in the source boxes carry straight through.
→ [From boxes to 5.1M tree crown polygons: the NEON dataset, converted with SAM 3](https://geoalert.medium.com/from-boxes-to-5-1m-tree-crown-polygons-the-neon-dataset-converted-with-sam-3-4710b6d1b42a?source=rss-3e779e6245e6------2)

**3. Cercana Executive Briefing: Week of December 19–25, 2026** — *Cercana Systems LLC*
The weekly briefing leads with an export control change. Starting June 1, 2027, some US radar satellites come off the US Munitions List, which could help American suppliers compete for orders from governments that want to own and operate their own satellites. Most destinations will still need a Commerce Department license. The feed carries only the opening of the summary, so click through for the rest. It's worth watching because the sovereignty conversation has moved into procurement, and radar is one of the places where that money is being spent.
→ [Cercana Executive Briefing: Week of December 19–25, 2026](https://cercanasystems.com/2026/12/cercana-executive-briefing-week-of-december-19-25-2026/)

**4. The Globes Never End** — *Mappery*
A light one to close out the holiday. Mappery's run of Christmas globes continues with a neat, simple one hanging on Ken's tree.
→ [The Globes Never End](https://mappery.org/the-globes-never-end/)

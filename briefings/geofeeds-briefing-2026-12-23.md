# GeoFeeds Daily Briefing — Wednesday, December 23, 2026

*Covering posts from 0800 ET December 22 to 0800 ET December 23. Sources: 234 geospatial feeds.*

---

## Three Topics That Stood Out

**1. Cheap Code Changes What's Worth Selling**

Bill Dollins went back to his 2022 post on services, solutions and products and partly changed his mind. His example is a county that wants a daily map of culverts overdue for inspection. AI makes those scripts easier for a contractor to write, and easier for someone in public works to write too. The catch is upkeep, because the county pays the entire bill for keeping its GIS and inspection system talking. He cites a McKinsey survey in which 32% of respondents said their organizations had skipped at least one software purchase because they could build in-house with AI coding tools. He's now less inclined to call a reusable pile of scripts a failed product. Maps Mania sees the playful side of the same shift. Its 2026 roundup flags a rise in vibe coded 3D mapping experiments, with flight simulators, driving games and transit simulations built on Three.js.

*Why this matters:* The GIS reinvention debate has mostly been about skills. Dollins moves it to business models. If building gets cheap and maintenance doesn't, small firms selling local knowledge look healthier than vendors selling simple workflow tools. Somebody still has to own the script when the inspection system gets replaced.

**2. Good Structure Beats a Clever Tool**

Two practical posts made the same case from opposite ends of the industry. David G. Smith laid out a modular analytics stack with GeoArrow in memory, GeoParquet on disk and a choice of GeoPandas, GeoPolars or DuckDB for compute. He points to a benchmark on 738,178 building polygons from Nagoya where GeoPolars read, processed and wrote the data in 0.30 seconds against 2.16 for GeoPandas. He warns it's one workload on one dataset, and GeoPolars still lacks spatial joins. His bigger point is that layout is the new index, so sorting features along a Hilbert curve lets queries skip much of a file. GEO Jobe took the argument to field crews. When data entry goes wrong in ArcGIS Field Maps, it says, the app is rarely the culprit. Its walkthrough covers schema, domains, subtypes and relationship classes, all best settled before anything gets published.

*Why this matters:* Practical cloud-native tutorials remain one of the thinnest areas in these feeds, so a post with concrete first steps earns attention. The pairing helps too. Parquet pipelines and Esri geodatabases serve different shops, but both reward design work done before the first query or field visit.

**3. Agents Get a Door Into Both Open Source and Esri**

Open Geospatial Solutions posted a demo of RustGIS v0.12.0, a free and open-source GIS written in pure Rust that runs on Windows, macOS, Linux and in the browser. The release bundles 484 pull requests from 29 contributors, nine of them first-timers. It adds Google Earth Engine assets as live tiles or rasters, click-to-place georeferencing with residuals for each point, STAC mosaics and export to PostGIS. For agents, there's an MCP server that installs with one command, and a whole session can be saved as a replayable script. Data stays on the user's machine unless they send it to an AI model they choose. Esri is working the same seam. The ArcGIS Blog recapped a livestream introducing its ArcGIS Agentic Developer Toolkit, which equips AI coding agents with ArcGIS MCP servers and developer skills. One project is community-built and the other comes from the dominant vendor.

*Why this matters:* MCP looked like an experiment earlier this year. Now it's a line item in release notes. The replayable script may be the more important feature, because agentic GIS still lacks evidence from production, and a session you can rerun is one you can actually check.

---

## Top Five Posts

**1. Services, Solutions, and Products, Revisited** — *geoMusings by Bill Dollins*
Dollins tests his own 2022 argument against what AI-assisted development has done since, using one county culvert map to walk through maintenance, product management and sales. He flags one vendor survey he cites as self-interested and says where the evidence runs out. The section on forward-deployed engineers will land with anyone who has worked in federal contracting.
→ [Services, Solutions, and Products, Revisited](https://blog.geomusings.com/2026/12/22/services-solutions-and-products-revisited/)

**2. Spatial Engineering: From Monoliths to Modular Pipelines** — *Thoughts & Insights — David G. Smith*
This is a compact guide to choosing between GeoPandas, GeoPolars and DuckDB, with the limits of each spelled out. It closes with three small steps: convert one dataset to GeoParquet, catalog it with STAC and put a data contract on your noisiest feed. It also says when PostGIS is still the right answer.
→ [Spatial Engineering: From Monoliths to Modular Pipelines](https://davidgsmith.net/thoughts/spatial-engineering-from-monoliths-to-modular-pipelines.html)

**3. Mapping Geomorphic Floodplain Wetlands As Assets For Consideration In Delivering Natural Flood Management (NFM) Across Coastal Catchments Of New South Wales (NSW), Australia** — *EarthStuff*
The shared study maps more than 21,000 floodplain wetlands across 18 coastal catchments, using satellite data, terrain metrics from elevation models and a Random Forest classifier. It follows the 2021 and 2022 floods in eastern Australia and gives planners a baseline for natural flood management. It's applied remote sensing with a clear public use.
→ [Mapping Geomorphic Floodplain Wetlands As Assets For Consideration In Delivering Natural Flood Management (NFM) Across Coastal Catchments Of New South Wales (NSW), Australia](https://earthstuff.substack.com/p/mapping-geomorphic-floodplain-wetlands)

**4. RustGIS v0.12.0 demo** — *Open Geospatial Solutions*
The release notes with this demo show how much ground a young open-source desktop GIS now covers, from Kriging that fits its own variogram to virtual point clouds and CAD site plans in local metres. Styles also export to QGIS as .qml files, which makes it easier to try alongside an existing setup. There's a web version for anyone who'd rather not install it.
→ [RustGIS v0.12.0 demo](https://www.youtube.com/watch?v=6E-U3TPUuHw)

**5. The Foundation of Field Maps: Designing a Geodatabase for Field Data Collection** — *GEO Jobe*
A step-by-step guide to the geodatabase settings that decide whether a field app works well, including GlobalIDs, attachments, editor tracking and GPS metadata fields. The table comparing domains and subtypes clears up a common confusion. Its tip on loading long dropdown lists from a CSV will save someone an afternoon.
→ [The Foundation of Field Maps: Designing a Geodatabase for Field Data Collection](https://geo-jobe.com/the-foundation-of-field-maps-designing-a-geodatabase-for-field-data-collection/)

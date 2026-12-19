# GeoFeeds Daily Briefing — Saturday, December 19, 2026

*Covering posts from 0800 ET December 18 to 0800 ET December 19. Sources: 234 geospatial feeds.*

---

## Three Topics That Stood Out

**1. Open Source Pushes Back on the AI Pitch**

Sean Gillies, who maintains Shapely, Fiona and Rasterio, called himself an AI hater and said he's doubling down on open source "written by people for people." He's negotiating restrictive AI use policies in his projects, checks every pull request author's GitHub history and uses AgentScan for a second opinion. He isn't absolutist. Users can lean on AI to decode dark corners of the code, but he won't accept AI fixes or reports from strangers. One Shapely PR he insta-closed turned out to come from a real person, and he merged it. David G. Smith asked why an industry promising superhuman intelligence can't fix its own data center noise, water use, memory shortages and circular financing. He cites IEA figures showing data center electricity use grew 17% in 2025 and is projected to double by 2030. His published post still opens with a chatbot's note about stripping out em-dashes.

*Why this matters:* The agentic GIS thread mostly asks how to wire AI in. Gillies is a reminder that the libraries underneath that tooling run on maintainers who get to say no. Contributor policy, not model capability, may decide how fast agents reach the open-source geo stack.

**2. Open Data Gets a Governance Model and a Price Tag**

Cercana's weekly executive briefing led with Overture Maps Foundation opening Steering Committee seats to any organization from January 1, at $600,000 a year, while its public map data stays free. Esri posted a guide to creating Parquet feature layers from Overture data in ArcGIS Living Atlas. David G. Smith picked apart Sparkgeo's MERMAID Covariates catalog for the Wildlife Conservation Society, noting that a single STAC item can expose GeoParquet for analysis, PMTiles for display and COGs for science. He points to Global Pollution Watch reusing the same catalog pattern without a separate GIS backend, and to unresolved limits around long daily time series, field connectivity and governance. Maps Mania featured Live Power Grid, which animates electricity flows across the U.S., Canada and Mexico using EIA, regional grid operator and CENACE data, drawn along transmission lines from DHS and OpenStreetMap.

*Why this matters:* This is the open data evolution playing out in real time. Overture is formalizing free data with paid influence, and Esri pulling it into Living Atlas widens its reach. Usefulness now depends on who funds the catalog and who sets its priorities, not just the license.

**3. Satellites on Small Boats, Wind Pads and Wildlife Corridors**

Applied EO work leaned toward conservation and energy this cycle. EarthStuff shared an ISPRS paper on vessel detection in Komodo National Park, Indonesia, pairing PlanetScope imagery with AIS data over a 75 km² area. The method needs no training data. It flags anomalies in the near-infrared band, then filters candidates by shape, radiometry and background. That matters because the small boats dominating traffic in protected coastal areas are hard to see from space and often missing from public tracking systems. Planet profiled Osa Conservation's work on Costa Rican wildlife corridors, connected stretches of healthy habitat that let plants and animals move safely between them. And the Sentinel-2 benchmark series on Earth Observation on Medium added new wind-farm turbine pads. On 352 western Oklahoma test chips a U-Net reached a new-pad F1 of 0.860, against 0.133 for a pixel random forest, before fine-tuning on southern Alberta.

*Why this matters:* Biodiversity GIS and energy are both persistent gaps in the feeds, so a day with both is worth noting. The Komodo result is the sharper one. Small vessels that dodge AIS are exactly where cheap daily imagery turns into intelligence rather than pixels.

---

## Top Five Posts

**1. Open source at the end of 2026** — *Sean Gillies*
The maintainer of Shapely, Fiona and Rasterio lays out how he handles AI-generated contributions in practice, from checking contributors' GitHub activity to running AgentScan. It includes a concrete case of a closed PR that came from a real person and was later merged, plus a CNC-machining contributor he ended up working with directly.
→ [Open source at the end of 2026](https://sgillies.net/2026/12/18/open-source-at-the-end-of-2026.html)

**2. From Cloud-Native Patterns to Actionable Science** — *Thoughts & Insights — David G. Smith*
A clear read of the MERMAID Covariates architecture, from pgSTAC and TiTiler to FastAPI on AWS Lambda with rasterio, rasterstats and DuckDB. It's specific about scale tradeoffs, like approximate summaries over COG overviews for large areas, and about where catalogs and GeoParquet stop and table formats like Apache Iceberg should take over.
→ [From Cloud-Native Patterns to Actionable Science](https://davidgsmith.net/thoughts/from-cloud-native-patterns-to-actionable-science.html)

**3. Monitoring Marine Traffic In The Komodo National Park Using Planetscope Imagery And AIS Data** — *EarthStuff*
It shares a training-free vessel detection method for PlanetScope imagery, combined with AIS data to characterize marine traffic inside a protected area. The approach targets the small boats that public vessel tracking systems usually miss, in a region the feeds rarely cover.
→ [Monitoring Marine Traffic In The Komodo National Park Using Planetscope Imagery And AIS Data](https://earthstuff.substack.com/p/monitoring-marine-traffic-in-the)

**4. New wind-farm turbine pads on Sentinel-2: western Oklahoma and southern Alberta** — *Earth Observation on Medium*
A Sentinel-2 segmentation benchmark in the energy vertical, with a wide gap between a U-Net at F1 0.860 and a pixel random forest at 0.133 on 352 Oklahoma test chips. It also tests transfer by fine-tuning on southern Alberta.
→ [New wind-farm turbine pads on Sentinel-2: western Oklahoma and southern Alberta](https://medium.com/%40priahi12/new-wind-farm-turbine-pads-on-sentinel-2-western-oklahoma-and-southern-alberta-056b5675aeb6?source=rss------earth_observation-5)

**5. Mapping American Power** — *Maps Mania*
Live Power Grid shows which states and provinces are importing or exporting electricity across the U.S., Canada and Mexico, using real-time and hourly data, with flows animated along actual high-voltage lines. The post names its sources, including the EIA, CENACE, and transmission data from DHS and OpenStreetMap.
→ [Mapping American Power](http://googlemapsmania.blogspot.com/2026/12/mapping-american-power.html)

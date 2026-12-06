# GeoFeeds Daily Briefing — Sunday, December 6, 2026

*Covering posts from 0800 ET December 5 to 0800 ET December 6. Sources: 234 geospatial feeds.*

---

Quiet weekend across the feeds. Fourteen items landed between Saturday and Sunday morning, but four were job listings, one was a Trimble scanning video from October that resurfaced, and a few more were a reading list, a reader's map photo and a personal note. That leaves about six posts with real substance, which isn't enough for a full three-topic briefing, so here are the highlights.

---

## Highlights

**1. Building Custom Geocoders with AWS Lambda, DuckDB and GeoParquet** — *Thoughts & Insights — David G. Smith*
Smith takes on two address patterns that break commercial locators, Puerto Rico's highway kilometer markers like "Carretera 2 Km 14.5" and legacy field records like "5 miles east of Flagstaff, AZ on I-40." He built both as stateless, Esri-compatible REST endpoints inside 1024 MB Lambda containers running Python 3.12, DuckDB Spatial and GeoParquet on S3, with no PostGIS server or idle compute. The post walks through where DuckDB hit a memory wall in Lambda and shares the benchmarks from fixing it, which makes it a rare hands-on cloud-native build log.
→ [Building Custom Geocoders with AWS Lambda, DuckDB and GeoParquet](https://davidgsmith.net/thoughts/building-custom-geocoders-with-aws-lambda-duckdb-and-geoparquet.html)

**2. A prediction-domain adaptive approach to spatial machine learning model evaluation** — *Thinking in spatial patterns*
Jakub Nowosad summarizes his team's paper calling for evaluation that moves beyond both spatial and random cross-validation in environmental modelling. The focus is prediction, building a continuous map from observed locations, and how to judge accuracy where the model will actually be used. It draws on his ML4EO 2026 talk, with slides and a recording linked, so it's a solid entry point for anyone validating GeoAI or EO models.
→ [A prediction-domain adaptive approach to spatial machine learning model evaluation](https://jakubnowosad.com/posts/2026-12-06-predictiondomain-bp1/)

**3. News coverage of Urban:Pulse: Seen from above, felt from the street** — *Earth Observation News*
The Würzburg remote sensing group shares trade press coverage of Urban:Pulse, an interdisciplinary project combining geodata with photos, sounds and personal impressions to measure how people experience a city. The example is Franziskanerplatz and Semmelstraße, two streets that look nearly identical on a map and feel completely different on foot. The coverage ran in Immobilien Zeitung, a real estate trade paper, and real estate is a commercial audience these feeds almost never reach.
→ [News coverage of Urban:Pulse: Seen from above, felt from the street](https://remote-sensing.org/news-coverage-of-urbanpulse-seen-from-above-felt-from-the-street/)

**4. weeklyOSM 854** — *weeklyOSM*
This week's roundup covers November 26 to December 2 and opens with a batch of tagging proposals up for comment. They include expanded wetland tagging for hydrological connectivity, vegetation and landform, and a tactile_indicator key to replace tactile_paving with richer detail for blind and visually impaired people. It's the quickest way to see where OSM's data model is heading.
→ [weeklyOSM 854](https://weeklyosm.eu/archives/0854/)

**5. Post-Event Resources for Let's Get Certified: DP-800 Dec Encore Event** — *Maps Data Design*
The replay and resources from Thursday's four-hour DP-800 certification encore, hosted by the Microsoft Fabric Location Intelligence & Security User Group with GeoCyber Systems. Five speakers worked through database design, T-SQL and JSON, security and deployment, plus vector search, embeddings and retrieval-augmented generation. It's useful for location intelligence folks working in the Microsoft data stack, and all five sessions sit in one recording.
→ [Post-Event Resources for Let's Get Certified: DP-800 Dec Encore Event](https://mapsdatadesign.substack.com/p/post-event-resources-for-lets-get)

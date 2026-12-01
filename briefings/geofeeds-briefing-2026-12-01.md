# GeoFeeds Daily Briefing — Tuesday, December 1, 2026

*Covering posts from 0800 ET November 30 to 0800 ET December 1. Sources: 170 geospatial feeds.*

---

## Three Topics That Stood Out

**1. Giving AI Something Real to Stand On**

Overture Maps Foundation announced at NVIDIA GTC DC that it will make 4.3 billion traceable features available to NVIDIA GeoNeMo, a new toolkit for building geospatial AI agents. The pitch is grounding. A model can describe a neighborhood, but without reference data it has to guess which buildings exist, what their addresses are and which roads connect them, and Overture's Global Entity Reference System gives agents stable IDs to anchor on. Cercana Systems came at the same problem from the model side with Whirld, a tool for running geospatial foundation models locally. It targets the setup tax of trying Clay on a Sentinel-2 scene: getting the model running, working out which bands it expects and how to scale them, and chipping the image. EarthStuff shared a Danish study mapping soil pH nationally at 10 m by combining lab vis-NIR spectra with Google DeepMind's AlphaEarth Foundations embeddings.

*Why this matters:* The agentic GIS thread just got a big-vendor backer, and its pitch is open data as the trust layer. That's Overture's economic-necessity argument made concrete. Tools like Whirld matter more, though. Foundation models stay hype until a working analyst can actually run one on a Tuesday.

**2. Cloud-Native Formats Get Measured and Absorbed**

Lat × Long pointed to Vincent Sarago's benchmark of the network requests behind a single 256×256 map tile served from a Cloud Optimised GeoTIFF versus GeoZarr. GeoZarr tiles reached the client up to 10% faster, about 100 ms per tile. That's nothing for one tile but it compounds, since a usable map needs plenty of them. Microsoft opened a preview of vector data support in Planetary Computer Pro. Users can ingest Shapefile, GeoJSON and GeoParquet alongside raster and data cube assets, and the platform converts vectors to GeoParquet for analysis and PMTiles for display. A Vector Features API implements OGC API - Features, so a telecom planner can pull just the mountains above 3,000 meters in a service area without downloading a regional dataset. Spatial Source noted that Ordnance Survey's MasterMap Topography Layer, 25 this year, will give way to OS BaseMap Pro in 2027.

*Why this matters:* The Zarr versus COG debate is finally getting numbers instead of opinions, and a 10% gap won't settle it. Microsoft quietly defaulting to GeoParquet, PMTiles and OGC API - Features says more. The format war is ending inside hyperscaler platforms, not on conference stages.

**3. Monitoring Water, Coasts and Ships for Paying Customers**

Hydrosat says its new IrriWatch product has been validated globally with up to 98% accuracy in measuring agricultural water use, per Spatial Source. In Japan, eight organizations including shipping line NYK, MUFG Bank, ArkEdge Space and the City of Yokohama signed an agreement on November 25 to develop True Emission Eye – Maritime, remote sensing that measures ship greenhouse gas emissions without physical contact. Yokohama Port will host trials on actual vessels and the partners will study business deployment. Fulcrum launched a wetland delineation app for all seven Corps regions in the contiguous US that fills in soil map units and NWI codes and prints the official ENG 6116 data sheet. GoGeomatics covered how LiDAR, remote sensing and federal FHIMP funding are helping four Atlantic provinces map rising flood risk. EarthStuff flagged USGS's Digital Shoreline Analysis System 6.2, which adds baseline creation and per-transect shoreline visualization.

*Why this matters:* Agriculture, shipping finance and environmental consulting are exactly the commercial verticals these feeds rarely show. A bank co-signing an emissions-sensing project hints that EO's real buyers might be lenders pricing transition risk, not just ministries.

---

## Top Five Posts

**1. GeoZarr vs COG: How Much Faster Is a Map Tile?** — *Lat × Long*
A short pointer to Vincent Sarago's request-by-request benchmark of rendering one 256×256 tile from COG and from GeoZarr. It puts a concrete figure, up to 10% or roughly 100 ms per tile, on a format debate that's mostly been argued in the abstract.
→ [GeoZarr vs COG: How Much Faster Is a Map Tile?](https://latlong.blog/2026/12/geozarr-vs-cog-how-much-faster-is-a-map-tile.html)

**2. Introducing Whirld for Running Geospatial Foundation Models Locally** — *Cercana Systems LLC*
Cercana introduces Whirld, aimed at the tedious setup between downloading a Sentinel-2 scene and asking Clay to find look-alike sites. It's one of the few posts in the feeds that deals with the practical friction of running a foundation model on your own machine instead of announcing one.
→ [Introducing Whirld for Running Geospatial Foundation Models Locally](https://cercanasystems.com/2026/11/introducing-whirld-for-running-geospatial-foundation-models-locally/)

**3. Join us for the vector data support preview in Microsoft Planetary Computer Pro** — *Microsoft Planetary Computer Blog articles*
Microsoft details how Planetary Computer Pro now ingests Shapefile, GeoJSON and GeoParquet and cloud-optimizes them into GeoParquet and PMTiles behind an OGC API - Features endpoint. The telecom relay-siting example makes the use case easy to follow, and the format choices show where a hyperscaler thinks vector data is headed.
→ [Join us for the vector data support preview in Microsoft Planetary Computer Pro](https://techcommunity.microsoft.com/t5/microsoft-planetary-computer/join-us-for-the-vector-data-support-preview-in-microsoft/ba-p/4574190)

**4. The Fulcrum Wetland Workflow: from sampling point to signed data sheet** — *Fulcrum*
A detailed walk through wetland delineation from soil pit to Corps-ready ENG 6116 submittal, including species dominance math and QA/QC done in the field. It's rare demand-side content showing how environmental consultants actually use field GIS for regulatory work.
→ [The Fulcrum Wetland Workflow: from sampling point to signed data sheet](https://www.fulcrumapp.com/blog/fulcrum-wetland-workflow/)

**5. Soil pH Mapping In Denmark Using A Two-Stage Modelling Approach With Vis-NIR Latent Variables And AlphaEarth Foundations Embeddings** — *EarthStuff*
EarthStuff surfaces a Geoderma paper building national 10 m soil pH maps for Denmark that models pH's bimodal distribution explicitly. It's a concrete case of AlphaEarth embeddings being used as covariates in applied agricultural science rather than discussed as infrastructure.
→ [Soil pH Mapping In Denmark Using A Two-Stage Modelling Approach With Vis-NIR Latent Variables And AlphaEarth Foundations Embeddings](https://earthstuff.substack.com/p/soil-ph-mapping-in-denmark-using)

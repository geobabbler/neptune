# GeoFeeds Daily Briefing — Thursday, December 10, 2026

*Covering posts from 0800 ET December 9 to 0800 ET December 10. Sources: 234 geospatial feeds.*

---

## Three Topics That Stood Out

**1. MCP Becomes the Default Adapter**

Safe Software's FME blog lays out how Databricks' Genie One and FME Flow's MCP Server split the work. Genie One answers questions about data inside the lakehouse, while any FME workspace can be published as a governed MCP tool that reaches GIS, CAD, document and legacy systems outside it. The post argues the tool description matters most, since the AI reads it to decide when to call a tool, and that filtering data at the source beats replicating everything into Databricks. Cintoo launched AI Studio, which lets teams query 3D scan data in plain language, automate QA/QC and scan-to-BIM work, and build custom tools through an MCP connector. NVIDIA's GeoNeMo toolkit, covered by Geospatial1, is built to turn AI agents into imagery and radar specialists. Its cuGeo library ran SpatialBench queries up to 17x faster than an x86 CPU, and Planet is adopting it for preprocessing, embeddings and super-resolution.

*Why this matters:* In the spring, MCP in geo meant QGIS experiments and a few sharp essays. Now FME, a scan-data platform and NVIDIA's space stack all ship against it. The hard design work has moved to governance, meaning what each tool exposes and how honestly it describes itself.

**2. Reference Frames Get Rebuilt**

Canada and the US are both reworking the coordinate foundations everything else sits on. GoGeomatics put questions to Denis Hains, who chairs the CCA expert panel on geodetic infrastructure, about where Canada should build first, how to keep positioning, navigation and timing resilient in the North, what to do about the workforce gap, and what should happen next. South of the border, EarthStuff flagged a Blue Marble Geographics GIF that summarizes the replacement of NAD83 and NAVD88. The modernized National Spatial Reference System covers four US-centric terrestrial reference frames including NATRF2022, plus the NAPGD2022 geopotential datum and SPCS2022 for State Plane coordinates. The commercial side of PNT is moving. Australia's Advanced Navigation has opened a PNT centre in the UK, which Spatial Source says puts the company closer to the action in the defence market. Datum work rarely trends, but three posts in one day suggests it's climbing the agenda.

*Why this matters:* Datum changes are the least glamorous sovereignty story and among the most consequential. Every parcel, elevation and control point gets touched. GNSS dependence turns PNT resilience into a defence question, as Advanced Navigation's UK move shows. Whoever maintains the reference frame owns the base layer.

**3. Satellite Evidence Meets Human Decisions**

Spatial Finance and Risk's second installment of "Decisions Eat Satellites for Breakfast" starts from a simple point. A bank lends against a borrower, an asset and expected cash flows, not a pixel, and a static address plus a hazard score is a thin description of changing physical exposure. It treats development finance as the worked example. The World Bank says more than 87 of its projects in around 70 countries have used EO through its ESA partnership since 2020, and in the Dominican Republic satellite evidence built the country's first flood event inventory. Würzburg's Earth Observation Research Cluster offered two academic angles on the same gap. An EAGLE MSc thesis paired fire detections, perimeters, building footprints and housing market data with NLP analysis of Bluesky posts on the 2025 Los Angeles wildfires. The new URBAN:Pulse project will link heat, noise, vegetation and traffic to how people actually experience city space.

*Why this matters:* Lending is one of the commercial verticals these feeds almost never cover from the buyer's side. The takeaway is a design principle, tying observations to the institution's own workflow. It's the familiar decision-ready intelligence pitch, argued from the lender's desk instead of the vendor's.

---

## Top Five Posts

**1. Decisions Eat Satellites for Breakfast, Part 2: From Collateral to Credit Intelligence** — *Spatial Finance and Risk*
It's a rare piece written from the lender's side of the table, arguing that credit decisions need a dynamic view of physical exposure rather than an address and a hazard score. The World Bank and ESA figures give the argument real evidence, and the Dominican Republic flood inventory shows what connecting EO to an institution's work looks like in practice.
→ [Decisions Eat Satellites for Breakfast, Part 2: From Collateral to Credit Intelligence](https://geospatialrisk.substack.com/p/decisions-eat-satellites-for-breakfast)

**2. The GenAI Email Haystack** — *somethingaboutmaps*
Daniel Huffman describes a wave of probably machine-written requests for mapping advice, from self-identified AI agents doing contract geospatial work to vibe coders pitching web map ideas. It's a candid account of how generative AI is straining the informal mentoring many cartographers offer for free, and he says colleagues are seeing the same thing.
→ [The GenAI Email Haystack](https://somethingaboutmaps.wordpress.com/2026/12/09/the-genai-email-haystack/)

**3. A Local, GPU-to-table, High-Resolution Weather Forecast for Santa Fe, New Mexico.** — *Applied Geospatial*
Christopher Ren is running a 333 m regional forecast for Santa Fe and northern New Mexico, twice a day at 00Z and 12Z, driven by NOAA's High-Resolution Rapid Refresh. He uses Recast Systems' WOOF model to run WRF without an HPC setup, a concrete example of high-resolution weather modeling dropping to a single GPU.
→ [A Local, GPU-to-table, High-Resolution Weather Forecast for Santa Fe, New Mexico.](https://christopherren.substack.com/p/a-local-gpu-to-table-high-resolution)

**4. How to Extend Databricks Genie One Beyond the Lakehouse with FME and MCP** — *FME Blog - FME by Safe Software*
This is a practical MCP design piece more than a launch announcement. Its points about tool descriptions being what an AI uses to decide when to call a tool, and about filtering data at the source instead of copying it into the lakehouse, apply well beyond FME.
→ [How to Extend Databricks Genie One Beyond the Lakehouse with FME and MCP](https://fme.safe.com/blog/2026/12/how-to-extend-databricks-genie-one-beyond-the-lakehouse-with-fme-and-mcp/)

**5. HeiSlime Studio: building street-level imagery selection pipelines without code** — *HeiGIT*
HeiGIT put a no-code interface on its HeiSlime library, so users can draw an area, build a shareable JSON "recipe" and filter Mapillary or Panoramax imagery before it reaches a computer vision pipeline. The street tree example names the real problem, which is that only a sliver of open street-level imagery fits any given research question.
→ [HeiSlime Studio: building street-level imagery selection pipelines without code](https://heigit.org/heislime-studio-building-street-level-imagery-selection-pipelines-without-code/)

# GeoFeeds Daily Briefing — Thursday, December 3, 2026

*Covering posts from 0800 ET December 2 to 0800 ET December 3. Sources: 171 geospatial feeds.*

---

## Three Topics That Stood Out

**1. Guardrails Before the Agent Gets the Keys**

Safe Software's FME blog argues that MCP safety lives in the server and the workflows behind each tool, not in the model. Before wiring an agent to anything, it says, answer three questions: who is asking, what can they reach and where does the data go. It borrows the Five Safes framework of people, projects, settings, data and outputs as a checklist, and tells teams to test every tool with a non-AI client like MCP Inspector or Postman so a human reads the raw response before any model does. The warning is blunt. An agent can be connected to every internal system in an afternoon, and the problems surface within days. Spatial Source reported that Land Information New Zealand is piloting a cadastral survey dataset Checker that pairs AI with automation and special rule sets, putting machine review into one of the most legally sensitive records a government keeps.

*Why this matters:* The agentic GIS thread is shifting from "can we connect it" to "who answers when it's wrong." Safe once asked whether coding agents replace FME. Now it's selling governance, and a national cadastre is testing rule-bound AI. Narrow tools, hard rules and human sign-off look like the production pattern.

**2. Spatial Joins Move Into the Warehouse**

David G. Smith had two posts in the window. The first covers AWS's re:Invent announcement that it's rebuilding its cloud analytics portfolio around DuckDB, starting with a preview of Amazon Athena powered by DuckDB and a horizontal scaling extension called DuckDB Scales. Smith's point is that the old split, prototyping in DuckDB on a laptop and then rewriting everything for a distributed engine, has just collapsed. His second post argues that enterprise architects still treat geospatial as application integration, a map widget or a geocoding microservice, when real spatial problems mean unifying high-volume, multi-source datasets with space and time as the primary join keys. Maps Data Design and the Microsoft Fabric Location Intelligence & Security User Group showed another corner of that stack, hosting Mohamed Fowzan's demo of Semantic Model Health, a free, open-source Fabric notebook that grades every Power BI semantic model in a workspace.

*Why this matters:* Cloud-native geo spent years building GeoParquet and DuckDB-friendly tooling on the bet that analysis would leave the GIS silo. If AWS makes DuckDB its default SQL engine, that bet pays off fast. The open question is whether GIS teams show up as data architects or widget suppliers.

**3. EO's Value Is the Decision, Not the Pixel**

Spatial Finance and Risk opened a series called "EO 2027: Decisions Eat Satellites for Breakfast" with insurance, arguing that the underwriting decision is the product. An image can show change, it says, but the commercial question is whether knowing about that change improves a decision someone can still make. It points to VALUABLES, the NASA and Resources for the Future consortium that measures satellite information by how choices differ when it's used. EarthStuff flagged GEM-15, Google's 15 m global surface and terrain elevation models built from sub-meter optical stereo imagery and released openly under CC BY 4.0. Existing open global DEMs stop at 30 m and rely on missions flown between 2000 and 2015. Geospatial1 reported the launch of an African EO and geospatial business registry on eoPAGES Africa, led by EARSC with Space in Africa under EU funding, letting buyers search providers by country, service or sector.

*Why this matters:* Insurance is one of the commercial verticals these feeds almost never cover from the buyer's side. Framing EO around the underwriting decision pushes the "decision-ready intelligence" story past marketing toward something measurable. Meanwhile free 15 m elevation keeps raising the floor on what commodity data can do.

---

## Top Five Posts

**1. EO 2027: Decisions Eat Satellites for Breakfast, Part One: Insurance: the Underwriting Decision is the Product** — *Spatial Finance and Risk*
A rare demand-side EO piece that starts from the underwriter's decision rather than the sensor. It grounds the argument in decision-value economics, citing the VALUABLES consortium and Macauley's foundational review for NASA. It's part one of a series whose premise also names lending, shipping and adaptation funding as decisions worth testing.
→ [EO 2027: Decisions Eat Satellites for Breakfast, Part One: Insurance: the Underwriting Decision is the Product](https://geospatialrisk.substack.com/p/eo-2027-decisions-eat-satellites)

**2. MCP Governance: How to Safely Connect AI Agents to Enterprise Data** — *FME Blog - FME by Safe Software*
A practical checklist for connecting agents to enterprise data, built around three questions and the Five Safes framework. The advice to test every MCP tool with MCP Inspector or Postman before a model sees the output, and to keep tools small and single-purpose, is the kind of concrete step most agentic GIS writing skips.
→ [MCP Governance: How to Safely Connect AI Agents to Enterprise Data](https://fme.safe.com/blog/2026/12/mcp-governance-how-to-safely-connect-ai-agents-to-enterprise-data/)

**3. From Laptop to Lakehouse: Why AWS Putting DuckDB at the Center of Its Analytics Stack Changes Everything** — *Thoughts & Insights — David G. Smith*
Explains what AWS announced at re:Invent, including Athena powered by DuckDB and the DuckDB Scales extension, and traces it back to the August acquisition agreement. It's useful context for anyone whose GeoParquet and spatial SQL work already runs on DuckDB locally.
→ [From Laptop to Lakehouse: Why AWS Putting DuckDB at the Center of Its Analytics Stack Changes Everything](https://davidgsmith.net/thoughts/from-laptop-to-lakehouse-why-aws-putting-duckdb-at-the-center-of-its-analytics-stack-changes-everything.html)

**4. GEM-15 - Global Surface And Terrain Elevation Models (15 Meters) From Sub-Meter Optical Stereo Imagery** — *EarthStuff*
Links the paper, an interactive viewer and the Earth Engine catalog entry for Google's GEM-15, which aggregates 0.5 m stereo imagery into a multi-layer elevation dataset. Halving the grid spacing of open global DEMs matters for urban and canopy work, and the CC BY 4.0 license makes it usable commercially.
→ [GEM-15 - Global Surface And Terrain Elevation Models (15 Meters) From Sub-Meter Optical Stereo Imagery](https://earthstuff.substack.com/p/gem-15-global-surface-and-terrain)

**5. Onward to 2046** — *geoMusings by Bill Dollins*
Bill Dollins marks twenty years of blogging by setting his first post, a note on an ArcObjects GeoTIFF quirk after an ArcGIS Engine 9.2 upgrade, beside his latest one on running a language model in a browser tab. His observation that they're really the same post, build something, hit a snag, write it down, is a short case for practitioner blogging from one of the ecosystem's most consistent voices.
→ [Onward to 2046](https://blog.geomusings.com/2026/12/02/onward-to-2046/)

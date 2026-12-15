# GeoFeeds Daily Briefing — Tuesday, December 15, 2026

*Covering posts from 0800 ET December 14 to 0800 ET December 15. Sources: 234 geospatial feeds.*

---

## Three Topics That Stood Out

**1. Routing Stops Being About Distance**

HERE published two posts arguing that a short line on a map isn't the same thing as a good route. One pictures a dispatcher whose shortest-path plan runs into a low bridge the truck can't clear, a junction backed up for half a mile and a loading dock whose delivery window has already closed. The other sends a 4.11m truck and a family car toward the same address at 5:40am, past a road with 3.35m of clearance. That's a shortcut for the car and a hazard for the truck unless routing knows vehicle height. Google Maps Platform says NINE helped Blueline Taxis cut average pickup times by up to 50%, and Geoapify pitched pedestrian routing to city guide apps. HeiGIT took the question to the sidewalk with a new paper arguing that walkability depends on perceived safety, comfort and personal factors as much as street layout.

*Why this matters:* Logistics, taxis and tourism are commercial verticals these feeds almost never cover, and today they're the customer. The value has moved out of the graph algorithm everyone already has and into constraints and context, like clearances, delivery windows and how safe a street feels.

**2. Terrain and LiDAR by the Square Kilometer**

Elevation data moved in bulk this cycle, at very different scales. Vantor says NGA has contracted it to deliver nearly 2 million square kilometers of high-resolution 3D terrain in support of three U.S. combatant commands. In New South Wales, Spatial Source reports that DCS Spatial Services released LiDAR for 1,318 square kilometers along with the 2026 NSW Topographic Map series, and Tasmania put a new mobile-friendly beta of its LISTmap viewer into public use. Esri covered the processing side. Cody Benkelman wrote about exporting oriented imagery layers with refined accuracy from the ArcGIS Reality products, and two more imagery posts walked through NISAR SAR data in ArcGIS Pro and shoreline monitoring that combines imagery, video and GIS. What the feeds don't offer is detail. Nobody published point densities, vertical accuracy figures or a word on what the buyers plan to do with all those surfaces.

*Why this matters:* LiDAR and point clouds remain the biggest blind spot in these feeds, so a day with real tonnage stands out. The NGA deal is defense buying finished 3D intelligence rather than raw pixels, the same decision-ready shift that runs through most EO business news.

**3. Who Keeps the Lights On**

Several posts were about the plumbing under geospatial work rather than the work itself. geoObserver reports that Even Rouault is back on the GDAL Project Steering Committee, six weeks after announcing on November 4 that he was leaving. Howard Butler proposed his return on the GDAL developer list and Javier Jimenez Shaw reported the vote as unanimous. Spatial Source says a cyber security incident led Maritime Safety Queensland to take its GIS offline as a precaution. Maps Data Design's replay of a Fabric user group session explains that Microsoft is retiring Purview Data Governance, folding the catalog into Fabric, with support for the old approach ending November 12, 2027. And VertiGIS shared strategy and lessons learned for councils moving from on-premises TechnologyOne to OneCouncil, with a real integration example from consultants Michael Studdert and Belinda Kerr.

*Why this matters:* The sovereignty and open-source sustainability arguments usually stay abstract. Here they got concrete. One maintainer's return steadies a library most of the industry runs on, and a cyber incident pulls a state agency's GIS offline. Public buyers should be asking about continuity, not just features.

---

## Top Five Posts

**1. New Paper “From Indices to Practices: The Role of GIScience in Operationalising Walkability for Sustainable Mobility”** — *HeiGIT*
An agenda-setting paper that grew out of a 25-person workshop, "Walking the X-Minute City," at AGILE 2025 in Dresden. It sorts walkability assessments into four dimensions, data epistemology, spatial resolution, temporal resolution and user personalization, and lays out five open challenges for the field.
→ [New Paper “From Indices to Practices: The Role of GIScience in Operationalising Walkability for Sustainable Mobility”](https://heigit.org/new-paper-from-indices-to-practices-the-role-of-giscience-in-operationalising-walkability-for-sustainable-mobility/)

**2. GDAL: Even Rouault is return!** — *#geoObserver*
A short German-language post that closes the loop on November's news that GDAL's lead developer was stepping away. It links the mailing list thread and records the steering committee's unanimous vote, which is the kind of governance detail most people only hear about secondhand.
→ [GDAL: Even Rouault is return!](https://geoobserver.de/2026/12/15/gdal-even-rouault-is-return/)

**3. vSite in 2026: Closing the gap between the trench and the invoice** — *Latest vGIS News and Blogs*
It's a vendor year-in-review, but it's built on contractor economics. It cites the Common Ground Alliance's figure of $83.2 billion in US underground utility damage across nearly 669,000 incidents, with repairs only 5.9% of the cost, and shows how one strike can erase the roughly $200,000 a contractor clears on a $5M job at a 4% margin.
→ [vSite in 2026: Closing the gap between the trench and the invoice](https://www.vgis.io/2026/12/14/vsite-2026-year-in-review-closing-the-gap-between-the-trench-and-the-invoice/)

**4. Fabric Data Governance (R)evolution: Post-Event Replay and Resources** — *Maps Data Design*
A clear explanation of what Microsoft's Purview Data Governance retirement means, what stays, what moves into Fabric and when support ends. Anyone keeping location data inside Fabric gets a replay plus a resource guide and link list for planning the migration.
→ [Fabric Data Governance (R)evolution: Post-Event Replay and Resources](https://mapsdatadesign.substack.com/p/fabric-data-governance-revolution)

**5. What does truck navigation need that a consumer map app can't provide?** — *HERE360 News*
It uses one concrete scenario, a 4.11m truck facing a 3.35m clearance at 5:40am, to show why commercial routing needs vehicle attributes that consumer apps ignore. It's a compact case for treating map data as operational constraint, not just geometry.
→ [What does truck navigation need that a consumer map app can't provide?](https://www.here.com/learn/blog/truck-routing-software-vehicle-height)

# GeoFeeds Daily Briefing — Monday, December 14, 2026

*Covering posts from 0800 ET December 13 to 0800 ET December 14. Sources: 234 geospatial feeds.*

---

## Three Topics That Stood Out

**1. Open Data Builds the Mountain**

Three posts used the same recipe of open elevation data plus OpenStreetMap to put people on a mountain. OpenCage's OSM interview series talked with Dmitrii Magas, a Berlin-based machine learning engineer who got into geospatial data and routing at Lyft and went on to build OpenSki. It's a free, open-source ski map covering around 3,900 resorts worldwide, combining OSM with elevation data so skiers can explore resorts, find routes and read the terrain, and the interview covers how skiers can feed corrections back into OSM. Maps Mania supplied the playful version. Its new hang-gliding simulator, Hang Time, flies over Lake Annecy on terrain built from Mapterhorn, an open-data elevation tile project, with an Endurance mode that rewards riding thermals and ridge lift. A day later it praised Sankaigo Downhill, a Three.js racer on real pistes across Europe, North America and Japan, built from the same elevation and OSM ingredients.

*Why this matters:* Web mapping and 3D terrain get almost no technical coverage in these feeds, yet hobbyists are shipping polished 3D apps from free tiles and a JavaScript library. That's open data judged by usefulness rather than openness, which is exactly the argument CNG has been making.

**2. Hazards, Tundra and Wetlands at Field Scale**

Environmental mapping had a strong showing, much of it from Würzburg's Earth Observation Research Cluster. A new paper builds an area-wide landslide susceptibility map for Bavaria from more than 11,000 recorded events, using slope units and an explainable neural network that flags geology, soil properties and terrain heterogeneity as the dominant predictors. It's part of the EO4Cam project and pulls in DLR's German Remote Sensing Data Center, TU Munich, the Munich Center for Machine Learning, Valencia and Bonn. EORC also announced ColesMap, a SIOS-funded collaboration with UNIS and NTNU that will use centimeter-resolution drone mapping to study how snow, vegetation and Svalbard reindeer interact in the Colesdalen valley. In Australia, Spatial Source reports that UNSW trained rangers from the Dharriwaa Elders Group in Walgett to use QGIS to protect and restore rivers, wetlands and land.

*Why this matters:* Conservation and biodiversity GIS is a persistent gap here, so reindeer, wetlands and landslides in one day is unusual. Watch the explainable network. In hazard work, knowing that geology and soil drive a prediction matters as much as the map, and GeoAI rarely shows its reasoning.

**3. Buying Intelligence, Then Proving It Paid Off**

Two Monday contract announcements show who's paying for maritime geodata. European Space Imaging and Airbus Defence and Space won a €28 million framework contract from the European Maritime Safety Agency to supply very high resolution optical imagery and value-added services for maritime surveillance. Separately, TGS awarded Viridien's Sercel business a multi-year contract for marine seismic software across its towed-streamer and seabed fleets and its office teams. The Spatial Finance and Risk series asks what comes after the purchase. Part Eight argues that a rigorous evaluation compares the expected utility of a policy chosen with new intelligence against the best feasible policy without it, then subtracts acquisition, interpretation, delay and implementation costs. It wants belief calibration, action selection, delivery timestamps, execution and outcomes measured separately. The value question usually arrives after the pilot, it notes, when teams hold detailed technical logs but little evidence about decisions.

*Why this matters:* The EMSA deal is textbook decision-ready intelligence, imagery bundled with services. Contracts like it almost never disclose what the intelligence changed. Spatial Finance and Risk describes the missing half, and vendors who can show a decision trail will tell a stronger story than resolution specs.

---

## Top Five Posts

**1. Part Eight: Measure the Decision, Building an Evidence Trail for Value** — *Spatial Finance and Risk*
It's a practical method for answering the "was it worth it?" question that follows every geospatial pilot. The post separates decision-analytic value from realized value and asks teams to report cases where a map raised confidence without improving the choice.
→ [Part Eight: Measure the Decision, Building an Evidence Trail for Value](https://geospatialrisk.substack.com/p/part-eight-measure-the-decision-building)

**2. Interview: Dmitrii Magas on OpenSki** — *OpenCage Blog*
A builder's account of turning OpenStreetMap and elevation data into a free ski map covering about 3,900 resorts. Magas explains what inspired the project and how skiers can contribute to OSM, which makes it a useful case study in a community-maintained niche dataset.
→ [Interview: Dmitrii Magas on OpenSki](https://blog.opencagedata.com/post/openstreetmap-interview-openski)

**3. New publication on “Landslide susceptibility mapping with explainable AI techniques”** — *Earth Observation News*
An area-wide susceptibility map for Bavaria built on more than 11,000 recorded landslides, with an explainable neural network that names its dominant predictors. It's applied hazard work with a real evidence base and a multi-institution team behind it.
→ [New publication on “Landslide susceptibility mapping with explainable AI techniques”](https://remote-sensing.org/new-publication-on-landslide-susceptibility-mapping-with-explainable-ai-techniques/)

**4. 🌎 America Wasn’t Always Built for Cars** — *The Planet 🌎*
Alexander Verbeek starts from his urban geography studies in Utrecht in the mid-1980s, where a highway had been built in a drained medieval moat that the city restored as a canal by 2020. It's a readable piece of urban historical geography about how planning mistakes get undone.
→ [🌎 America Wasn’t Always Built for Cars](https://theplanet.substack.com/p/america-wasnt-always-built-for-cars)

**5. UNSW provides QGIS training for Walgett water protectors** — *Spatial Source*
Rangers from the Dharriwaa Elders Group learned QGIS to protect and restore rivers, wetlands and land. It's a rare look at people putting desktop GIS to work on their own country rather than at the vendors selling it.
→ [UNSW provides QGIS training for Walgett water protectors](https://www.spatialsource.com.au/unsw-provides-qgis-training-for-walgett-water-protectors/)

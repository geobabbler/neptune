# GeoFeeds Daily Briefing — Friday, December 4, 2026

*Covering posts from 0800 ET December 3 to 0800 ET December 4. Sources: 171 geospatial feeds.*

---

## Three Topics That Stood Out

**1. Showing the Work When AI Does the Analysis**

Bill Dollins posted the talk he gave at the GeoDC meetup on December 2 about how Clairvoyint handles trust. It borrows the 1951 Fitts function allocation model and adds AI as a third participant. People own purpose, judgment and risk, AI interprets and plans, and deterministic code runs the steps and records what happened. Each run keeps a SourceRevision, a BundleRevision and a SourceQuerySnapshot, and any explanation has to cite an evidence receipt tied to that execution, so a fabricated or self-citing receipt gets rejected. His example is pointed. A nearby substation stays a "candidate" dependency for a data center until as-built data proves the connection. EarthDaily profiled crop analyst Felippe Reis, who works the same gap from orbit, since a field can look green and healthy while its yield and quality slide. North River Geographic is writing SQL QA/QC checks for a third Tennessee NG911 addressing client.

*Why this matters:* Agentic GIS keeps landing on the same answer. Narrow the agent and make every claim traceable to an input. Dollins pushes that into versioned evidence a reviewer can audit months later. That's a compliance argument, and regulated buyers will ask for it before AI-built maps leave the building.

**2. Bulk Data Without the Server**

Lat × Long relayed Chris Holmes' three-month check-in on Portolan, the spec for publishing geospatial data on cloud storage without running servers. It now counts 104 catalogs, up from 18 at launch, holding 7,100 collections, more than 8.4 terabytes and 2.5 billion rows. Twenty-one people have opened pull requests on the core projects, a new QGIS plugin searches the full registry and adds any dataset as a layer, and GeoLibre, fastgeoapi, GeoServer Cloud and CARTO SDI have adopted it. Geography Realm reported that NASA has released nearly 8 terabytes of lidar datasets covering 78.3% of California, mapping terrain, tree heights and canopy cover. It's a fuller look at the statewide lidar work first noted here on Wednesday. Esri added a Wet Bulb Globe Temperature layer to Living Atlas for tracking global heat stress through the year, aimed at health, safety and climate analysis.

*Why this matters:* Cloud-native geo spent years on formats. Portolan is a bet on distribution, and going from 18 to 104 catalogs in three months is real traction, with agents named as an audience. Statewide open lidar is the other half. The plumbing exists, but point cloud tutorials still don't.

**3. Asia-Pacific Weighs Who Supplies Its Data**

Geospatial World announced GeoSmart India 2026, running December 16 to 18 at Bharat Mandapam in New Delhi and co-hosted by Survey of India. Its theme is Geospatial Knowledge Infrastructure, and it pitches GKI as critical national infrastructure under the National Geospatial Policy 2022, feeding defence, energy transition, agriculture, banking, supply chains and the blue economy. Spatial Source reported that a Pacific delegation visited China to discuss better access to satellite imagery, ocean observation datasets and geospatial technologies, with the story tagged to SPREP, the region's environment programme. Spatial Source also covered research asking how building information modelling can bring design and surveying together, and what a 3D model can tell us about property ownership. That's a cadastral question as much as a design one, because legal boundaries increasingly live inside buildings rather than on flat parcels.

*Why this matters:* The sovereignty thread usually reads European, Canadian or Australian. Here India sells national geospatial infrastructure as an economic layer, and Pacific island states look to China for imagery and ocean data. Whoever supplies a small nation's baseline data shapes its dependencies for decades. These feeds rarely see that from Asia.

---

## Top Five Posts

**1. Designing Trust Into Geospatial AI Applications: Lessons from Clairvoyint** — *geoMusings by Bill Dollins*
A slide-by-slide write-up of a GeoDC talk on provenance in AI-assisted analysis. It names the specific records the platform keeps and walks through its failure tests, including stale data, truncated queries and model-supplied timestamps that conflict with server records. The line that "no coverage and no exposure are different findings" is a useful check for any overlay analysis.
→ [Designing Trust Into Geospatial AI Applications: Lessons from Clairvoyint](https://blog.geomusings.com/2026/12/04/designing-trust-into-geospatial-ai-applications-lessons-from-clairvoyint/)

**2. Portolan's Adoption, Three Months In** — *Lat × Long*
A short relay of Chris Holmes' ecosystem roundup with hard numbers, 104 catalogs, 7,100 collections and 2.5 billion rows against 18 catalogs at launch. It links to both the roundup and Lat × Long's earlier post on the spec, so it's a quick way in for anyone who missed Portolan the first time.
→ [Portolan's Adoption, Three Months In](https://latlong.blog/2026/12/portolans-adoption-three-months-in.html)

**3. NASA Releases High-Resolution 3D Datasets of California’s Terrain and Vegetation** — *Geography Realm*
Nearly 8 terabytes of lidar-derived terrain, tree height and canopy cover data spanning 78.3% of California. Lidar is one of the least covered topics in these feeds, and this is a statewide public release rather than a vendor demo.
→ [NASA Releases High-Resolution 3D Datasets of California’s Terrain and Vegetation](https://www.geographyrealm.com/california-gis-data-nasa/)

**4. People Behind the Data: Felippe Reis on Reading the Season Ahead** — *EarthDaily Blog*
A profile of an EarthDaily crop analyst who combines satellite observations, weather data and knowledge of crop development to judge what a season means for production. It's a rare look at agricultural EO from the analyst's chair, and at why a green canopy from orbit can hide falling yield and quality.
→ [People Behind the Data: Felippe Reis on Reading the Season Ahead](https://earthdaily.com/blog/people-behind-the-data-felippe-reis-on-reading-the-season-ahead)

**5. Client Number 3 on the TN NG911 Project** — *North River Geographic Systems Inc*
A candid practitioner update on a PostGIS-backed addressing setup for Tennessee NG911 that just picked up a third client who wants something simpler than a commercial vendor's path, and it's moving to the cloud. It covers the unglamorous parts, like QA/QC checks in SQL, default reference layers such as streams and FEMA data, and keeping documentation in the repository.
→ [Client Number 3 on the TN NG911 Project](https://www.northrivergeographic.com/client-number-3-on-the-tn-ng911-project/)

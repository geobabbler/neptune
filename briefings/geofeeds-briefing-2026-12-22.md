# GeoFeeds Daily Briefing — Tuesday, December 22, 2026

*Covering posts from 0800 ET December 21 to 0800 ET December 22. Sources: 234 geospatial feeds.*

---

## Three Topics That Stood Out

**1. Sovereign Earth Observation Gets Contracts and a Canadian Pitch**

TerraWatch's last free newsletter of the year reads like a sovereign procurement ledger. ESA secured another €177M for its dual-use European Resilience from Space programme. Planet signed a €450M expansion with an undisclosed European defence and intelligence customer. Satellogic sold an in-orbit NewSat to a government buyer for $13M. From June 2027, US ITAR rules will cover only commercial SAR satellites producing imagery at 20 cm or sharper. TerraWatch expects that to free Capella's 25 cm Acadia satellites to compete with ICEYE, while Umbra likely stays restricted. At Strategic Geospatial, Will Cadell made the Canadian case. He argues a nation of 41 million can't occupy its three coasts but can observe them, and proposes a shared monitoring service called a Northern Eye for government, defence, shipping, insurance and resource companies. He names federal procurement as the obstacle, because it rewards contractors with an army of resumes.

*Why this matters:* The sovereignty thread has shifted from who controls the data to who signs the contract. Europe is already buying. In these posts, Canada is still at the argument stage. Looser SAR export rules also mean some US vendors can chase the sovereign demand ICEYE has been serving.

**2. Can You Trust the Answer on the Map?**

Three writers landed on the same worry about map products that look finished but can't show their work. In a second Strategic Geospatial post, Will Cadell previewed Sparkgeo benchmarks of geographic knowledge in the frontier AI models. None do a terrible job and none are great, and his advice is not to plan a high-consequence event entirely with AI. He expects chat interfaces to erode Google Maps anyway, which makes good data the moat. Maps Mania reviewed Streetvivo, which shows how busy streets are in 523 cities by hour and day. It's pitched at retailers and property developers, yet it doesn't appear to publish its data sources or method, so the blog treats it as a guide rather than gospel. TerraWatch saw the same hesitation among enterprises, few of which use EO foundation models, embeddings or agents operationally. They're asking who's responsible when a model gets it wrong.

*Why this matters:* GeoAI coverage is mostly supply-side, heavy on launches and light on production results. These posts explain part of the gap. Buyers want provenance and accountability before they commit, and a published benchmark or methodology page would do more for adoption than another demo.

**3. Radar and Lasers Get a Rare Day in the Feeds**

Active sensing turned up in several unrelated places. EarthStuff shared a paper that used InSAR on Sentinel-1 data from 2016 to 2025 to map potash mining subsidence near the Waste Isolation Pilot Plant, the New Mexico repository for transuranic defense waste. It found four areas of active subsidence, with maximum cumulative displacement of about 500 mm. Two processing approaches agreed on that maximum to within 0.5% to 4%, and the authors used the results to propose locations for new monitoring wells. In Australia, Spatial Source reported that Camden Council secured $60,000 for a LiDAR program to map public trees and give insight into canopy health and urban heat. Geospatial1 carried a release on EULIAA, a four-year Horizon Europe project whose compact ground-based lidars track high-altitude winds and temperatures. Its headline cites 1,000 hours of unattended operation, and Altechna supplied key optics.

*Why this matters:* LiDAR workflows and SAR interferometry are two of the most stubborn gaps in these feeds, despite heavy use in practice. The work here isn't about platforms or AI. It's about where to drill a well and which trees are struggling, the applied detail this ecosystem usually skips.

---

## Top Five Posts

**1. Earth Observation Essentials: December 21** — *TerraWatch Space Newsletter*
Aravind grades 15 predictions made in January and comes out with eight hits, four mixed, two misses and one left open for readers. The review covers sovereignty, launch costs, acquisitions and commercial adoption, and the ITAR explainer spells out which SAR operators gain. It's the most efficient single read on the EO market's year.
→ [Earth Observation Essentials: December 21](https://newsletter.terrawatchspace.com/earth-observation-essentials-december-21/)

**2. Rewriting the map** — *Strategic Geospatial*
Will Cadell works through what happens to consumer maps when AI becomes the front door to the internet. He assumes most people won't plug into a specialist MCP environment, so the models have to be good out of the box. The post includes preliminary results from Sparkgeo's upcoming benchmark of the frontier labs.
→ [Rewriting the map](https://www.strategicgeospatial.com/p/rewriting-the-map)

**3. Why You Can't Just Drop a 3D AutoCAD Drawing into a GIS** — *GIS and Maps*
A county health department's request to store sewer system models in the GIS becomes a clear lesson in datums, projections and grid versus ground distances. The practical answer is to store an accurate location with a clean record and link out to the CAD file. It's handy to forward the next time a colleague asks.
→ [Why You Can't Just Drop a 3D AutoCAD Drawing into a GIS](https://gisandmaps.substack.com/p/why-you-cant-just-drop-a-3d-autocad)

**4. Mapping Mining Induced Subsidence To Evaluate Hydrogeologic Sensitivity Near The Waste Isolation Pilot Plant** — *EarthStuff*
This share points to a study that runs two InSAR methods side by side, a Small Baseline Subset approach and NASA's hybrid persistent and distributed scatterer tool. It then combines the deformation results with subsurface geology to narrow four subsiding areas down to two worth instrumenting. It's a good example of remote sensing feeding a specific field decision.
→ [Mapping Mining Induced Subsidence To Evaluate Hydrogeologic Sensitivity Near The Waste Isolation Pilot Plant](https://earthstuff.substack.com/p/mapping-mining-induced-subsidence)

**5. How Busy is Your Street?** — *Maps Mania*
Keir Clarke explains what Streetvivo does well, including a timeline that compares weekday, Saturday and Sunday foot traffic street by street. The review then asks where the numbers come from, and whether relative busyness tells a retailer how many people will actually walk past. Retail site selection rarely gets this kind of scrutiny in the feeds.
→ [How Busy is Your Street?](http://googlemapsmania.blogspot.com/2026/12/how-busy-is-your-street.html)

# GeoFeeds Daily Briefing — Friday, December 25, 2026

*Covering posts from 0800 ET December 24 to 0800 ET December 25. Sources: 234 geospatial feeds.*

---

## Three Topics That Stood Out

**1. A Clean-Looking Model Still Needs Checking**

xyHt ran two pieces about 3D data that looks right and isn't. In "The Failure Atlas," Peter Yang and Mark Chen of scanner maker Tersus sort bad handheld SLAM scans into tilting, layering and ghosting, then trace each to likely causes. Half a degree of lean across a 50-meter corridor puts the far end about 44 centimeters out. An RTK receiver can report Fixed while sitting decimeters off. In the other piece, SimActive CEO Philippe Simard says many Gaussian splatting tools let the software move the ellipsoids during training, which ruins later measurements. Correlator3D starts from the point cloud and locks them in place. He also notes there's no quality standard for splats. The ArcGIS Blog covered a related chore in utility networks, pointing to ArcGIS Pro tools that help correct topology errors automatically.

*Why this matters:* Point cloud workflows are among the most conspicuous gaps in these feeds, so two practical pieces in a day is unusual. Both come from vendors, but the advice travels. As splats spread through commercial platforms, buyers need to ask how a model was checked, because good looks prove nothing.

**2. Capture Is Easy Now, Handing It Over Isn't**

At INTERGEO 2026 in Munich, executives from Autodesk, Trimble, Hexagon and Esri agreed that collecting geodata is no longer the hard part. xyHt's report on the press conference has Hexagon's Bernhard Richter saying too many deliverables still depend on manual conversions. Trimble's Boris Skopljak compared giving a field crew the full BIM model to handing over the keys to a library and asking for one passage. Esri Deutschland's Marko Prisky showed an emergency agent that traces a power outage, finds affected hospitals and plans an evacuation route, and he named MCP as a way for agents to reach data wherever it sits. OsmAnd's Christmas post shows the handover problem at pocket size. A GPX backup of your favorites stores only the points, so keeping the attached photos and videos means exporting to its own .osf format.

*Why this matters:* When Esri and Trimble both name MCP on a trade show main stage, agentic GIS has moved past hobby experiments. It's still a stage demo, though, and these feeds rarely show agents in production with measured results. Skopljak called the obstacle a human problem, which no protocol will fix.

**3. Comparison Depends on a Common Yardstick**

Two posts showed how much a map changes once places are measured the same way. Martin W. Lewis at GeoCurrents mapped real per capita income by state, which adjusts for regional prices. California drops a few tiers, largely because of housing costs, while Nebraska and the Dakotas come out relatively prosperous. He's upfront about the limits, since the measure ignores personal taxes and averages hide inequality. In xyHt, Esri's Ryan Perkl introduced OpenPlanMap, which translates land-use plans from different jurisdictions into one vocabulary so neighbors can compare them. That can expose an industrial zone sitting against the next town's planned conservation area. Anyone can contribute a plan with spatial data, but only those from authoritative jurisdictions reach the official global layer. Perkl concedes the shared classification is imperfect and says it took diplomacy between European and American planning standards.

*Why this matters:* The open data debate has been shifting from whether data is published to whether it's useful. A 400-page plan in a PDF is public and nearly useless for comparison. Harmonizing is where the value gets added, and also where somebody's judgment gets baked in, so document the choices.

---

## Top Five Posts

**1. The Failure Atlas** — *xyHt*
This is a field guide to diagnosing bad handheld SLAM scans by what you see on screen, backed by a triage table and a five-step recovery ladder that starts with reprocessing. It separates residuals at fitted control points from real accuracy checks. The authors work for a scanner maker, but they say none of it is specific to one make.
→ [The Failure Atlas](https://www.xyht.com/magazine/magazine-magazine/the-failure-atlas/)

**2. In Terms of “Real Per Capita Income by State,” the Neglected Northern Great Plains Is One of the Most Prosperous Parts of the United States** — *GeoCurrents*
Lewis walks through what the metric includes and leaves out, then sets the map beside disposable income and housing costs. Nebraska ranked ninth in real GDP growth from 2020 to 2025 while placing only 24th in population growth. He credits Grok for part of the Nebraska and Iowa explanation, so treat that section as a lead to check.
→ [In Terms of “Real Per Capita Income by State,” the Neglected Northern Great Plains Is One of the Most Prosperous Parts of the United States](https://www.geocurrents.info/blog/2026/12/24/in-terms-of-real-per-capita-income-by-state-the-neglected-northern-great-plains-is-one-of-the-most-prosperous-parts-of-the-united-states/)

**3. Gaussian Splats You Can Measure** — *xyHt*
The interview gets into why splats and survey accuracy pull against each other, and what imagery you need to make a good one. It also reports that government agencies and other end users aren't yet asking for splats as deliverables. That's a useful demand-side detail from someone selling the software.
→ [Gaussian Splats You Can Measure](https://www.xyht.com/magazine/magazine-magazine/gaussian-splats-you-can-measure/)

**4. OpenPlanMap: A New Way to Share and Compare Land-Use Plans** — *xyHt*
Perkl explains how the platform handles competing plans for the same place, from official documents to a neighborhood association's vision. Each contributor gets an estimate of the plan's CO2 impact. He points to ParkScore as evidence that public comparison can prompt cities to invest.
→ [OpenPlanMap: A New Way to Share and Compare Land-Use Plans](https://www.xyht.com/magazine/magazine-magazine/openplanmap-a-new-way-to-share-and-compare-land-use-plans/)

**5. Real World, Real Data, Real Decisions** — *xyHt*
It's rare to get four major vendors answering the same questions on one stage, and this report quotes them at length. The closing discussion covers who decides when an agent may act and why universities should teach people to validate AI results. The tunnel example, where a 10-centimeter conflict gets fixed before the survey crew leaves, makes the connected-data pitch concrete.
→ [Real World, Real Data, Real Decisions](https://www.xyht.com/magazine/magazine-magazine/real-world-real-data-real-decisions/)

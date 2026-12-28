# GeoFeeds Daily Briefing — Monday, December 28, 2026

*Covering posts from 0800 ET December 27 to 0800 ET December 28. Sources: 234 geospatial feeds.*

---

## Three Topics That Stood Out

**1. Who Gets to Draw the Boundary**

GeoCurrents opened a series critiquing Nate Silver's new regional map of the United States. It agrees with Silver that the Census Bureau's four mega-regions lump together places as different as San Francisco and Cody, Wyoming. But it objects to splitting the Great Plains mostly along a time zone line, and wants landforms, climate and vegetation to count for more. Spatial Reserves covered the opposite approach. The Census Bureau's new Statistical Grid ignores places altogether and uses 1-by-1-kilometer cells across six regions, with housing unit and group quarters counts to match. Cells rarely change, so comparisons over time get easier. The Planet looked at boundaries set by nature. New Zealand recognized the Whanganui River as a legal person from the mountains to the sea, and Spain did the same for the Mar Menor lagoon and its watershed in 2022.

*Why this matters:* Usefulness is becoming the test for open data, and units are part of that. A grid suits models, a county suits policy and a watershed suits a river. Software will happily aggregate to any of them, so choosing the right one is still the analyst's job.

**2. GeoAI Talk Versus GeoAI Work**

Bill Dollins used geoMusings to ask whether constant self-promotion is hurting the field. His sharpest point is about geospatial AI. With so many announcements, demos and podcasts, someone with a real solution could decide they're too late when the problem hasn't actually been solved. He compares it to vendors who announce products early to freeze a market, except here it could happen by accident. Two other posts give you something to check. The GEOAI group at Lebanon's National Center for Remote Sensing presented an entropy-based method for evaluating explainable AI in image segmentation. Its newsletter also points to GoPilot demos covering Amazon forest change, Nigerian rice, Manila flood exposure and Saudi methane. RustGIS v0.13.0 arrived with 464 pull requests from 30 contributors, and its AI Assistant gets one line in a list led by Z and M value handling.

*Why this matters:* GeoAI coverage is mostly supply-side, with few production systems and fewer measured outcomes. That makes it hard to tell solved problems from well-marketed ones. Explainability research and public pull requests are slower to produce than a demo, but a buyer can actually inspect them.

**3. Simulations You Can Look Inside**

Christopher Ren at Applied Geospatial replayed the EF-1 tornado that hit Santa Fe on October 24 using WOOF, a weather model with a 333-meter grid. The standard HRRR forecast runs at 3 kilometers. WOOF can't resolve a tornado at most about 90 meters wide, but it did capture the parent storm and its rotation. Ren then released about a million virtual air parcels into the model's winds and drew their paths as twisting ribbons. He's open about the flaws, noting that WOOF spun up more storms than radar showed. Maps Mania featured a calmer example in OVNL, Matt Timmermans' live 3D map of the Netherlands. It recreates motorway traffic from roadside sensors that report vehicle counts and average speeds, and it shows planes, trains, trams, buses and ferries over 3D buildings and individual trees. You can even ride along in the cab.

*Why this matters:* The world model debate asks whether AI could make structured spatial data unnecessary. Both of these projects point the other way. One depends on physics equations and the other on open Dutch transport data, and in each case you can trace the picture back to its inputs.

---

## Top Five Posts

**1. The Branding Industrial Complex** — *geoMusings by Bill Dollins*
Dollins backs up his argument with research, including a study of 106 weeks of LinkedIn activity at one consultancy. New followers and website visits helped explain sales there, while likes and comments didn't. He's also upfront that he runs a company and has blogged for twenty years.
→ [The Branding Industrial Complex](https://blog.geomusings.com/2026/12/28/the-branding-industrial-complex/)

**2. Twist and Shout: Running a GPU-accelerated Weather Simulation through a Tornado’s Mesocyclone** — *Applied Geospatial*
Ren walks through each step, from calculating vorticity to resampling winds so the two models can be compared fairly. The post explains what the simulation can and can't show, and the visualization method is described well enough to borrow ideas from.
→ [Twist and Shout: Running a GPU-accelerated Weather Simulation through a Tornado’s Mesocyclone](https://christopherren.substack.com/p/twist-and-shout-visualizing-mesocyclones)

**3. Nate Silver’s Interesting but Problematic Regionalization of the United States** — *GeoCurrents*
This is a clear refresher on how geographers define regions, including the difference between formal and functional ones. It tests the ideas on real places such as Modoc County, which the author says has more in common with Cody's county in Wyoming than with core California. More installments are coming.
→ [Nate Silver’s Interesting but Problematic Regionalization of the United States](https://www.geocurrents.info/blog/2026/12/27/nate-silvers-interesting-but-problematic-regionalization-of-the-united-states/)

**4. Blocks of US Census Bureau Data served as Statistical Grids** — *Spatial Reserves*
Joseph Kerski, a former Census Bureau geographer, gives a quick introduction to a new public dataset you can use right away. It comes as shapefiles, GeoPackages and geodatabases. He's also asking readers whether a streaming version exists.
→ [Blocks of US Census Bureau Data served as Statistical Grids](https://spatialreserves.wordpress.com/2026/12/28/blocks-of-us-census-bureau-statistical-grid/)

**5. The Netherlands in Motion** — *Maps Mania*
Most 3D map dioramas stop at a single city, and OVNL covers a whole country. The post explains what's live, what's simulated and what you can click on, including departures and delays at individual stops. It's a good look at what one developer can build from open datasets.
→ [The Netherlands in Motion](http://googlemapsmania.blogspot.com/2026/12/the-netherlands-in-motion.html)

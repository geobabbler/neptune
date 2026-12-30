# GeoFeeds Daily Briefing — Wednesday, December 30, 2026

*Covering posts from 0800 ET December 29 to 0800 ET December 30. Sources: 234 geospatial feeds.*

---

## Three Topics That Stood Out

**1. National Datasets, Flaws Included**

Two independent bloggers took new national datasets apart and reported what doesn't work. David G. Smith compared the Census Bureau's 1-kilometer Statistical Grid with H3, S2 and Europe's equivalent. Permanent cell IDs turn housing growth into a table join, but there are six separate projections, and cells won't sum to county totals. Only housing unit and group quarters counts are available so far, and Smith expects privacy protection to get difficult in rural cells with one or two households. On Tech Blog, version 3 of the GM-SEUS solar dataset gets a similar inspection. It maps 5,419,174 panel rows across the continental US, up from 3.4 million panels in version 2. OpenStreetMap supplied about 1.4 million of those rows. The review shows that some rows are missing, some are only partly outlined and others are split across two records.

*Why this matters:* The open data debate has moved from whether data is open to whether it's useful. Reviews like these are how you find out. The solar one is also a rare look at energy, a commercial sector these feeds barely cover, and it leans heavily on volunteer mapping.

**2. Free Pixels Still Need Reading**

EarthStuff collected material on Laguna Colorada, a salt lake at about 4,300 meters in Bolivia, and it's a neat lesson in image interpretation. Algae and minerals make the water look red to the naked eye. An April 2025 Sentinel-2 image shows it greenish-yellow. The new one, acquired on August 25, 2026, is false color and uses the near-infrared channel, so red marks vegetation and the post's headline describes the lake as blue and brown. The same roundup links a 2026 paper that the headline credits with measuring 3,157 milligrams of lithium per liter, in water where James's flamingos breed. GeoWGS84 Corp. looked at imagery you have to pay for. Its guide covers minimum order sizes, a condition it says customers tend to overlook, and names agriculture, construction and mining among the industries that rely on satellite images.

*Why this matters:* The standard EO pitch says pixels are a commodity and the value is in interpretation. One lake in three colors supports the second half. Minimum orders complicate the first, because commercial buyers still run into purchasing terms that vendors rarely discuss in public.

**3. Teaching the Practical Stuff**

Several posts were about helping people do the work. #geoObserver closed its year with news of OpenStreetMap Campus, a training platform from the German association FOSSGIS that went online just before Christmas. It's for individuals as well as teams from clubs, public agencies and companies, it's funded by the German Foundation for Engagement and Volunteering, and its first open course dates are already listed. In Spanish, MappingGIS published a tutorial on two practical methods for supervised classification of Sentinel-2 images with machine learning, which learns from training data where older analysis relied on rules the user defined. Esri's ArcGIS Blog covered a less glamorous skill, using hosted feature layer views to control what the public can see when you share data. Spatialists pointed to Robin Cole's review of 2026, which includes how coding agents are changing the way people collaborate on software.

*Why this matters:* GIS reinvention talk has moved from "will we survive?" to "how do I do this today?" Hands-on tutorials remain one of the feeds' biggest gaps. It's telling that two of these come in German and Spanish, outside the English-language conversation that usually sets the agenda.

---

## Top Five Posts

**1. Census Data That Stays Put:  What The New US Census Bureau 1km Statistical Grid Means for Spatial Analysis** — *Thoughts & Insights — David G. Smith*
Smith answers the question many analysts will ask first, which is why the Census Bureau didn't just use H3. He includes a comparison table, a short DuckDB and GeoPandas example, and four limitations to plan around. It goes well beyond the announcement coverage.
→ [Census Data That Stays Put:  What The New US Census Bureau 1km Statistical Grid Means for Spatial Analysis](https://davidgsmith.net/thoughts/census-data-that-stays-put-what-the-new-us-census-bureau-1km-statistical-grid-means-for-spatial-analysis.html)

**2. 5.4M Solar Panels** — *Tech Blog*
This is a full walkthrough of the GM-SEUS release, from the 1.8 GB download to finished QGIS maps, with every DuckDB query included. It breaks down where the records came from and how complete each column is. You could reuse the GeoPackage-to-Parquet steps on almost any vector dataset.
→ [5.4M Solar Panels](https://tech.marksblogg.com/american-solar-farms-v3.html)

**3. The Great Continental Divide** — *Maps Mania*
Keir Clarke features a Playable STEM simulation that releases 12 virtual raindrops wherever you click in South America, then follows each one to its river system or ocean. Along the Andes, drops that start close together can end up in different oceans. There are Europe and North America versions too, plus links to the River Runner maps for comparison.
→ [The Great Continental Divide](http://googlemapsmania.blogspot.com/2026/12/the-great-continental-divide.html)

**4. Washington’s Civil War Defenses, As Seen Through a 1938 Tour Map** — *Worlds Revealed*
The Library of Congress uses a National Park Service pamphlet to trace a parkway that was meant to link the city's Civil War forts and never got built. Comparing the maps shows why, as the street grid had spread well past the forts by 1938. Planners dropped the idea in the 1960s over traffic, though trails connect some of the sites today.
→ [Washington’s Civil War Defenses, As Seen Through a 1938 Tour Map](https://blogs.loc.gov/maps/2026/12/washingtons-civil-war-defenses-as-seen-through-a-1938-tour-map/)

**5. Geospatial, remote sensing, and AI in 2026 and 2027** — *Spatialists – geospatial news*
This is a short pointer to Robin Cole's look back at a year of AI and satellite imagery, covering foundation models, embeddings and coding agents. Cole also makes five predictions for 2027. It's a handy starting point if you're taking stock of remote sensing before the new year.
→ [Geospatial, remote sensing, and AI in 2026 and 2027](https://spatialists.ch/posts/2026/12/30-geospatial-remote-sensing-and-ai-in-2026-and-2027/)

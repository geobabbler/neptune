# GeoFeeds Daily Briefing — Sunday, December 27, 2026

*Covering posts from 0800 ET December 26 to 0800 ET December 27. Sources: 234 geospatial feeds.*

---

## Three Topics That Stood Out

**1. What a Pixel Is Actually Worth**

Imagico.de put satellite imagery on a common scale by pricing it per megapixel instead of per square kilometer. Archive commercial imagery at 30 to 50 centimeters runs about 15 dollars or euros per square kilometer, usually with a 25 square kilometer minimum. That works out to roughly 3.75 per megapixel. Landsat and Sentinel-2 come in at 0.03 to 0.05, and they aren't zero because someone qualified still has to pick a usable scene. The post also argues that a Sentinel-2 pixel is the better pixel, with full multispectral data and decent radiometric calibration that commercial imagery lacks. weeklyOSM 857 has a case where finer detail is a liability. Tommaso Chiaronzi's flyhigher tool coarsens drone maps to around 4 centimeters per pixel before sharing so people are harder to recognize. Its README warns that this reduces the risk without making an image anonymous.

*Why this matters:* The standard EO pitch treats raw pixels as a commodity and sells the intelligence on top. Imagico shows the unglamorous middle, where scene selection and processing cost real money even when data is open. That's the funding gap the openness debate keeps circling.

**2. OpenStreetMap as the Reference Copy**

Several items in weeklyOSM 857 are about checking one source against another. Tourist Maps compared its own points of interest with OpenStreetMap and found around 45 percent were misplaced by more than 100 metres. In several cases where a business had closed, OSM already showed what replaced it. The team is asking for feedback on its method. cMartin built OSMCorrection to test whether a business's hours, phone number and email in OSM match its own website. Fotoshi released Entrata 1200, an open set of 1,200 labelled photos from 63 countries for training entrance recognition. Imagico.de raises the same question for imagery, noting that Sentinel-2's positional accuracy is much higher relative to its pixel size than commercial imagery's. In Seoul, an OSGeo Korean chapter workshop featured OSM tiles updated hourly with South Korean security facilities removed.

*Why this matters:* Usefulness is replacing openness as the test for open data, and you can't judge usefulness without checking. The Korean tiles add a sovereignty wrinkle. Once a government's security rules shape the local copy, "the OSM version" depends on where you're standing.

**3. GIS Basics Get a Hands-On Refresh**

Geography Realm spent Saturday on fundamentals, pairing three explainers with three interactive companions, all by Caitlin Dempsey. The interpolation set compares inverse distance weighting, local polynomials, splines and kriging, with a map for seeing how the methods differ. The buffer set covers uniform, variable, setback and donut types, then lets you change distances and identify the buildings that fall inside. The Voronoi pair explains how to make the polygons in QGIS or ArcGIS Pro, and its companion lets you add, drag and remove points while the cells redraw. Structured training turned up too. weeklyOSM reports that Germany's FOSSGIS e.V. has launched openstreetmap-campus.de with five slide-based modules on OSM, iD and JOSM. Its first online basic course runs on February 4, 9 and 10, costs 107 euros for private individuals, and the program is still looking for trainers.

*Why this matters:* Agents can now run a buffer or a kriging job on request, so the scarce skill is knowing whether the answer makes sense. That's learned by moving points around and watching results change. Tutorials remain thin in these feeds, so six teaching posts in a day stand out.

---

## Top Five Posts

**1. Satellite imagery costs – some observations** — *Imagico.de*
The post shows its arithmetic, so you can rerun the per-megapixel comparison with your own quotes. It also explains why cheap processed products built on open data are hard to sustain and often cross-financed. The author sells two of the mosaics being compared, at 1 and 2.50 euros per megapixel, and says plainly that the figures aren't directly comparable.
→ [Satellite imagery costs – some observations](https://imagico.de/blog/en/satellite-imagery-costs-some-observations/)

**2. weeklyOSM 857** — *weeklyOSM*
This issue goes well beyond tagging votes. Pascal Cauhepe's guide to accessible SVG maps was tested with keyboard, screen reader, voice control and zoom, and found that an interactive legend beats grouping countries into buttons. There's also Streetvivo, which maps how busy streets are on foot in more than 500 cities.
→ [weeklyOSM 857](https://weeklyosm.eu/archives/0857/)

**3. GIS and Spatial Interpolation Methods** — *Geography Realm*
Interpolation estimates values between the places you measured, and the choice of method affects the surface you get. This explainer compares IDW, kriging and other GIS methods side by side. It's a handy refresher before accepting a tool's default.
→ [GIS and Spatial Interpolation Methods](https://www.geographyrealm.com/gis-spatial-interpolation-methods/)

**4. Explore Buffers** — *Geography Realm*
The interactive map lets you adjust buffer distances, compare buffer types and identify buildings within the selected area. That makes it easy to see how much a result depends on the distance you pick. It would work well in a classroom or with a client who has never opened a GIS.
→ [Explore Buffers](https://www.geographyrealm.com/explore-buffers/)

**5. Voronoi Diagrams and GIS** — *Geography Realm*
Voronoi diagrams, also called Thiessen polygons, draw a boundary around each point to show the area closest to it. The post covers making them in both QGIS and ArcGIS Pro, so it's useful whichever one you run. Pair it with the site's draggable version to see how the cells form.
→ [Voronoi Diagrams and GIS](https://www.geographyrealm.com/voronoi-diagrams-and-gis/)

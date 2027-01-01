# GeoFeeds Daily Briefing — Friday, January 1, 2027

*Covering posts from 0800 ET December 31 to 0800 ET January 1. Sources: 234 geospatial feeds.*

---

## Three Topics That Stood Out

**1. Lighter Data Plumbing**

David G. Smith went through Aleksei Aleinikov's benchmark of a layered data pipeline, built with DuckDB and Parquet on about 47.5 million New York taxi records. A full rebuild took 15.58 seconds on one machine. Rebuilding a single month took 1.38. Smith's reading is that the cleaning layer earns its storage because it does the expensive work once, while the polished final tables are only worth keeping if someone needs the speed. He adds a spatial catch. If a watershed boundary or Census vintage changes, derived results can change even when the raw readings haven't, so reference layers need versioning too. Spatialists covered another lean setup. Mapterhorn, an open-source project known for terrain, now has a very early imagery release, with global Sentinel-2 tiles at 10 meters and SWISSIMAGE at 10 centimeters for Switzerland. Both are served as PMTiles, and more countries are planned.

*Why this matters:* Cloud-native geospatial has spent years settling formats. The harder question now is how much machinery to put around them. Practical guidance with measured numbers is still scarce in these feeds, and this benchmark gives small teams a good reason to test one machine before paying for a cluster.

**2. Web Maps Made for Fun**

Steven at KnowWhere looked back on a year of making web maps with AI, which has produced 41 posts and maps of pubs, petrol prices and Shakespeare. He says he can read code but can't really understand it. His map of Hiroshige's views of Edo took about an hour, with 15 to 20 minutes of his own input. The data was harder. Software decided Shakespeare had mentioned the town of Maidenhead 14 times, and an early fuel map put petrol stations in the North Sea. Maps Mania featured something much bigger, TripGeo's Great British Travel Adventure. It's an open-world game covering Britain and Ireland, with real roads, railways, rivers and terrain, nearly 1,000 landmarks and thirteen ways to travel. Players can solve a Scrambled Map puzzle in every town or build their own monorail network in any city or large town.

*Why this matters:* The reinvention debate keeps asking what's left for GIS people once AI writes the code. KnowWhere's year suggests an answer, which is knowing when the data is wrong and whether you're allowed to use it. Those skills matter far beyond hobby maps.

**3. Where You Draw the Line**

GeoCurrents continued its argument with Nate Silver's regional map of the United States, which treats California as a region in its own right. Martin W. Lewis thinks the state is too diverse for that and draws a smaller California, bounded by mountains. He doesn't follow watersheds strictly. Much of the Pit River drainage is left out, although the river flows into the Sacramento, because the plateau it crosses has more in common with Nevada and Oregon. He also finds that the Indigenous California cultural area fits his outline well, and says some published maps push it too far east. Geography Realm got at a related problem with an interactive lesson on nearest neighbor analysis, which measures patterns in points. Readers can move the points or adjust the study area, then watch the results change. In both posts, the boundary is a decision that shapes the answer.

*Why this matters:* AI tools will happily run an analysis on whatever boundary they're given. Deciding whether it's the right boundary still takes someone who knows the place and the question. That's the domain knowledge independent voices keep defending, and it rarely gets shown this concretely.

---

## Top Five Posts

**1. The Lakehouse Doesn't Need More Layers. It Needs Better Decisions** — *Thoughts & Insights — David G. Smith*
Smith reports the benchmark's numbers and is clear about their limits, since they come from one machine and one set of rules. One useful detail is that sorting the cleaned data before writing it cut storage from roughly 879 MB to 748 MB. He finishes with five questions to ask before adding another layer.
→ [The Lakehouse Doesn't Need More Layers. It Needs Better Decisions](https://davidgsmith.net/thoughts/the-lakehouse-doesnt-need-more-layers-it-needs-better-decisions.html)

**2. My year of vibe coding** — *KnowWhere*
This is a candid account from someone who isn't a developer, covering failures as well as finished maps. He describes pasting fixes onto a live server with no backups, and admits he's become blasé about approving the AI's permission requests. The tips at the end are practical for anyone thinking of trying it.
→ [My year of vibe coding](https://knowwhereconsulting.co.uk/blog/my-year-of-vibe-coding/)

**3. Assessing The Risk Of Fire-Driven Feedbacks In The Congo Basin [Africa]** — *EarthStuff*
EarthStuff shares a paper on rising fire activity in the world's second-largest tropical forest. Cloud, dense canopy and small, short-lived fires mean satellites probably miss much of it, so carbon emissions may be underestimated. It's a useful look at the limits of satellite fire detection in a region these feeds seldom cover.
→ [Assessing The Risk Of Fire-Driven Feedbacks In The Congo Basin [Africa]](https://earthstuff.substack.com/p/assessing-the-risk-of-fire-driven)

**4. The Distinctive California Region, Part One: Topographical Limits and the Indigenous Cultural Area** — *GeoCurrents*
Lewis shows his reasoning at each edge of the map, using climate, vegetation, rivers and food traditions. He explains why Bakersfield belongs in his California even though it averages only 6.2 inches of precipitation a year. The next post will take on the modern region, county by county.
→ [The Distinctive California Region, Part One: Topographical Limits and the Indigenous Cultural Area](https://www.geocurrents.info/blog/2026/12/31/the-distinctive-california-region-part-one-topographical-limits-and-the-indigenous-cultural-area/)

**5. Mapterhorn imagery** — *Spatialists – geospatial news*
It's a short post, but it catches the project's move into imagery right at the start. If you build web maps, it's an early pointer to open-source code and ready-tiled imagery, including very detailed coverage of Switzerland.
→ [Mapterhorn imagery](https://spatialists.ch/posts/2026/12/31-mapterhorn-imagery/)

## 2027-01-01 — Grades guide: jump links, slip gauge and grade 3 FAQs (v1.0.171)

- /guides/gage-block-grades.html is the site's top page after home in Search Console (Dec 1 to Dec 29: 401 impressions, 6 clicks, 1.5% CTR, position 9.7). Queries included "slip gauge grades", "grade 3", "gauge block grade chart" and "grade 0 gage block tolerance". The page gets an "On this page" jump nav (grade names, tolerance chart, what to buy, worked example, FAQ) with section anchors, and two FAQs (visible and in FAQPage JSON-LD): what slip gauge grades are (ISO 3650 K, 0, 1, 2) and what a grade 3 block is (GGG-G-15C). No new tolerance figures; the chart is unchanged. New `test/grades-page.test.js` checks anchors, jump links, FAQ count and that JSON-LD matches the visible FAQ. Sitemap lastmod is 2027-01-01 for the guide. The calculator and `algorithm.js` are unchanged.
- Version stamp is 1.0.171. Rollback is v1.0.170 at 6682786.

## 2026-12-28 — Home page links every on-site guide (v1.0.170)

- The home page "Related guides" list linked 4 of the 7 guides on this site. It now also links Gage block care and storage, Verify a height gage, and Sine plate setup, so every on-site guide has a link from the home page. Search Console (Nov 28 to Dec 26): the care and storage guide had 48 impressions at position 14.9 with 0 clicks, including "how do i properly care for and store gauge blocks?" (8 impressions, position 33), and it was not linked from the home page. The height gage and sine plate guides had 4 and 3 internal links. Only those three footer links and their separators were added; the calculator, its scripts and `algorithm.js` are unchanged. Calculator output for 1.2345, 0.8682 and 2.5882 in (81-piece) and 25.4 mm (88-piece) matched v1.0.169 exactly. New `test/home-guide-links.test.js` checks all 7 guides are linked once from the home Related guides nav, targets exist and are indexable, separators, and the locked footer text. Sitemap lastmod is 2026-12-28 for /.
- Version stamp is 1.0.170. Rollback is v1.0.169 at d51982c.

## 2026-12-15 — Calculators hub: structured data lists every calculator (v1.0.169)

- The /calculators/ page links 22 calculators, but its ItemList JSON-LD named only 10 (none of the 12 shop and reference calculators: angle gage blocks, stack tolerance, temperature correction, inch/mm conversion, sine bar angle table, tap drill, thread wire, dovetail, taper, bolt circle, speeds and feeds, countersink depth). The ItemList now names all 22 using each page's own title, and the page gets the BreadcrumbList the other calculator pages already have. The meta and og descriptions (204 characters, listing only stack calculators) are now 153 characters and mention the shop calculators. Visible page content is unchanged. `test/shop-crosslinks.test.js` checks every calculator card is in the ItemList, positions, no broken URLs, the BreadcrumbList and the description length. Sitemap lastmod is 2026-12-15 for /calculators/. `algorithm.js` is unchanged.
- Version stamp is 1.0.169. Rollback is v1.0.168 at c9b53fe.

## 2026-12-13 — Stack pages: search snippets end on whole sentences (v1.0.168)

- 19 of the 62 stack pages had a meta description cut mid-phrase by the 158-character clip, so Google showed endings like "a setup that wants two full inches and.", "a 5 in sine bar at 30." or "because." The six sine-bar pages (1.2941, 1.7101, 1.7365, 2.5882, 3.4202, 3.5355 and 7.0711 in) lost their whole "Stack height for a … sine bar at … degrees" sentence and showed only the block list. The 2.000 in page had 12 impressions at position 8.7 with 0 clicks (Search Console, Nov 13 to Dec 11).
- `scripts/build-stacks.js` now builds the description from whole sentences of the shop use: the full lead first, then a compact lead ("2.000 in, 81-piece set: 2.000 (1 block).") if no sentence fits. Six recipes get a shorter `metaUse` that only restates their existing use text. The build fails if no whole sentence fits, and `test/stacks.test.js` checks every description ends on whole sentences and matches og:description. Page bodies, titles, stacks and JSON-LD are unchanged; sitemap lastmod is 2026-12-13 for the 19 pages. `algorithm.js` is unchanged.
- Version stamp is 1.0.168. Rollback is v1.0.167 at f0bc2e5.

## 2026-12-11 — Grades and materials guides name the "gauge" spelling (v1.0.167)

- Search Console (Nov 12 to Dec 9): the grades guide got 53 impressions and the materials guide 32 with 0 clicks, including "grades of gauge blocks" (position 5) and "gage blocks" on mobile (position 2). Neither page said "gauge". Title, description and a line under the H1 now do, as v1.0.165 did for care, wring and calipers.
- Home page and calculator untouched (v1.0.164 is still being measured; recheck Dec 21).
- Version stamp is 1.0.167. Rollback is v1.0.166 at 1584377.

## 2026-12-11 — Shop calculators link each other (v1.0.166)

- The seven shop calculators (tap drill, thread wire, dovetail over pins, taper, bolt circle, speeds and feeds, countersink depth) now each link all six others in their Related nav. Bolt circle and taper had linked only one or two of them; tap drill, thread wire, dovetail and speeds and feeds were missing three; countersink was missing dovetail. Taper also gets the "Gage block calculator" home link the others already had. New links sit before the AskMachinist links; nothing else on the pages changed. Sitemap lastmod is 2026-12-11 for the seven pages. `test/shop-crosslinks.test.js` checks the links, no duplicates and no broken targets. `algorithm.js` is unchanged.
- Version stamp is 1.0.166. Rollback is v1.0.165 at 1867cac.

## 2026-12-09 — Guides name the "gauge" spelling (v1.0.165)

- Search Console (Nov 8 to Dec 7) showed three guides getting impressions for "gauge"-spelled questions with no "gauge" anywhere on the page: "how do i properly care for and store gauge blocks?" (7 impressions, position 35.7), "gauge block wringing" (3, 36.7) and "how to calibrate calipers with gauge blocks" (2, 59.5). The care and storage, how to wring, and check calipers guides now name "gauge blocks" in the title, og:title and meta description, with a small "Also spelled gauge blocks, and called slip gauges in the UK" line under the H1. H1s, body text, JSON-LD and the home page are unchanged. `scripts/build-shop-guides.js` carries the same text; sitemap lastmod is 2026-12-09 for the three pages. `test/guides.test.js` checks it. `algorithm.js` is unchanged.
- Version stamp is 1.0.165. Rollback is v1.0.164 at c83cd2c.

## 2026-12-08 — Search recovery: H1 and title restore the head keywords (v1.0.164)

- Search Console showed clicks at 211 (Nov 6 to Dec 5) against 289 (Oct 7 to Nov 5), and average position at 5.7 against 3.6. On Oct 27 (v1.0.101) the home H1 had become the brand name alone. The H1 now shows "GageBlockCalc" with a visible small "Gage Block Calculator" line under it. The title is "Gage Block Calculator — Free Gauge Block Stack Builder | GageBlockCalc", and the meta description names both "gage" and "gauge". The "gauge block calculator" query fell from position 1.0 to 1.8 and lost 10 clicks.
- No calculator logic changed: `algorithm.js` is untouched.
- Version stamp is 1.0.164. Rollback is v1.0.163 at 6a17e5d.

## 2026-12-07 — Sets we'd buy affiliate box (v1.0.163)

- A short, muted "Gage block sets we'd buy" box now sits under the calculator result on the home page and replaces the FAQ "Tools for this work" line. It links the inch 81-piece Amazon search, the inch 36-piece listing (B0C4GDDX4W), and the metric 112-piece listing (B003U9W3B2) already used on the shop panel and set pages, each tagged `gageblockcalc-20`, with the Amazon Associate disclosure. No new ASINs, prices, or ratings. `algorithm.js` is unchanged.
- Version stamp is 1.0.163. Rollback is v1.0.162 at abe8d8c.

## 2026-12-06 — Dovetail over pins calculator (v1.0.162)

- New `/calculators/dovetail-calculator.html`. Measurement over pins for a male dovetail, X = a + D × (1 + cot(α ÷ 2)), and between pins for a female slot, Y = b − D × (1 + cot(α ÷ 2)), from the Machinery’s Handbook rule for measuring dovetail slides (checked against Engineers Edge's copy of that rule). Optional height H gives the top width (± 2H × cot α), the pin contact height (D ÷ 2) × (1 + cos α) and the largest pin that still seats on the flank, 2H ÷ (1 + cos α). Worked examples: 60° male, 1.500 in base, 0.250 in pins = 2.1830 in (stack 2.000 + 0.133 + 0.050); mating 1.938 in female = 1.2550 in (1.000 + 0.150 + 0.105); 50 mm male with 10 mm pins = 77.321 mm (70 + 5 + 1.32 + 1.001 on the 88-piece set). The result links to the solver with the reading. HowTo, FAQPage and BreadcrumbList JSON-LD. No standard dovetail sizes or gib clearances. `algorithm.js` is unchanged.
- The calculators index, home footer, taper and sine bar pages, sitemap and `llms.txt` link the page; `build-shop-guides.js` and `build-stacks.js` carry it. Math lives in `js/shop-calcs.js` (`dovetailPins`); `test/dovetail.test.js` covers it.
- Version stamp is 1.0.162. Rollback is v1.0.161 at 51cb8b3.

## 2026-12-04 — Tap drill calculator (v1.0.161)

- New `/calculators/tap-drill-calculator.html`. Tap drill size for a percent of thread and percent of thread from a drill, for 60° Unified inch and ISO metric cut taps, with the tap makers' formula: drill = D − 1.299 × P × % ÷ 100 (inch: D − 0.01299 × % ÷ TPI); % = 76.98 × (D − drill) ÷ P. Shows the basic minor diameter D1 = D − 1.082532 × P (83.33%). Worked examples: 1/4-20 at 75% = 0.2013 in, #7 (0.201 in) = 75.4%, 2 in-12 at 70% = 1.9242 in (the tap maker's printed example), M6 × 1 at 75% = 5.026 mm, D − P = 76.98%. HowTo, FAQPage and BreadcrumbList JSON-LD. No drill size tables, thread class limits or form tap holes. `algorithm.js` is unchanged.
- The calculators index, home footer, thread wire and countersink pages, sitemap and `llms.txt` link the page; `build-shop-guides.js` and `build-stacks.js` carry it. Math lives in `js/shop-calcs.js`; `test/tap-drill.test.js` covers it.
- Version stamp is 1.0.161. Rollback is v1.0.160 at ab35e59.

## 2026-12-02 — Ceramic vs steel vs carbide CTR pass (v1.0.160)

- The ceramic vs steel vs carbide guide title and meta now lead with the NIST Monograph 180 expansion chart (steel 11.5, zirconia 9.2, chrome carbide 8.4, tungsten carbide 4.5 × 10⁻⁶/°C at 20 °C). Jump links were added to the chart, the “do not mix materials” section, the bench-choice section, and the FAQ. Two FAQs were added from values already on the page: chrome carbide is listed separately from tungsten carbide, and a 100 mm tungsten carbide stack is 0.0035 mm (3.5 µm) short of a steel part at 5 °C above 20 °C. `algorithm.js` is unchanged.
- Version stamp is 1.0.160. Rollback is v1.0.159 at 4a3c6e4.

## 2026-12-02 — Countersink depth calculator (v1.0.159)

- New `/calculators/countersink-depth-calculator.html`. Countersink depth from the surface diameter C, included angle θ and an optional start diameter t (0 for a sharp point; the drilled hole or tool tip flat otherwise): depth = (C − t) ÷ 2 ÷ tan(θ ÷ 2). Also diameter from depth and drill point length (D ÷ 2 ÷ tan(point angle ÷ 2)). Worked examples: 0.500 in at 82° = 0.2876 in; 10 mm at 90° over a 5.5 mm hole = 2.250 mm; 0.250 in 118° drill point = 0.0751 in. HowTo, FAQPage and BreadcrumbList JSON-LD. No screw head sizes or other catalog numbers. `algorithm.js` is unchanged.
- The calculators index, home footer, speeds and feeds page, sitemap and `llms.txt` link the page; the generator lists in `build-shop-guides.js` and `build-stacks.js` carry it. Math lives in `js/shop-calcs.js`; `test/countersink.test.js` covers it.
- Version stamp is 1.0.159. Rollback is v1.0.158 at 484d79b.

## 2026-12-01 — Christmas lead (v1.0.152)

- The site-wide "Black Friday tool guide" links on the stack landing pages, and the home footer "Black Friday machinist tool guide" link, now point to the Christmas gift guide (`/machinist-holiday-gift-guide.html`). The seasonal strip was already date-gated to Christmas for December. `/black-friday-machinist-tool-deals.html` stays live as an archive (still in the sitemap and linked from the gift guide). `build-stacks.js` emits the new link. `test/deals.test.js` now checks the home gift-guide link. `algorithm.js` is unchanged.
- Version stamp is 1.0.152. Rollback is v1.0.151 at de2744a.

## 2026-11-30 — Remaining sine bar angle stack recipes (v1.0.149)

- Six new static stack recipe pages that fill the remaining rows on the sine bar angle table: `/calculators/stacks/0.8716-in-81.html` (10 in bar at 5°, 10 × sin(5°) = 0.87155743 in → 0.650 + 0.121 + 0.1006), `/calculators/stacks/3.4202-in-81.html` (10 in bar at 20°, 3.42020143 in → 3.000 + 0.200 + 0.120 + 0.1002), `/calculators/stacks/5.0000-in-81.html` (10 in bar at 30°, exact 5.000 in → 4.000 + 1.000), `/calculators/stacks/7.0711-in-81.html` (10 in bar at 45°, 7.07106781 in → 4.000 + 2.000 + 0.850 + 0.121 + 0.1001), `/calculators/stacks/50.00-mm-88.html` (100 mm bar at 30°, exact 50 mm → the 50 mm block), and `/calculators/stacks/70.711-mm-88.html` (100 mm bar at 45°, 70.71067812 mm → 60 + 8.5 + 1.21 + 1.001). Each stack comes from the existing solver and matches the sine bar angle table.
- The sine bar page, the sine bar angle table, the 81-piece and 88-piece landing pages, the stacks index, llms.txt, and the sitemap link the new pages. The recipe cap in `build-stacks.js` and `test/stacks.test.js` moved from 56 to 64. Recipe count is now 62. `algorithm.js` is unchanged.
- Version stamp is 1.0.149. Rollback is v1.0.148 at d9ac2f1.

## 2026-11-30 — Stack tolerance by grade (v1.0.148)

- New `/calculators/gage-block-stack-tolerance.html`. It looks up the published ASME B89.1.9 length limits already listed on the grades guide (through 1 in) and on AskMachinist's grades page (over 1 in through 2 in, and over 3 in through 4 in), then adds those figures for a stack when every block falls in a listed row. The default example is the 1.2941 in sine-bar stack (1.000 + 0.144 + 0.1001 + 0.050): AS-2 sums to ±84 millionths of an inch, grade 00 to ±13. The result is labeled a chart-limit envelope. The certificate governs. Over 2 in through 3 in, including 3.000 in, is unlisted and is not computed. Grade K and ISO 3650 metric grades are not in the table. No invented numbers. `algorithm.js` is unchanged.
- The calculators index, the grades guide, the home related-guides list, sitemap, and `llms.txt` link the page. Lookup lives in `js/shop-calcs.js`.
- Version stamp is 1.0.148. Rollback is v1.0.147 at 348d6b3.

## 2026-11-30 — More sine bar angle stack recipes (v1.0.147)

- Five new static stack recipe pages that fill remaining rows on the sine bar angle table: `/calculators/stacks/0.4358-in-81.html` (5 in bar at 5°, 5 × sin(5°) = 0.43577871 in → 0.200 + 0.135 + 0.1008), `/calculators/stacks/1.7365-in-81.html` (10 in bar at 10°, 1.73648178 in → 1.000 + 0.500 + 0.136 + 0.1005), `/calculators/stacks/2.5882-in-81.html` (10 in bar at 15°, 2.58819045 in → 2.000 + 0.350 + 0.138 + 0.1002), `/calculators/stacks/8.716-mm-88.html` (100 mm bar at 5°, 8.71557427 mm → 6.5 + 1.21 + 1.006), and `/calculators/stacks/34.202-mm-88.html` (100 mm bar at 20°, 34.20201433 mm → 30 + 2 + 1.2 + 1.002). Each stack comes from the existing solver and matches the sine bar angle table.
- The sine bar page, the sine bar angle table, the 81-piece and 88-piece landing pages, the stacks index, llms.txt, and the sitemap link the new pages. Recipe count is now 56, the current cap. `algorithm.js` is unchanged.
- Version stamp is 1.0.147. Rollback is v1.0.146 at 3309553.

## 2026-11-30 — Sine bar angle stack recipes (v1.0.146)

- Three new static stack recipe pages for common sine bar angles: `/calculators/stacks/1.2941-in-81.html` (5 in bar at 15°, 5 × sin(15°) = 1.29409523 in → 1.000 + 0.144 + 0.1001 + 0.050), `/calculators/stacks/1.7101-in-81.html` (5 in bar at 20°, 1.71010072 in → 1.000 + 0.500 + 0.110 + 0.1001), and `/calculators/stacks/25.882-mm-88.html` (100 mm bar at 15°, 25.88190451 mm → 20 + 3.5 + 1.38 + 1.002). Each stack comes from the existing solver and matches the sine bar angle table.
- The sine bar page, the sine bar angle table, the 81-piece and 88-piece landing pages, the stacks index, llms.txt, and the sitemap link the new pages. The recipe cap in `build-stacks.js` and `test/stacks.test.js` moved from 48 to 56. Stack sitemap entries can now carry their own `lastmod`. `algorithm.js` is unchanged.
- Version stamp is 1.0.146. Rollback is v1.0.145 at e3e0634.

## 2026-11-29 — Weekly tool-deals newsletter signup (v1.0.145)

- Home and the FAQ page now have a muted "Weekly machinist tool deals" email signup. It is a plain HTML form that POSTs to the Buttondown embed-subscribe endpoint (field name `email`), plus the line "Free, weekly, unsubscribe anytime." and a Past issues link to the archive. No third-party script and no tracker.
- The home page Content-Security-Policy `form-action` now includes `https://buttondown.com` so the form can submit. No other CSP directive changed. The FAQ page has no CSP meta and did not get one. `algorithm.js` is unchanged. The locked "More from Nick: OppsGo free browser games" line is unchanged.
- Version stamp is 1.0.145, the next patch after 1.0.144. `scripts/write-version.sh 1.0.145` wrote the stamp. Rollback is v1.0.144 at 94b0efd.

## 2026-11-27 — Footer Christmas games link (v1.0.144)

- The seasonal footer games link now shows Free Christmas Games, pointing at https://oppsgo.com/christmas-games, from November 27 through December 31. Thanksgiving games stay through November 26. The date rule lives in `seasonal.js`, with the same window in `boot.js` and `faq-boot.js` for leftover Halloween catalog links. Static HTML ships the Christmas link as the current-season fallback. The top seasonal strip is unchanged: deals November 27–30, Christmas greeting from December 1.
- The locked "More from Nick: OppsGo free browser games" line is unchanged. `algorithm.js` is unchanged.
- Version stamp is 1.0.144, the next patch after 1.0.143. `scripts/write-version.sh 1.0.144` wrote the stamp. Rollback is v1.0.143 at b797781.

## 2026-11-24 — Prefer unique block sizes when the count ties (v1.0.143)

- The stack solver still uses the fewest blocks first. When two stacks have that same minimum count, it now prefers the one that does not reuse a block size. A repeated size is used only when it makes a strictly shorter stack than every no-repeat combination.
- Wear mode is unchanged: the required pair of wear blocks is not treated as a shortcut, and default one-of-each-size results (including recipe pages and pinned examples) stay the same. The tiebreak matters when a set has two or more of a size, for example after Select All or when wear is on and a second 0.5 mm (or similar) copy is available.
- Version stamp is 1.0.143, the next patch after 1.0.142. `scripts/write-version.sh 1.0.143` wrote the stamp. Rollback is v1.0.142 at dffafb0.

## 2026-11-20 — Knoop case depth calculator (v1.0.141)

- New `/knoop-case-depth-calculator.html`. Stage zero, mark reading, filar drum, stop (default 229), editable scale (default 190 units = 95 µm), and load in grams (default 500). Live distance from the edge, effective case depth (distance + 0.001 in), long diagonal, and approximate HK. A mark log can be kept in this browser only. HK uses 14229 × grams / µm², which is 14.229 × kgf / mm². 500 g at 95 µm is about 788.3. The page says the result is approximate and that the shop conversion table or the part spec governs. No new tracker. `algorithm.js` is unchanged.
- Home has a tool card and a related-guides link. The calculators index links the page. Sitemap and `llms.txt` include the URL.
- Version stamp is 1.0.141, the next patch after 1.0.140. `scripts/write-version.sh 1.0.141` wrote the stamp. Rollback of this page is v1.0.140 at 89f2463.

## 2026-11-20 — 2026 machinist holiday gift guide (v1.0.140)

- New `/machinist-holiday-gift-guide.html` with starter, shop, and pro tiers for gage blocks, calipers, micrometers, dial and test indicators, and tool storage, plus stocking stuffers. Amazon links use tag `gageblockcalc-20`. Product pages are used only where the listing title was checked. The rest are tagged searches for the model. No prices. ItemList, BreadcrumbList, and FAQPage JSON-LD. The page links the calculator, stack pages, the Black Friday guide, and the AskMachinist gift guide.
- The home page has a holiday card beside the shop block, and the Black Friday guide links back. Sitemap and `llms.txt` include the URL. `algorithm.js` is unchanged.
- Version stamp is 1.0.140, the next patch after 1.0.139. `scripts/write-version.sh 1.0.140` wrote the stamp. Rollback of this page is v1.0.139 at 73af105.

## 2026-11-19 — About, contact, and shop how-tos (v1.0.139)

- New `/about.html` and `/contact.html`. About covers what the calculator is, who it is for, free with no login, the browser cache, the Amazon Associate disclosure, and Ask a Machinist. Contact uses support@gageblockcalc.com plus the calculator Feedback and Chat links. No form and no new address.
- Ten shop pages: wringing, grades 00 / 0 / AS-1 / AS-2 / B, caliper check, height-gage check, sine bar angle table, sine plate setup, temperature correction (`ΔL = L·α·ΔT`), inch↔mm conversion, care and storage, and ceramic vs steel vs carbide. Each has a worked example, FAQ, HowTo, FAQPage, and BreadcrumbList. Stack lists come from the existing solver. `algorithm.js` is unchanged.
- Every page footer except the framed widget and the embed instructions page links About, Contact, Privacy, and Terms. Existing footer links stay. Widget, embed.js, the arcade Content-Security-Policy, and `widget.html` frame rules are unchanged.
- Calculators index, home related guides, FAQ, set guides, sitemap, and `llms.txt` link the new pages.
- Version stamp is 1.0.139, the next patch after 1.0.138. `scripts/write-version.sh 1.0.139` wrote the stamp. Rollback of this pass is v1.0.138 at 7e56978.

## 2026-11-18 — Break Room arcade (v1.0.138)

- New `/arcade` page embeds Nick's OppsGo play-together games (`embed.js`, party preset, no keys). Invite links stay on gageblockcalc.com and keep `oppsgo_game` and `oppsgo_room`. The page uses the site header, footer, and seasonal strip, and links back to the calculator.
- Every page footer links to Break Room beside the OppsGo games line. The framed calculator widget is unchanged. `algorithm.js` is unchanged. No new tracker.
- The home page Content-Security-Policy meta tag allows `https://oppsgo.com` on `script-src`, `frame-src`, and `connect-src`. `/arcade` has its own policy with the same allowance so the embed can load.
- Sitemap and `llms.txt` include `https://gageblockcalc.com/arcade`.
- Version stamp is 1.0.138, the next patch after 1.0.137. `scripts/write-version.sh 1.0.138` wrote the stamp. Rollback of this page is v1.0.137 at c87a0ed.

## 2026-11-18 — Remove the All apps footer link (v1.0.137)

- The home footer no longer links to All apps at https://nick-apk-test.pages.dev/. That site is retiring. The empty Get the app slot and its script are gone with it, so the footer does not keep a blank row. `algorithm.js` is unchanged.
- Version stamp is 1.0.137, the next patch after 1.0.136. Rollback of this removal is v1.0.136 at 9d9be74.

## 2026-11-18 — Date-gated seasonal strip (v1.0.136)

- A slim line sits just below the header on the home page, calculator and set pages, recipe pages, and the Black Friday guide. It follows the visitor's local date: Thanksgiving Nov 18–26, Black Friday through Cyber Monday Nov 27–30, Christmas Dec 1–31. Any other day leaves no element and no gap. The line is inserted by a tiny inline script during parse, with a fixed min-height, so it does not shift the page. `seasonal.js` is the deferred fallback. No animation, remote image, tracker, or new external script.
- Thanksgiving links to the calculator. The deals line links to the machinist tool guide and does not state a price or a percent off. Christmas links to the existing machinist gift guide. The Free Christmas Games footer link stays.
- The old rotating pun line, including the Halloween puns, is gone. `algorithm.js` is unchanged.
- Machinist Hub footer links that only had `data-hub-path` now also have a real `href` on askmachinist.com, so they work with no JavaScript. The `data-hub-path` attribute stays.
- The first seasonal games footer link ships as Free Thanksgiving Games (https://oppsgo.com/thanksgiving-games) through November 30. On and after December 1, `seasonal.js` switches that link’s label and href to Free Christmas Games. The OppsGo link stays.
- New `/terms.html`: the calculator is free and provided as-is, with no warranty, plus the Amazon Associate disclosure, a link to the privacy page, and support@gageblockcalc.com. Every page footer includes Privacy, Terms, and © 2026 GageBlockCalc. The terms URL is in the sitemap.
- Version stamp is 1.0.136, the next patch after 1.0.135. Rollback of this strip is v1.0.135 at ff777c2.

## 2026-11-17 — Black Friday machinist tool guide (v1.0.135)

- New page `/black-friday-machinist-tool-deals.html` with buying notes for gage block sets (81, 36, 28, metric 88 and 112), sine bars, micrometers, calipers, indicators, height gages, surface plates, parallels, 1-2-3 blocks, edge finders, accessories, and care. Amazon links are searches with tag `gageblockcalc-20`. No prices and no percent-off claims. FAQPage and ItemList JSON-LD. Sitemap and `llms.txt` include the URL.
- Home related guides, the calculators index, and the “Shop this gage block set” block link to the page. `algorithm.js` is unchanged.
- Version stamp is 1.0.135, the next patch after 1.0.134. Rollback of this page is v1.0.134 at 052eca6.

## 2026-11-11 — Recipe links, one shop link, and phone speed (v1.0.134)

- Each of the 48 `/calculators/stacks/` recipes links to 3–4 nearby recipes on the same set, to its set guide, and to the calculator with `?target=&set=&wear=`. The stacks index is grouped by set with jump links. Meta descriptions end on a word instead of a hard 158-character cut, and the index JSON-LD names include the set so they are unique. `algorithm.js` is unchanged.
- Inch, 36-piece, 28-piece, metric 112, metric 88, the combined metric page, wear, and sine bar each link to their matching recipes and to the AskMachinist set page that already exists.
- Recipe and set pages have one affiliate link, labeled “Shop this gage block set”, under the stack or worked example, with `rel="sponsored nofollow noopener"` and tag `gageblockcalc-20`. The Amazon disclosure stays next to that link.
- Home scripts defer so they are not render-blocking. The shop panel’s first paint matches the default 81-piece labels, which removes the layout shift. Images that render keep width and height. No new tracker.
- Footers that share the site footer, and the More from Nick / Also by Nick rows, include `More from Nick: <a href="https://oppsgo.com">OppsGo</a> free browser games`.
- Version stamp is 1.0.134 via `scripts/write-version.sh 1.0.134`. The commit count would have jumped past 1.0.134, so the script takes the stamp as an argument. Rollback is v1.0.133 at 5bab2ee.

## 2026-11-10 — Alias for the 81-piece URL and twelve more stacks (v1.0.133)

- `/calculators/inch-81-gage-block-stack.html` was a 404. It is now a noindex alias: canonical and meta refresh point at `/calculators/inch-gage-block-stack.html`, and a script keeps the query string on that same path. A visible link remains if the redirect does not run. The alias is not in `sitemap.xml` or `llms.txt`.
- Twelve more common-size recipes, generated by `scripts/build-stacks.js` from the existing solver: 0.420, 1.125, 2.000, and 3.5355 in on the 81-piece set; 0.250 and 0.375 in on the 36-piece set; 0.100 and 0.125 in on the 28-piece set; 12.7 and 30 mm on the 112-piece set; 15 and 12.7 mm on the 88-piece set. Each stack sums to the target in the set’s integer units, uses blocks from that set, and does not repeat a block. AskMachinist’s published sizes are still linked, not copied. `algorithm.js` is unchanged.
- Recipe pages keep the same header, JSON-LD, and Amazon tag `gageblockcalc-20` below the stack table. The footer now includes the Christmas gift guide, Free Christmas Games, and `version.js`, and the calculator, footer, and FAQ controls are 44px targets. No new tracker.
- Version stamp is 1.0.133, the next number after 1.0.132. `write-version.sh` would jump from the commit count, so the footer, cache name, and `?v=` strings are set to 1.0.133 the same way 1.0.132 was. Rollback of this release is v1.0.132 at 5373e17.

## 2026-11-10 — Wear tap target and footer contrast (v1.0.132)

- The wear-block control is one label around the checkbox. Padding makes that label and the checkbox a 44px tap target on a phone. `algorithm.js` is unchanged.
- Footer version, visit count, and disclosure are at least 12px. Muted gray is `#595959` (about 7:1 on white, about 6.7:1 on the shop panel). Footer links are `#0a58ca` (about 6.4:1). Guide and recipe footers no longer fade links with `opacity: 0.8`, which had dropped them to about 4.2:1; the footer text is `#334155`.
- Sine bar length and angle chips are at least 44px tall. Solver math is unchanged.
- Version stamp is 1.0.132, the next number after 1.0.131. `write-version.sh` would jump from the commit count, so the footer, cache name, and `?v=` strings are set to 1.0.132 the same way 1.0.131 was. Rollback of this pass is v1.0.131 at a5cbfd8.

## 2026-11-10 — Phone footer targets and sine bar first screen (v1.0.131)

- On phones, footer headings sit on their own line with space before the links, and footer links (including Free Christmas Games) have a 44px tap height. The 900px three-column footer is unchanged. `algorithm.js` is unchanged.
- The sine bar page tightens spacing on screens up to 700px wide and shows the default result and stack button in the first viewport at 390×844 and 375×667. The formula, worked example, FAQ, and JSON-LD stay on the page.
- Version stamp is 1.0.131, the next number after 1.0.130. `write-version.sh` would jump from the commit count, so the footer, cache name, and `?v=` strings are set to 1.0.131 the same way 1.0.130 was. Rollback of this layout pass is v1.0.130 at 17c42e3.

## 2026-11-10 — Common-size stack recipes and llms.txt (v1.0.130)

- New crawlable library at `/calculators/stacks/`: 36 precomputed fewest-block recipes generated by `scripts/build-stacks.js` from `scripts/stack-recipes.js`. The script runs the existing solver and refuses to write a page whose blocks do not sum to the target. `algorithm.js` is unchanged.
- Sizes AskMachinist already publishes (inch 81-piece 0.4375, 0.5625, 1.2345, 1.3750, 1.8125, 2.1875, 3.4567, 5.6789 and metric 88-piece 12.345, 25.4, 47.625, 63.5, 99.995, 150.123 mm) are linked from the index, not copied. Each local page has its own shop-use paragraph, the stack table, and why those blocks.
- The Amazon module (tag `gageblockcalc-20`) and the Associates disclosure sit below the stack table. `/llms.txt` lists the calculator, the sine bar page, the stacks index, and every recipe. Sitemap, calculators index, set-guide “Common sizes” links, and the calculator footer point at the library.
- Version stamp is 1.0.130, the next number after 1.0.129. `write-version.sh` would jump from the commit count, so the footer, cache name, and `?v=` strings are set to 1.0.130 the same way 1.0.129 was. Rollback of this library is v1.0.129 at 2273a96. The earlier site rollback remains v1.0.128 at 24d6be2.

## 2026-11-10 — Embeddable widget and sine bar stack page (v1.0.129)

- `/widget.html` can be framed on another site. The `X-Frame-Options: SAMEORIGIN` header was not in the repo. Cloudflare zone `gageblockcalc.com` ruleset `gbc security headers` (`http_response_headers_transform`, id `a0d187757177478ca51da3bc2d5a346c`) set it on every response. That rule now skips `/widget.html`. A second rule drops `X-Frame-Options` there and sets `Content-Security-Policy: frame-ancestors *`. Every other URL, including `/` and `/embed.html`, still sends `SAMEORIGIN`. `embed.js` iframes `/widget.html` only. No new tracker.
- New SEO page `/calculators/sine-bar-gage-block-stack.html`. Length presets are 5 in, 10 in, 100 mm, and 200 mm, and the angle accepts decimal degrees or degrees/minutes/seconds. H = L × sin(angle). Inch heights round to 0.0001 in and open `set=inch-81`. Metric heights round to 0.001 mm and open `set=metric-88`. The page says the 1.0005 mm block is one half-thousandth block, not a 0.0005 mm step for every height.
- Worked example, verified with the solver and wear off: a 5 in bar at 10° is 0.86824089 in, rounded to 0.8682 in, stack 0.650 + 0.118 + 0.1002. A 100 mm bar at 10° rounds to 17.365 mm, stack 10 + 5 + 1.36 + 1.005. HowTo, FAQPage, and BreadcrumbList JSON-LD, sitemap, calculators index ItemList, and links from the inch and metric calculator pages. No affiliate links on the new page. Solver math is unchanged.
- Version stamp is 1.0.129, the next number after 1.0.128. `write-version.sh` would jump from the commit count, so the footer, cache name, and `?v=` strings are set to 1.0.129 the same way 1.0.128 was. Rollback build remains v1.0.128 at 24d6be2.

## 2026-11-09 — Metric 112-piece calculator page (v1.0.128)

- New SEO page `/calculators/metric-112-gage-block-stack.html` with formula, worked example (41.125 mm = 25 + 14 + 1.12 + 1.005, verified against `set=metric-112` with wear off), 3-question FAQ, HowTo/FAQPage/Breadcrumb JSON-LD, and CTAs. Also-by-Nick links the AskMachinist hub plus choose, build, wring, and metric guides. No affiliate links on the new page.
- The same solver builds 25.4 mm as 24 + 1.4, and 14 mm as the single 14 mm block (the 88-piece set builds 14 mm as 10 + 4). Lengths above 716.2955 mm, the sum of the 88-piece inventory, are the sizes only the 112-piece set can make.
- The combined metric page stays and now shows that verified 112-piece stack. Calculators index, ItemList, related nav, and sitemap list the dedicated 112-piece URL beside the 88-piece page. Solver math is unchanged. Free, no login, no new trackers.
- Version stamp is 1.0.128, the next number after 1.0.127. `write-version.sh` would have jumped to 1.0.134 from the commit count, so the footer, cache name, and `?v=` strings are set to 1.0.128 the same way 1.0.127 was. The stamp date is America/New_York. Rollback build remains v1.0.127 at bf65481.

## 2026-11-09 — Wear deep link and metric 88-piece page (v1.0.127)

- `/?target=…&set=…&wear=1` and `wear=true` check Include wear / protection blocks and solve with wear blocks included. `wear=0` and `wear=false` turn them off. A link that omits `wear` still leaves the saved toggle alone.
- Share (and its copy fallback) keeps the wear state on the link as `wear=1` or `wear=0`. The wear-block guide, home FAQ, and FAQ page open 2.3456 in with wear already on. A second wear-guide button opens 41.125 mm on the 88-piece set with wear on.
- New SEO page `/calculators/metric-88-gage-block-stack.html` with formula, worked example (41.125 mm = 30 + 9 + 1.12 + 1.005, verified against `set=metric-88`), 3-question FAQ, HowTo/FAQPage/Breadcrumb JSON-LD, and CTAs. Also-by-Nick links the AskMachinist hub plus choose, build, wring, and metric guides. No affiliate links on the new page.
- Calculators index, ItemList, related nav, and sitemap include the new URL. The combined metric page stays. Solver math is unchanged. Free, no login, no new trackers.
- Version stamp is 1.0.127, the next number after 1.0.126. `write-version.sh` would have jumped to 1.0.131 from the commit count, so the footer, cache name, and `?v=` strings are set by hand the same way 1.0.104 was.

## 2026-11-08 — Free Christmas Games footer link (v1.0.126)

- More from Nick games row links Free Christmas Games at https://oppsgo.com/christmas-games. Free Online Games, Dance Coach, the tools row, Machinist Hub, and St. Pete Web Co stay.
- If the shared hub embed still paints Free Halloween Games (`free-halloween-games.pages.dev` or `oppsgo.com/halloween-games`), the home and FAQ boot scripts replace only that anchor. Solver and block math are unchanged.

## 2026-11-08 — Evergreen More from Nick games link (v1.0.125)

- The More from Nick games row no longer links Free Halloween Games. It links Free Online Games at https://oppsgo.com/. The other footer links are unchanged. Calculator entry, the 320px FAQ header, and the measure hooks from v1.0.123 stay.

## 2026-11-07 — Calculator entry and privacy-safe measure hooks (v1.0.123)

- The target field shows the set unit (`in` or `mm`). A link with `wear=1` or `wear=0` sets the wear toggle; a link without `wear` leaves the saved choice alone. The wear-block guide now opens 2.3456 in with wear blocks on.
- Home, calculator index, and the inch guide link AskMachinist's published 1/4-20 UNC measurement over wires (0.26083 in) to the 0.0001 in stack at 0.2608 in. The UNC/UNF guide itself is on AskMachinist and is not in this repo.
- The FAQ header wraps, so "Open calculator" stays on a 320px screen.
- A verified stack can emit `calculator_success` with `unit`, `set_type`, and `block_count`. A tagged Amazon outbound click can emit `affiliate_click` with `domain`, `placement`, `merchant`, and `destination_category`. The target dimension and other shop input are not included. A click is an outbound click, not a commission or a purchase.
- Those events are not transmitted. Cloudflare Web Analytics is already on the live site and does not accept custom events. The visit counter has no event route. Affiliate tag `gageblockcalc-20` is unchanged. The calculator stays free. Solver and block math are unchanged.

## 2026-11-06 — Inch 28-piece calculator page (v1.0.121)

- New SEO page `/calculators/inch-28-gage-block-stack.html` with formula, worked example (0.12345 in, verified against `set=inch-28` solver), FAQ, HowTo/FAQPage/Breadcrumb JSON-LD, and deep-link CTAs (`set=inch-28`).
- Also-by-Nick / AskMachinist cross-promo on the new page (hub + choose/build/wring guides). Calculators index lists the 28-piece page; ItemList schema, related-calculator nav on inch/metric/wear/36 pages, and sitemap include the new URL.
- Solver and block math unchanged.

## 2026-11-05 — Inch 36-piece calculator page (v1.0.119)

- New SEO page `/calculators/inch-36-gage-block-stack.html` with formula, worked example (0.7505 in), FAQ, HowTo/FAQPage/Breadcrumb JSON-LD, and deep-link CTAs (`set=inch-36`).
- Calculators index lists the 36-piece page, ItemList schema updated, and a Guides on AskMachinist cross-promo row points at choose/build/wring/metric guides.
- Related-calculator nav on inch/metric/wear pages and sitemap include the new URL. Solver and block math unchanged.

## 2026-10-27 — Related gage block guides (v1.0.104)

- Footer related guides now link the live AskMachinist pages for carbide vs steel, calibration interval, accessories, checking a micrometer, calipers, and a height gage, flatness and parallelism, and squareness. The existing build, wring, choose-a-set, and Christmas gift guide links stay. Twelve guides total.
- FAQ and FAQPage JSON-LD add how often to calibrate gage blocks, and how to check a micrometer with gage blocks. Each answer points at the matching guide. Calculator answers are unchanged.
- The More from Nick studio link still reads St. Pete Web Co and still points at https://stpetewebco.com/. Solver and block math are unchanged.
- `write-version.sh` still counts one behind the shipped version (it would stamp 1.0.103 again). This ship is stamped 1.0.104 by hand, with the same cache-bust query strings and service-worker cache name.

## 2026-10-27 — St. Pete Web Co footer label (v1.0.103)

- More from Nick studio link now reads St. Pete Web Co and still points at https://stpetewebco.com/. Other footer links are unchanged. Solver and block math are unchanged.

## 2026-10-28 — On-page SEO and hub guide links (v1.0.102)

- Richer meta, Open Graph, and Twitter descriptions name the free inch (imperial) and metric gage block stack calculator, including an 81-piece set, fewest blocks, and no login. Title stays the GageBlockCalc wordmark.
- FAQ on the page and FAQPage JSON-LD now cover choosing a set, wear blocks, fewest blocks, inch vs metric, free with no login, and a gage block stone. Answers match the calculator: one set at a time, wear toggle, primary fewest-block stack.
- Footer related guides link to the live AskMachinist pages for building a stack, wringing, choosing a set, and the machinist Christmas gift guide. The Machinist Hub link stays. Jeep Guides and SnapMatch sit in the More from Nick tools row.
- Sitemap lastmod is 2026-10-28. The sitemap still lists the calculator home. `privacy.html` stays a redirect to the hub policy and is not a separate public page. Solver and block math are unchanged.

## 2026-10-27 — Brand wordmark, icons, and search tags

- Public wordmark is **GageBlockCalc** in the H1, with the stack mark beside it. The subtitle is the free inch and metric gage block stack calculator (fewest blocks, no login).
- Document title, Open Graph, and Twitter titles match. Added `twitter:image` and image alt text. Meta description names fewest-block stacks, inch/metric set sizes, and no login.
- New SVG favicon (gage-block stack) and regenerated PNG icons: 32, apple-touch 180, 192, 512, and maskable 192/512. Social image is 1200×630 with the wordmark, tagline, and gageblockcalc.com. Install screenshots show the same wordmark.
- Solver and block math are unchanged. Hub links, the Christmas gift guide, and the Buy Me a Coffee link stay.

## 2026-10-23 — Explain this stack (branch `smart-explain`, NOT deployed)

- New collapsed **Explain this stack** panel under the results (closed by default, hidden when printing). Plain templated text computed only from the stack the solver already returned: why those blocks (finest first, with what is left to build and its decimal place), why that many blocks, wring order (thickest first) and the steel temperature note (11.5e-6 per deg C). No network, no model, no solver change; results are byte-identical to v1.0.95 (checked on 5 sets).
- New `explain.js` (pure functions, ~3 KB) and `test/explain.test.js`.
- Wording: "Ask the AI Machinist" is now "Ask a machinist" (results line and footer).

## 2026-10-05 — Machinist Hub links + visitor counter (branch `hub-integration`)

- Nothing above the fold changed (desktop 1280 and mobile 390 screenshots are pixel-identical to the live site). No popups, no banners, no login, no Firebase.
- After a stack is computed: a small **Save to Hub** link next to each stack (hub `save_stack` hand-off) and a one-line "Questions about this stack? **Ask the AI Machinist** · **Machinist Hub**" under the results. The AI link opens the hub with the question typed in, not sent.
- Footer: Ask the AI Machinist · Machinist Hub · Guides, an optional **Buy Me a Coffee** button (hidden while `bmcUrl` is empty), and a visitor counter ("N visits · N online now").
- Visitor counter: one tiny `text/plain` POST to the gageblockcalc-chat worker after the page has loaded and gone idle (no CORS preflight). Its line height is reserved, so nothing shifts. Failures are silent.
- New `hub-config.js` holds the hub URL as one constant (`hubUrl`; uses the Pages URL until app.gageblockcalc.com DNS is live), the counter endpoint, and `bmcUrl`. New `hub.js` (~4 KB) holds the hand-off helpers and footer extras.
- Optional deep link: `/?target=1.2345` prefills the target. `&unit=mm|in` switches to a set in that unit only if the current set uses the other unit (used by the hub's AI answers), and `&set=inch-36` picks an exact set. Without params the page is unchanged.
- Service worker cache bumped to `gageblockcalc-v15`. Live counter shows 🟢 when someone is online; Buy Me a Coffee stays yellow/hidden until `bmcUrl` is set. `hub-config.js` and `hub.js` are precached.

## 2026-10-03 — Measurement Supply dealer link

- Dealer button now points at Measurement Supply's gage-block catalog (not an affiliate tracking URL).
- Service worker cache bumped to `gageblockcalc-v12`.

## 2026-10-03 — Responsive stacks, least-used tiebreak

- Stopped the main-thread freeze: the success path no longer runs an unbounded combination search one block deeper than the classic stack (that walk was tens to hundreds of millions of nodes). Fallback search, used only when the classic method fails, is an exact-length search with a hard node cap.
- Chosen stack is ordered largest block to smallest.
- When several stacks use the same number of blocks, the one with the lowest total per-block usage wins. Fewer blocks still wins even if those blocks have been used more. Usage counts live in localStorage and go up when a stack is shown.
- Service worker cache bumped to `gageblockcalc-v11`.
- Re-checked Amazon product pages: inch-36 `B0C4GDDX4W`, metric-112 `B003U9W3B2`, and 0.050" wear `B08486RF98` stay direct links. Inch-81 ASIN `B002SG7QRY` stays removed (search fallback).

## 2026-09-29 — Remove broken Amazon deep link

- Removed the unavailable inch-81 ASIN mapping so the calculator uses its tagged Amazon search fallback.
- Bumped the service-worker cache to `gageblockcalc-v10`.

# Changelog — Gage Block Calculator

## 2026-09-28 — Verified Amazon product deep links

- Added verified deep links for the HFS 36-piece inch set (`B0C4GDDX4W`), Mitutoyo 112-piece metric set (`B003U9W3B2`), and Mitutoyo 0.050" steel wear block (`B08486RF98`).
- Added wear-link builder with search fallback; 28-piece inch and 88-piece metric configurations remain search-only because no exact verified listing was found.
- Bumped service-worker cache to `gageblockcalc-v9`.

Compared to the live site at https://gageblockcalc.com (single-file imperial 81-piece app).


## 2026-09-28 — Affiliate conversion + buyer FAQ

- Stronger Amazon search queries (Mitutoyo + piece count); ASIN deep link for inch-81 (`B002SG7QRY`) with search fallback.
- Clearer shop CTAs (“on Amazon →”); button-style affiliate links; post-result “Need this set?” nudge.
- FAQ section + FAQPage JSON-LD (what set to buy, wear blocks, stone, free calculator).
- Dealer link hides if `dealerUrl` empty; disclosure echoed in panel note.
- SW cache `gageblockcalc-v8`.

## 2026-09-28 — Affiliate monetization UI
- Compact **Need blocks?** panel after results (Amazon search for selected set, wear blocks, wringing stone; optional Precision Engineering Supply dealer link).
- `affiliate-config.js`: empty `amazonTag` until Associates ID is set; links work without tag.
- Footer Amazon Associates disclosure; calculator remains ungated.
- See `MONETIZATION.md` for signup / partner / Pro pricing notes.
- Service worker cache bumped to `gageblockcalc-v4`.

## 2026-09-28 — Product polish
- **Copy stack** on each combination (clipboard line with ✓).
- **Share** via `navigator.share` when available, else copy; includes target + stack.
- **Print ticket** shop view: target, set name, date/time, block list + stack; `@media print` hides install bars/chrome.
- Primary (fewest-block) result highlighted with Primary badge and Copy / Share / Print.
- **Inch 28-piece** thin set (Starrett RC 28 / Mitutoyo): `.02005`, `.0201–.0209`, `.021–.029`, `.010–.090` (0.00001" units).
- **Metric 88-piece** (Mitutoyo 516-style): `1.0005`, `1.001–1.009`, `1.01–1.49`, `0.5–9.5`, `10–100×10`.

## Algorithm
- Replaced brute-force subset-sum (100k iteration cap) with the classic **digit-by-digit / minimum-block** method used for gage block stacks.
- Scores candidates by trailing-zero remainder and the Starrett “leave 0 or 5” heuristic; shallow backtrack if the greedy pick fails (e.g. missing blocks).
- Exact verification in integer working units (0.0001" / 0.0001 mm) with **✓ Verified**.
- If classic fails (missing pieces), falls back to a short exact search among remaining blocks.

## Block sets
- **Inch 81-piece** (previous set, cleaned/deduped) — note that some catalogs call related kits **83** when they add 2 wear blocks.
- **Inch 36-piece** (common shop set).
- **Metric 112-piece** (Mitutoyo Series 516–style 1 mm base: 1.0005, 1.001–1.009, 1.01–1.49, 0.5–24.5, 25/50/75/100).

## Wear / protection blocks
- Optional toggle: prefer **2×0.050"** (inch) or **2×1 mm** (metric) as outer wear blocks when enabled.

## UX
- Set dropdown, wear toggle, large tap targets, mobile-friendly layout.
- Combinations sorted by fewest blocks first; loading / error / empty hints.
- Per-size select + availability counts retained; **localStorage** remembers set choice, wear toggle, and availability per set.

## PWA
- Working `manifest.json` and `sw.js` at site root (`start_url: "/"`, `display: standalone`).
- Removed broken `/Gageblockcalc/` paths that previously 404’d on GitHub Pages.

## Project layout
- `index.html` — UI/CSS
- `algorithm.js` — stack algorithm (browser global; works with `file://`)
- `algorithm.mjs` — same algorithm as ES module for Node tests
- `app.js` — UI logic
- `manifest.json`, `sw.js` — PWA stubs
- `test-algorithm.mjs` — Node tests for known stacks

## Credits
- Footer unchanged: **Made by Nicholas Duncan 2025**

## 2026-09-28 — Amazon Associates tag

- Set `amazonTag` to `gageblockcalc-20` in `affiliate-config.js`.
- Bump service worker cache to `gageblockcalc-v5`.

## 2026-09-28 — SEO + Search Console prep

- Stronger title/meta, canonical, Open Graph, JSON-LD WebApplication.
- Tagline + “How to build a gage block stack” section for search intent.
- Added `robots.txt`; refreshed `sitemap.xml`.
- SW cache `gageblockcalc-v6`.

## 2026-09-28 — Inch size labels

- Inch blocks now display with thousandths (e.g. `.110` not `.11`, `.050`, `1.000`).
- SW cache `gageblockcalc-v7`.

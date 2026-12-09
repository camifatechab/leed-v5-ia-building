# Changelog

## 9 Dec 2026 · EQc2: quiet space and today = 1 / 7 (Vincent)
- 3D Explorer: new "Adaptability" group with a "Dedicated quiet space" switch (1 point; on with "All improvements", off today and in Proposed).
- Today now assumes daylight sDA ≥ 55%: 1 / 7 in the 3D and on the credit page (was 2). Existing condition text: "Adaptable 0 pt: no dedicated quiet space."
- Site total today: 7 (was 8); with proposals unchanged at 33. Cache version 20261209a.

## 8 Dec 2026 · Slides link, old 3D files removed
- Footer on every page: link "How to use this website (slides)" (`guideDeck` in `data/project.js`).
- Removed the unused old 3D viewer (`assets/js/hero3d.js`, `assets/models/ia-building.glb.js`, its CSS). Cache version 20261208c.

## 8 Dec 2026 · Student names only in the Team list
- Names are no longer shown on the pages: credit headers ("Prepared by"), credit guide cards, home score bar, IA scorecard, source labels, photo captions, credit texts and the 3D Explorer (tabs, panels, "3D model by …"). They stay in the Team list on the For next year page, and in the data files and code comments for maintainers.
- The 3D script is renamed `assets/js/ia-app.js` (was `minh-app.js`). Cache version 20261208b.

## 8 Dec 2026 · 3D Explorer: Minh's update (Yelly's and Vincent's feedback)
- EQc2: the 3D "Proposed" is now Vincent's pick, 6 / 7: indoor plants only, 20–24 °C, quiet room plus walls STC and ceiling NRC together (either alone gives 0), sDA ≥ 55% and CRI 90. "All improvements" turns on every feature at its maximum (capped at 7).
- SSc4: new item "Flood isolation at the IA–TR link" (B1 link from Stair B to the TR wall, flood doors at both ends; reported by the client, route not verified), now needed for the flooding points. Stop-log gate moved to the north stair (detail A6); windbreak moved north-east near Stair B; TR outline and labels added.
- Cache version bumped to 20261208a.

## 7 Dec 2026 · EAc6: battery moved outdoors
- Minh moved the battery from B2 to an outdoor cabinet on a raised plinth at the east end of the site (no exhaust shaft, explosion venting or room sprinklers needed; fire access from the lane). Location, proposal, B2 plan caption and the remaining check (space and cable route) updated. Score unchanged.

## 7 Dec 2026 · Class view removed
- The class view is gone: no "Show class working notes" link in the footer, no "What's still needed" boxes, draft badges, open-item counts, "Team notes" tab or "Numbers to reconcile" list. Old ?class=1 links now show the normal site.
- The data stays in the files (`openItems`, `status`, `team`, `mismatches`) as the coordinator's notes; it is not shown on the site.

## 7 Dec 2026 · EAc4 and EAc6: Minh's answers
- EAc4: the new-plant PPA has no reliable price estimate (no published price in Taiwan); both energy cases (566 and 1,131 MWh/yr) are kept, and the proposal earns 5 points in both. Both open items closed.
- EAc6: both peak-demand cases kept (2 points either way with 150 kWh); battery location confirmed in B2 with the mechanical and electrical equipment. Ventilation and fire safety still to check.
- The EAc4 / EAc6 "same case" item is removed from "Numbers to reconcile".

## 7 Dec 2026 · 3D Explorer: Minh's new model with all 11 credits
- The 3D Explorer now runs Minh's interactive model of 7 Dec (`assets/js/minh-app.js`): every credit has its own tool (switches, sliders, live score), plus his new Rhino model and an OpenStreetMap ground map with LTc3 walking routes.
- Kept the site's look: our header, credit chips, viewer frame and panel; his controls restyled with the site colours (`assets/css/explore.css`). Kept our auto-spin, labels inside the frame, ?c= links, keys (← → T P) and an "Open the credit page" link.
- Scores in the 3D panels are Minh's calculations; where they differ from a credit page, the credit page is the team's current position (noted in the page's info box).
- Removed the old viewer `assets/js/minh-model.js`; model files replaced (`ia-model.glb`, `ia-model.glb.js`).

## 7 Dec 2026 · MRc1: Mary's USGBC calculator and review notes
- USGBC Materials Reuse Calculator (Mary): 86.4% of structure and enclosure kept by area (11,665 of 13,500 m²) = 3 points; ceilings 15.6% and interior walls 15.2% reused = 2 points; capped at 3. Replaces the simple 88% average (contradiction resolved). Summary image `assets/img/MRc1/usgbc-calculator-summary.jpg` and a link to the calculator in the documentation box.
- Mary's FigJam notes applied: new "In short", score note and proposals wording; the existing-structure evidence (her markups) is Available; salvage assessment is not proposed for IA (moved to "Not counted here"); cap now says 3 points NC / 5 points C&S; new table "Reuse material types and their units" on the "What the credit is" tab.
- Cost rows now show Mary's unit rates (partitions NT$965–1,300/m², ceilings NT$700–880/m²) from her Word document.
- Credit pages can now show a document image and link in a documentation row (`img`, `link`) and extra tables on the guide tab (`extraTables`).

## 7 Dec 2026 · 3D Explorer auto-spin
- The 3D model turns slowly on its own (about 2 minutes per turn) until the visitor drags it; off for reduced motion. Speed: `controls.autoRotateSpeed` in `assets/js/minh-model.js`.

## 6 Dec 2026 · Layout: IA case study and credit pages
- IA case study order: intro, scorecard, Platinum scenario, shared project facts, "What is still missing" (main gaps plus documentation status), boundaries. The "The building today" card is removed; its name line now heads the facts table.
- Credit pages, "On the IA Building": Evidence, Assumptions and open questions, and Boundary and TR link start folded (Show / Hide; the jump links open them). "Also on the building" folds under the figures. LTc3's repeated boundary text trimmed.

## 6 Dec 2026 · UI/UX audit quick fixes
- 3D Explorer: LTc3 bus stop now "160–200 m walk" (was about 300 m); labels stay inside the frame; "Demo" removed, heading "3D Explorer".
- 3D Explorer works when the site is opened by double-click: offline copy of the model in `assets/models/ia-model.glb.js` (rebuild it when `ia-model.glb` changes; see `minh-model.js`).
- Score Estimator reloads the current sample unless the visitor typed their own values (old saved copies no longer hide new sample data).
- Wording: Taiwan Tech instead of NTUST in general text; unknown scores read "not assessed" / "–" everywhere; LTc3 density figures rounded; "points available (New Construction)"; open-items date 6 Dec.
- IA case study: the shared facts table shows one card per row on phones (no sideways scrolling).
- Home: removed the edition note that repeated the footer. Credit pages: solid sticky bar.
- HOW TO OPEN.txt and "For next year" file list updated (3D Explorer, explore files, vendor, offline model).

## 6 Dec 2026 · LTc3 uses Howard's site boundary
- Camila and Howard agreed one boundary: LTc3 now uses Howard's site boundary (boundary 1, court included) like the other site credits. The density map still shows the earlier ring around BND01-B and will be redrawn with the density total. The contradiction is removed from LTc3 and from the class-view "Numbers to reconcile" list.

## 6 Dec 2026 · Home photo carousel
- The home hero photo is now a carousel of Jenifer's photos (entrance colonnade, tower from the street, entrance ramp), with arrows, dots, keyboard arrows and a slow auto-advance (off for reduced motion). New images in `assets/img/home/`; add a photo in `HERO_PHOTOS` in `assets/js/pages/index.js`.

## 6 Dec 2026 · LTc3 bus-stop walk and Walk Score
- Bus-stop walk measured on the map (OpenStreetMap routing, checked against Google Maps): about 160 m from E01 to the campus-side Cancer Center / Keelung Road stop, about 200 m to the far-side stop. Both under the 400 m limit. Not a site survey.
- New figure `assets/img/LTc3/bus-stop-route.jpg` (route map, © OpenStreetMap contributors). Documentation rows, open items and the Score Estimator sample (bus walk 200 m) updated.
- Walk Score 68 recorded (walkscore.com, 6 Dec 2026; the site marks Taiwan as an unsupported country). No screenshot saved yet.

## 6 Dec 2026 · SSc6 updates from Jens
- Compliance settled: Jens confirms the building complies (it holds the certification). The contradiction is removed; the certification's name is still to be added.
- Costs: in Jens's doc file, being uploaded to his folder. BUG ratings stay missing (no luminaire fact sheets).

## 6 Dec 2026 · Tool renamed "Score Estimator"
- The assessment tool is now called "Score Estimator" (menu, page title, heading, maintenance guide, HOW TO OPEN). Same page (tool.html) and same behaviour.


## 4 Dec 2026 · Minh's new 3D model in the 3D Explorer

- The 3D Explorer now uses Minh's Rhino model of the IA Building (`assets/models/ia-model.glb`, from his "Interactive 3d package") instead of the massing model.
- EQc3 has its own tool: Jenifer's 11 strategies with switches, her rule of 10, an advisory LEED v5 check and a "Show" link for each.
- The other credits highlight their real Rhino layers (bridge, basement, light fixtures, structure, RA0601, envelope, restrooms); bus stop, TR garage and flood level stay schematic.
- New "Floors" cut in the viewer toolbar and a loading bar. Same page layout and styles as before.

## 2026-12-03 — Navigation clean-up
- Menu: new "3D Explorer" (explore.html); "Maintain & Expand" is now a quieter "For next year" link. Search removed (coordinator's decision).
- Home: removed the repeated "Explore the site" cards, the credits table and the older 3D viewer; two cards now lead to the 3D Explorer and the case study.
- Credit pages: a bar that stays on top while scrolling: back to credits, previous / next, the two tabs, jump links (Points, Documents, Cost, Where, Evidence) and "See it in 3D".
- IA case study: "Documentation status" overview for all 11 credits; the 3D link now opens the 3D Explorer.
- Back-to-top button on long pages.

## 2026-12-03 — Stage 2 and search
- Every credit page (tab "On the IA Building") has a "Documentation: required, available, missing" box, from the Documentation tables of the LEED v5 BD+C Reference Guide (July 2026). Data: `documentation` in each credit file. EAc3 uses Howard's supplement. Owners: please check your status labels.
- IA case study: new "Shared project facts" table (from Howard's assumptions register), data in `data/project.js` → `facts`. In class view, a "Numbers to reconcile" list (`mismatches`).
- Site search: Search button in the header (or press /) searches all credit text.
- Demo page `explore.html` (not in the menu): Minh's 3D model with a highlight for each credit. Minh's code is in `assets/js/minh-model.js` (sections 1–4 can be swapped for his update).

## 2026-12-03 — Stage 1 of the 2 Dec review
- Every credit page now opens with the official Intent, the NC / C&S point ranges and the LEED v5 impact areas under "Why it matters" (text from the class doc "Credit Explanation for What the credit is"). New field `official` in each credit file.
- Removed "Key terms" and "How the options work (class presentation)" from credit pages; the collapsed detail now holds only requirement notes, the official options and v4 changes.
- EQc3: Jenifer's strategy-check infographic in "Today", labels under each photo, corrected requirement steps (local code or minimum provisions, AND 10 strategies).
- IA case study: photo gallery replaced by "What we know, and what is missing"; IA–TR link drawing removed.
- Home: "What to look for" beside the 3D model replaced by a short intro to the case study.

## 2026-11-30 — photo gallery shows whole photos, accurate captions
- IA Case Study gallery: photos are shown whole (letterboxed) instead of cropped, so the alarm, the sign and the ramp paving are no longer cut off.
- EQc3 photo captions rewritten to describe only what each photo shows (e.g. "Bilingual sign (Chinese and English)" instead of "Multilingual signage"; Braille lift buttons without the audible-announcement claim).

## 2026-11-30 — EQc2 Revision 2 (Vincent)
- EQc2 thermal proposal: personal desk fans (30 × ≈ NT$600 = NT$18,000) replace the hydronic slab (NT$2,637,000). Total cost ≈ NT$1,242,120 (was ≈ NT$3,861,120, flagged as overpriced). Points unchanged: 2 today → 6 with proposals.
- All EQc2 citations now point to Vincent_EQc2 Revision 2.pdf (same page numbers). The "cheaper thermal option" open item and to-verify line are removed.
- New 3D file from Vincent (20261130 - IGS & NTUST AI Game Research Center.skp) saved in the class material folder; the home-page model is unchanged until Minh exports a new version.

## 2026-11-29 — Fable UI audit applied
- Home: new headline "How green could the IA Building get?" with the 8 / 33 / 47 scope in the subline; "LEED in 60 seconds" (LEED spelled out) moved right under the hero; clearer score bar (lighter gain green, outlined track, taller), phone hint points to the scorecard.
- Wording: "today" / "with our proposals" everywhere; credit tab "On the IA Building"; menu "Credit guide"; page titles "LEED v5 on the IA Building"; Taiwan Tech instead of NTUST.
- Credit pages: points box shows the points available (hidden on the IA tab); "Intent, in plain English" label; "Credit requirement:" instead of "Meets:"; "estimated" badge; #ia links switch tabs.
- IA scorecard: "What changes" column with one plain line per credit (stored as ia.score.change), the calculation in "How it was estimated"; TR link opens with how it is treated for now; 3D model link.
- Tool: shorter start note, one "Why not 8?" line, "Rough (inputs missing)" instead of "Provisional", one summary line for credits with no answers.
- Maintain: status column only in class view, open role hidden, new References section, README / HOW TO OPEN / CHANGELOG mentioned.
- Type and colour: minimum text 14 px, bigger stat numbers, larger hero headline, 68-character lines, dark focus ring, stronger form borders, EA and MR colours separated, solid button hover.

## 2026-11-29 — photo gallery, 3D model section
- Home: the entrance photo is back on the right of the hero. Minh's 3D model now has its own large section under the hero ("Explore the IA Building in 3D") with a "What to look for" panel linking roof PV (EAc4), facade reuse (MRc1), the TR link (SSc4) and the entrance ramp (EQc3). Scroll-to-zoom starts only after clicking the model, so the page scrolls normally.
- IA Case Study: the single photo is replaced by a photo gallery (arrows, thumbnails, keyboard arrows). It collects every site photo in the credit files automatically, each captioned with its credit.
- IA Case Study: Howard's boundary plan sits in the boundaries section; Yelly's IA–TR drawing is in a collapsed, credited box.

## 2026-11-29 — 3D model in the home hero
- Home: the hero photo is replaced by Minh's IA Building model (Rhino, 28 Nov), which turns slowly and can be dragged and zoomed; Pause and Reset view buttons. The photo stays if a browser has no 3D support.
- Exterior layers only (site, facade, cladding, roof, bridge), exported to a 3.3 MB glTF and embedded in `assets/models/ia-building.glb.js` so it works offline by double-click. Source files in `02 Class material (from Drive)/3D model source (Minh)/` next to the website folder (not in the website zip).
- IA Case Study: the separate 3D model section and its link to the hosted model are removed; the model is now on the home page.
- three.js r128, OrbitControls and GLTFLoader copied into `assets/vendor/` (MIT licence).

## 2026-11-29 — UI round 3 (Fable reviews: tool, hero, all pages)
- Home: full-width scoreboard as the centrepiece (8 → 33 of 47, one block per credit sorted by category, one cell per point, Today / With proposals switch, readout on hover); photo as a smaller inset.
- Assessment tool redesigned: Start from switcher (IA / TR / Blank) with Reset and Undo, three steps, stacked fields with units, required markers, status chips (Estimated / Provisional / Needs data), collapsible results with mini bars, a what-changed flash and +/- badge, sticky result bar on phones.
- Fixes: cost total no longer picks a Subtotal (SSc4 now NT$10.1–34.4 M); one cost format in the scorecard; phone headline size; hidden buttons stay hidden.
- Pages: credit cards show the IA result as a badge; credit pages use h2 sections, aligned tab widths, button-style pager and accessible tabs; IA page cards align to the top; Maintain has a contents list.
- Navigation: Home label, short labels on phones, skip-to-content link.
- Stylesheet consolidated into one ordered file with shared tokens, one button and one card system.

## 2026-11-28 (night) — home hero and navigation
- Home: new hero with the main finding as the headline (8 points today, 33 with the proposals), two buttons (IA scorecard, credits), entrance photo re-cropped, and an animated score bar with one clickable block per credit.
- Section cards restyled as navigation under "Explore the site".
- Header menu moved to the right; credit pages have a "← All credits" button and a "View in IA scorecard" link.

## 2026-11-28 (night) — interface pass
- Typography: larger body text (17 px), clearer heading sizes, small text reduced to two sizes and darker grey; Traditional Chinese fonts added (Microsoft JhengHei, PingFang TC).
- Layout: credit guide text and tables share one width; more space between sections; wider page on large screens; evenly sized figures.
- Scorecard: wider notes column, shorter rows.
- Phone: tabs share the width, number tiles side by side, no visible menu scrollbar.

## 2026-11-28 (evening) — class uploads, round 4
- LTc5 (Marc): parking is IA's share of the shared TR Building garage; 30-space baseline method stated (campus inventory still to verify); proposal located in the TR garage.
- MRc1 (Mary): five colour-coded markups (north elevation, B1–B2, 6F–11F); cost revised to NT$2.21–2.92 M and labelled as avoided cost (a saving), on the credit page and the scorecard.
- EQc3 (Jenifer): updated strategy check (visual contrast absent, multi-sensory guidance present; still 9) and 8 annotated site photos.
- EQc2 (Vincent): scope stated as one 6F room by design, in the story and score note.
- SSc6 (Jens): costs announced in LINE but not found in the Drive; flagged in class view.

## 2026-11-28 — a plan for every credit
- Floor plans added to the 8 credits that had no figure (LTc5, SSc6, WEc2, EAc3, EAc4, EAc6, EQc2, MRc1), each with a caption saying what to look at. Exact spots still to be marked by each owner.
- Drawings named by floor (B2/B1, ground and site, 2F–11F, roof).
- Local preview server sends no-cache headers (serve_website.py); version tag 20261128a.

## 2026-11-27 (night) — fixes from the re-audit
- Visitor-facing text: about 40 internal notes and slide fragments rewritten in plain language (no numbers changed); blunt notes about classmates removed from the files.
- Sources show readable names (for example "SSc4 class presentation (Yelly), slide 21") instead of file names.
- SSc4 cost total now includes the wind works (NT$10.1–34.4 M in all).
- IA page: boundary plan beside the building facts; boundary legend collapsed.
- Tool: shorter improvement ideas; note explaining why the IA sample (6) differs from the scorecard (8).
- HOW TO OPEN.txt rewritten for classmates and future classes.

## 2026-11-27 (night) — polish from the UX, UI and learning reviews
- Class view (?class=1): to-do boxes, draft status and team notes are hidden from visitors; classmates turn them on from the footer.
- Credit pages: plain-language summary first (one line, why it matters, how to earn points, key terms), presentation detail collapsed; IA tab opens with a 3-sentence story and today -> proposed points; points shown in the header; numbered sources with a list at the bottom.
- IA page: scorecard moved to the top with summary numbers and progress bars; drawings collapsed.
- Home: new header with photo and key numbers, four parts at the top, NC vs C&S explained.
- Tool: each credit collapsible with a live score; results panel scrolls.
- Visual: darker category colours (contrast), larger headings, shorter lines, keyboard focus, one-row menu on phones.

## 2026-11-27 (late) — open items
- Each credit page shows a "What's still needed" box (missing items, contradictions, things to check); the credit list shows the number of open items. Field: openItems in each credit file.

## 2026-11-27 (late) — fixes from the requirements audit
- Tool: the IA sample now describes the building as it is today (EAc3 and MRc1 no longer load proposed values).
- Scorecard: the cost column shows NTD totals instead of an item count.
- Wording: 11 credit pages from 10 students; EQc3 strategy count clarified; stale SSc4 note removed; 3D model section of the maintenance guide matches the hosted model.

## 2026-11-27 (evening) — second class uploads
- EQc3 (Jenifer): IA assessment (9 strategies now → 11 with all-gender restrooms and stair warning strips), 0 → 1 pt, quotation ≈ NT$250,774, two site photos.
- EQc2 (Vincent): Room RA0601 assessment, 2 → 6 pts, cost ≈ NT$3.86 M (flagged as probably overpriced).
- SSc4 (Yelly): cost sheet NT$8.3–26.2 M (flood + backup power) + NT$1.8–8.2 M wind; flood-level source; IA–TR linking plan.
- MRc1 (Mary): cost NT$1.87–2.98 M and floor locations, from the 3D model brief.
- SSc6 (Jens): flagged conflict between his summary (compliant) and 3D brief (fails at night).
- IA page: TR-link plan added; link described as underground (reported, not surveyed).

## 2026-11-27 — first class uploads
- IA case study: Howard's boundary plan (boundaries 1–6) and legend, 8 floor-plan sheets, 3 elevations; link to Minh's interactive 3D model.
- EAc4 rebuilt and EAc6 added from Minh's deck (0 → 7 points, first NTD cost estimates, illustrative). Tool scoring for both.
- Guide page references for every credit, from "LEED Introduction and References" (Mary & Amelia).
- SSc6: Jens's summary added; stays 1 point (bird-friendly glass is SSc1). LTc5: Marc's summary added; 2 points = 5% chargers + 10% EV-ready.
- Each credit page shows which of Howard's boundaries it uses.
- Assessment tool: second sample building, TR (EV parking data from Marc's TR deck; other credits show as missing).
- HOW TO OPEN.txt for classmates; shared as LEED-website-draft-2026-11-27.zip.
- Open: bridge to TR (ground level vs underground; in or out of the boundary).

## 2026-11-26 — skeleton
- Site structure, shared credit template, IA case study + partial scorecard, assessment tool, maintenance guide.
- 10 credit files scaffolded from the class presentations (status: draft). Max points checked against LEED v5 BD+C Rating System, July 2026 Edition.
- Not yet included: NTD costs (all credits), IA plans/3D model, EQc2 and EQc3 IA assessments, Minh's credit (EAc4 placeholder).

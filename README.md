# Column Flow Proof Press

Original fictional editorial archive and genuine native CSS multi-column proof bench. Adjust count, gutter and section break preference; observe actual DOM fragmentation of a single original article.

![Original column proof](site/art/cover.svg)

## Contents
- [Four studies](#four-studies)
- [Run locally](#run-locally)
- [Native layout contract](#native-layout-contract)
- [Actual geometry](#actual-geometry)
- [Local interaction](#local-interaction)
- [Verification](#verification)
- [Provenance and scope](#provenance-and-scope)

## Four studies

Six canonical pages and custom 404 organize a fictional editorial press. Four original vector illustrations link to native layout presets.

| Study | Columns | Gutter | Section break |
|---|---:|---:|---|
| Broad | 2 | 16 px | Auto |
| Narrow | 3 | 8 px | Auto |
| Held | 3 | 16 px | Avoid |
| Generous | 4 | 24 px | Auto |

The bench contains one original continuous eight-section article. Unlike a manually arranged grid or precomputed editorial page planner, the browser performs actual native fragmentation and balancing.

## Run locally

Dependency-free runtime. Serve site/ through HTTP or run the test fixture at the GitHub Pages project subpath.

```sh
npm test
npm install --no-save --no-package-lock --ignore-scripts --no-audit --no-fund playwright@1.62.1
CHROMIUM_PATH=/path/to/chrome npm run test:browser
```

## Native layout contract

The flow element has actual CSS column-count 2/3/4, column-gap 8/16/24px, column-fill:balance and one original article stream. The browser determines wrapping, column breaks and balancing. No duplicated text, layout simulation or script allocation to columns. The column-rule is only visual. When Keep is applied each original section receives break-inside:avoid; otherwise auto. Avoid is a preference, not an absolute promise that a section will always remain whole.

## Actual geometry

The ideal column width is (container width − gap×(count−1))/count. Pitch = ideal width + gap. Get each actual section's getClientRects and ignore zero-area pieces. Each positive fragment's left offset is measured relative to the actual multicol container. Its nearest ideal start index is round(left/pitch); if outside the configured range, record as outside. Count actual fragments assigned to each column, occupied columns and total. Actual native fragment counts can change with viewport, wrapping and break preference. This is not a line count, print page count or prediction of native balancing.

The model uses integer count/gap and finite widths; the independent oracle creates explicit mock fragment sets across every tested width and uses independent width/pitch arithmetic. Hosted browser separately verifies actual native geometry and receipt, rather than treating that model as a layout simulator.

## Local interaction

Native select count/gutter, checkbox Keep, Apply, Undo and Reset. Draft does not affect the article until Apply. The app sets actual column count and gap style properties and toggles the break preference, then measures actual rectangles. Undo restores previous applied state; Reset returns to 2/16px/auto and clears history. Archive preset initializes applied. ResizeObserver remeasures the actual flow container when its geometry changes. No persistent storage.

```mermaid
flowchart LR
  D[Native draft controls] --> A[Apply]
  A --> C[Native multicol CSS]
  C --> R[Actual getClientRects]
  R --> M[Measured column occupancy]
  M --> T[Text receipts]
```

## Verification

- Actual model fixture 1,809 width/count/gap configurations (width280–1280 step5, count2/3/4, gap8/16/24) compared to independent mock geometry and occupancy oracle, including zero-area and outside fragments. Sparse geometry and invalid bounds.
- Eight actual browser journeys 320/390/768/1280 × both motion settings; real computed column count/gap/fill and break-inside, actual positive section rectangles and geometry, independent nearest ideal start enumeration, exact actual occupancy receipts, draft/Apply/Undo/Reset and archive, native keyboard/touch, viewport resizing and remeasurement, strict document overflow and 404/no page errors.
- Pinned Pages deployment only after model and browser tests; independent CodeQL full JavaScript extraction.


### Verified deployment receipt · 29 December 2026

[Source revision 05f9d12](https://github.com/brajesh31-dev/column-flow-proof-press/commit/05f9d124cea40ca90600f61d3161442f8d8eced3) passed two Node model tests and all eight native Chromium journeys in the [Pages workflow](https://github.com/brajesh31-dev/column-flow-proof-press/actions/runs/52630239144); [CodeQL](https://github.com/brajesh31-dev/column-flow-proof-press/actions/runs/52630238884) extracted all four tracked JavaScript files and two workflow files and uploaded both analysis results. Four security alert lists showed zero open findings at review, not a guarantee against all defects. Independent published-model testing covered 9,009 width/count/gap settings and 315,315 positive-fragment position cases, with 63,063 aggregate assertions against explicit nearest-start enumeration and occupancy accounting.

In a separate deployed-browser session, actual flow width was 1,188.96875 CSS pixels and the original eight sections remained the same through every state. These observed positive section rectangles matched each visible occupancy receipt:

| Applied proof | Native break-inside | Fragment count | Per-column counts |
|---|---|---:|---|
| 2 / 16 px / allow | auto | 8 | 4, 4 |
| 4 / 24 px / allow | auto | 11 | 3, 3, 3, 2 |
| 4 / 24 px / keep | avoid | 8 | 2, 2, 2, 2 |
| Archived Held preset 3 / 16 px / keep | avoid | 8 | 3, 2, 3 |

Draft changes did not change the actual applied columns until Apply; Undo restored the prior native break preference and 11 fragments, and Reset restored the opening proof. In that session the CSS used native balance, zero outside-column fragments and no document horizontal overflow or page errors were observed. This table is measured browser behavior, not a promise of fixed fragmentation across devices, typefaces or engines.

[Live flow bench](https://brajesh31-dev.github.io/column-flow-proof-press/bench.html).

## Provenance and scope

Original code, editorial text and vector art. W3C CSS Multi-column Layout Level 1 is conceptual technical reference. The official Framer The Redline Journal listing inspired broad typographic editorial hierarchy only, no copied source, layout, wording or assets. No real client, publication, manufacturing, physical print or engineering claims. No data input other than bounded local controls, no uploads, analytics, storage, account or external network submission. Native balancing varies between browsers. See [NOTICE](NOTICE.md), [SECURITY](SECURITY.md), [CONTRIBUTING](CONTRIBUTING.md).

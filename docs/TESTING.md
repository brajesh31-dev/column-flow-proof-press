# Verification

Model fixture covers 1,809 mock width/count/gap configurations with independent width/pitch arithmetic and explicit occupancy; zero/outside/sparse cases and invalid bounds. Pinned browser test with existing Chrome measures real computed CSS column count, gap, fill and break-inside plus every positive section fragment rectangle. Compare actual column geometry against independent nearest start enumeration and receipts. Test draft/Apply, keyboard/touch, viewport resize/remeasure, Undo/Reset, archive, all pages/art, strict no document overflow and 404/no page errors at 320/390/768/1280 and both motion preferences. Observed hosted results and a separate deployed-browser proof follow.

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

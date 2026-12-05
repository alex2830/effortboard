# EffortBoard — Estimation Scenario Components

Three ways to estimate the same work, compared honestly.

At Lowe's I designed the **Effort Estimation** module of the DCT merchandising platform, where planners cost out store resets. Every estimate arrived by one of three methods — a standard rate index, a measured pilot, or last cycle's actuals — and the planning arguments happened because the three numbers lived in three different places. EffortBoard puts them on one board, editable, with totals that cannot drift from the rows beneath them. The original tool is internal; this demo runs on **sample data**.

**Live demo:** https://alex2830.github.io/effortboard/examples/

## The pattern

| Element | Why |
|---|---|
| **Same activities, three methods** | Rows are identical across cards, so any difference is the method — never the scope. Comparison is only honest when scope is held constant. |
| **Editable everywhere** | Every stores × hours figure is an input. A planner who cannot change a number cannot test the estimate — and an estimate that cannot be tested is decoration. |
| **Totals are derived, never typed** | Card totals and comparison bars recompute from the rows on every keystroke. The summary can never disagree with the detail. |
| **Delta against the baseline** | Each method states its difference from the Index in hours — "saves 1,080 vs Index" — because the decision is never the total, it is the gap. |
| **The cheapest method is marked** | The lowest total is highlighted in both the cards and the bars, so the board answers its own first question. |

Vanilla JS in `components/effortboard.js` (+ `effortboard.css`); a React implementation of the same contract in `react/effortboard-react.jsx`.

## Use it

```html
<link rel="stylesheet" href="components/effortboard.css">
<div id="board"><div class="eb-grid">…scenario cards with [data-stores] / [data-hours] inputs…</div>
<div class="eb-compare">…bar rows…</div></div>
<script src="components/effortboard.js"></script>
<script>EffortBoard.EffortBoard(document.getElementById('board'));</script>
```

© 2026 Alex Camarena Burdier. All rights reserved — see LICENSE.

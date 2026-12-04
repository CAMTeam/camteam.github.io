---
title : "Deathcare"
description: "Cemeteries and crematoria, and what happens when the dead are not collected."
lead: "People in your city do not live forever. With SC4SIM someone has to take care of the dead: cemeteries and crematoria, found in the Health menu (submenus Cemeteries and Crematoria)."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 5
draft: false
images: []
url: "docs/feature-guides/sc4sim/deathcare"
toc: true
---

## How deathcare works

- Every building serves the neighbourhoods inside its radius, like schools and hospitals.
- Each month the dead of a neighbourhood go to the nearest crematorium in range that still has room, then to the nearest cemetery in range with free graves.
- A cemetery has a number of graves (its capacity, shown in the catalog). When it is 80% full, the crematoria in range empty it with the capacity they have left.
- A crematorium handles a number of bodies every month. It does not fill up, but it pollutes the air.
- Deathcare has its own **Deathcare** line in the Health and Education budget.

| | Cemetery (4 x 4 lot) | Crematorium (4 x 4 lot) |
| --- | --- | --- |
| Capacity | 640 graves | 125 bodies a month |
| Radius | about 1 km | about 1.3 km |
| Monthly cost | 50 simoleons | about 120 simoleons |
| Side effects | Small green area (it reduces air pollution) | Air pollution |

{{< bars title="Cemetery: graves by lot size" max="1500" caption="A cemetery has 40 graves per lot cell and fills up over time." >}}
Cemetery 2 x 2 | 160 | sim
Cemetery 4 x 4 | 640 | sim
Cemetery 6 x 6 | 1,440 | sim
{{< /bars >}}

{{< bars title="Crematorium: bodies a month by lot size" max="300" caption="A crematorium handles the same number every month and never fills up." >}}
Crematorium 2 x 2 | 50 | sim
Crematorium 4 x 4 | 125 | sim
Crematorium 6 x 6 | 250 | sim
{{< /bars >}}

## What happens if the dead are not collected

- The dead outside every radius, or beyond the capacity, stay uncollected (at most 10% of a neighbourhood's residents).
- Uncollected dead lower the health of their neighbourhood every month, and they make it less desirable.
- The Health & Education advisor warns you: **"Grave Concerns: Nowhere to Rest in Peace"** (dead left uncollected), **"No Vacancy at the Cemetery"** (every cemetery full and no crematorium) and **"Cemeteries Running Out of Room"** (cemeteries nearly full).
- The **Deathcare** map (Data Views panel, page 2) shows where the uncollected dead are: the darker the purple, the worse it is.

{{< alert context="success" >}}
**Tip.** Build one crematorium for every few cemeteries: it takes most of the dead and keeps your cemeteries from filling up. In a big city, cover every residential district with a radius, starting from the densest ones.
{{< /alert >}}

Hearses leave your cemeteries and crematoria and drive through the city. They are only for show.

Modders: see [Deathcare](/docs/tech-specs/sc4sim/deathcare/) in the Tech Specs.

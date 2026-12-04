---
title : "CAM: Stage Caps and Desirability"
description: "The power, water, park and fire stage caps of the CAM Controller, and its desirability thresholds."
lead: "Some amenities must be in place before buildings can reach certain stages. These stage caps do not stop growth or demand: they only stop growth above a given stage."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 3
draft: false
images: []
url: "docs/feature-guides/rci-controllers/cam-stage-caps-and-desirability"
toc: true
---

## Stage caps

Stage caps are not demand caps. A demand cap stalls demand until something is provided (for example a neighbour connection for freight). A stage cap still allows growth and demand, but not above its stage. If R$ is capped at stage 3 for lack of water, plenty of stage 3 and lower buildings still grow, even if the population stage is 10 and R$ demand is high.

Each value is the highest stage that grows **without** the amenity. "-" means the amenity never limits that type.

| Type | Power | Water | Park | Fire | Max stage |
| --- | --- | --- | --- | --- | --- |
| R$ | 0 | 3 | 12 | - | 15 |
| R$$ | 0 | 3 | 9 | 12 | 15 |
| R$$$ | 0 | 0 | 3 | 9 | 15 |
| CS$ | 0 | 3 | - | - | 15 |
| CS$$ | 0 | 3 | 12 | - | 15 |
| CS$$$ | 0 | 0 | 9 | 12 | 15 |
| CO$$ | 0 | 3 | 12 | - | 15 |
| CO$$$ | 0 | 0 | 9 | 12 | 15 |
| I-R (farms) | 0 | 2 | 5 | 4 | 10 |
| I-D | 0 | 1 | - | 5 | 10 |
| I-M | 0 | 1 | - | 5 | 10 |
| I-HT | 0 | 0 | 6 | 3 | 10 |

- **Power cap.** Every building is capped at stage 0: nothing develops without power.
- **Water cap.** High-wealth buildings refuse to develop without water, and industry is very sensitive to it. Farms grow up to stage 2 on a well for their fields, then need the city water supply.
- **Park cap.** The stage that grows without a park within 20 tiles of the lot (for industry, of the anchor lot). CAM uses this cap much more than Rush Hour.
- **Fire cap.** The stage that grows outside the coverage of a fire station. It was unused before CAM 1.0.

{{< alert context="info" >}}
**Correction to the CAM 2.1 manual.** The manual gives a park cap of 6 for farms (I-R). The controller uses 5: farms above stage 5 need a park within 20 tiles.
{{< /alert >}}

## Desirability thresholds

Development in CAM is faster than you may be used to, so the growth thresholds of medium- and high-wealth types are raised (the values of the Less Dilapidation Mod by bones1). They make it harder for those types to develop where they would soon be abandoned for low desirability. Desirability goes from 0 to 200; the desirability data views show it for each type.

| Type | Decline | Growth (Maxis) | Growth (CAM) |
| --- | --- | --- | --- |
| R$ | 50 | 50 | 50 |
| R$$ | 50 | 50 | 90 |
| R$$$ | 50 | 50 | 120 |
| CS$ | 50 | 50 | 50 |
| CS$$ | 50 | 50 | 90 |
| CS$$$ | 50 | 50 | 120 |
| CO$$ | 50 | 50 | 90 |
| CO$$$ | 50 | 50 | 120 |
| I-R | 35 | 50 | 50 |
| I-D | 50 | 50 | 50 |
| I-M | 50 | 50 | 50 |
| I-HT | 50 | 50 | 90 |

- **Decline:** tracts with a desirability above this value never abandon.
- **Growth:** tracts with a desirability below this value never develop.

The farm decline threshold is lowered to 35: farms abandoned very quickly in the game, while real farms resist changes in desirability.

{{< alert context="success" >}}
**Tip.** Before zoning a new medium- or high-wealth district, look at the zone desirability data views of SC4SIM (Data Views panel, page 2): zone where the map is green for the type you want.
{{< /alert >}}

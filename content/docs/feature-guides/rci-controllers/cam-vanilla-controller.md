---
title : "CAM-Vanilla Controller"
description: "The classic Maxis growth with the CAM simulator tuning, for players who want an almost vanilla game."
lead: "The CAM-Vanilla Controller keeps the classic Maxis growth (eight residential and commercial stages, three industrial stages, the Rush Hour demand ranges) and adds the simulator tuning CAM shares with its other controllers, without the farm changes."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 6
draft: false
images: []
url: "docs/feature-guides/rci-controllers/cam-vanilla-controller"
toc: true
---

## Who it is for

Choose CAM-Vanilla if you like the way SimCity 4 grows out of the box, but want the rest of the Colossus Addon Mod: SC4SIM and its systems (Manufacturing zone, deathcare, graphs, game fixes), NEON and the CAM buildings. Lots made for the base game grow as their authors intended; CAMeLots above stage 8 (or stage 3 for industry) do not grow.

The values below are those of `CAM_Vanilla Controller.dat` 3.1.1.

## What it shares with the CAM Controller

These parts of the controller are identical in CAM and CAM-Vanilla:

- the crime, fire protection, flammability, police, land value, aura, ordinance and main simulators, the parks manager, the utilities and the zone manager;
- the amenities, connections and neighbour deals settings;
- the workforce, jobs and census totals, regional and city-wide, and the caps of commercial office, dirty, manufacturing and high-tech industry.

The CAM-SPAM Controller is the same as CAM-Vanilla, except for farms.

## Growth stages

| Type | Stages | Regional capacity for stages 2, 3, 4 ... |
| --- | --- | --- |
| R$ | 1 - 8 | 300, 432, 746, 1,547, 3,206, 6,647, 9,571 |
| R$$, R$$$ | 1 - 8 | 300, 507, 1,114, 3,181, 9,086, 25,952, 43,859 |
| CS$ | 1 - 8 | 300, 432, 746, 1,074, 2,227, 4,616, 9,571 |
| CS$$, CS$$$ | 1 - 8 | 300, 507, 1,114, 1,882, 5,376, 15,356, 43,859 |
| CO$$, CO$$$ | 1 - 8 | 300, 507, 1,114, 3,181, 9,086, 25,952, 43,859 |
| I-D | 1 - 3 | 300, 1,289 |
| I-M, I-HT | 1 - 3 | 300, 2,447 |
| I-R (farms) | 1 - 3 | 300, 2,447 |

Growth is much faster than in CAM: a region reaches stage 8 residential at about 10,000 (R$) or 44,000 (R$$, R$$$) of regional capacity, where the CAM Controller needs 140,074 and more.

## Demand ranges

| Demand source | Range |
| --- | --- |
| Every RCI type (R$ ... I-HT) | -6,000 to +6,000 |
| Residential (total), commercial services | -18,000 to +18,000 |
| Commercial office | -12,000 to +12,000 |
| Commercial (total) | -30,000 to +30,000 |
| Industrial (total) | -24,000 to +24,000 |
| Jobs | -18,000 to +18,000 |

## Census drives

The Rush Hour tables: low-wealth commercial and dirty industry employ only R$ workers, and farms have drives for 20% of their jobs.

| Worker | CO$$$ | CO$$ | CS$$$ | CS$$ | CS$ | I-HT | I-M | I-D | I-R |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R$$$ | 15% | 10% | 8% | 5% | 0% | 10% | 5% | 0% | 0% |
| R$$ | 65% | 50% | 30% | 27% | 0% | 80% | 45% | 0% | 0% |
| R$ | 20% | 40% | 62% | 68% | 100% | 10% | 50% | 100% | 20% |

{{< alert context="info" >}}
**High-tech jobs.** With 10% R$ and 10% R$$$, the game used to give high-tech industry no R$$$ workers at all. SC4SIM fixes this bug in the engine, so CAM-Vanilla needs no data workaround (see [High-tech industry with no $$$ jobs](/docs/feature-guides/sc4sim/game-fixes/#high-tech-industry-with-no--jobs)).
{{< /alert >}}

## Workforce drives

Which jobs each kind of Sim accepts, by wealth and education quotient (EQ). As in the base game, farms attract only the least educated R$ and R$$ workers.

| Wealth | EQ | CO$$$ | CO$$ | CS$$$ | CS$$ | CS$ | I-HT | I-M | I-D | I-R |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R$$$ | 150 - 200 | 75% | - | 37% | - | - | 37% | - | - | - |
| | 100 - 150 | 60% | 30% | 30% | 7% | - | 22% | - | - | - |
| | 50 - 100 | 44% | 60% | 22% | 15% | - | - | 7% | - | - |
| | 0 - 50 | 22% | 60% | 7% | 22% | 7% | - | 15% | 15% | - |
| R$$ | 150 - 200 | 44% | 15% | 7% | 30% | - | 52% | - | - | - |
| | 100 - 150 | 22% | 22% | - | 37% | - | 37% | 30% | - | - |
| | 50 - 100 | 7% | 44% | - | 30% | 7% | - | 44% | 15% | - |
| | 0 - 50 | - | 30% | - | 22% | 15% | - | 52% | 30% | 120% |
| R$ | 150 - 200 | 22% | 67% | - | 15% | 22% | - | 22% | - | - |
| | 100 - 150 | - | 22% | - | 7% | 30% | - | 52% | 37% | - |
| | 50 - 100 | - | - | - | - | 37% | - | 37% | 75% | - |
| | 0 - 50 | - | - | - | - | 37% | - | - | 112% | 1500% |

## Stage caps and desirability

Each value is the highest stage that grows without the amenity; 9 means the amenity never limits the type.

| Type | Power | Water | Park | Fire |
| --- | --- | --- | --- | --- |
| R$, R$$, CS$, CS$$, CO$$ | 0 | 3 | 9 | 9 |
| R$$$ | 0 | 0 | 3 | 9 |
| CS$$$, CO$$$, I-HT | 0 | 0 | 9 | 9 |
| I-D, I-M | 0 | 1 | 9 | 9 |
| I-R (farms) | 0 | 3 | 9 | 9 |

Every type has a desirability threshold of 50 for both decline and growth, the Maxis values. Only R$$$ needs a park nearby (above stage 3); fire coverage never limits growth.

## Differences from the CAM Controller

| | CAM-Vanilla | CAM |
| --- | --- | --- |
| Stages | 8 (R, C), 3 (I) | 15 (R, C), 10 (I) |
| Demand range per type | ±6,000 | -10,000 to +54,000 |
| Census and workforce drives | Rush Hour | CAM 2.1 |
| Park and fire caps | only R$$$ park-capped | used for most types |
| Desirability growth thresholds | 50 everywhere | up to 120 for $$$ types |
| Farms | Maxis | CAM (stage 10, census 100%, decline 35) |
| Slope effect on desirability | flat for residential and commercial; dirty, manufacturing and high-tech industry gain on slopes | R$, CS, I-D and I-M lose on slopes; R$$$ and CO$$$ gain; R$$, CO$$ and I-HT flat (farms gain on slopes in both) |
| Taxes (Budget Tuning Parameters) | Initial Tax Rate 9, 9, 9; Difficulty Tax Multiplier 1.2, 1.1, 1.0; every tax rate weight 1.0 | 9, 8.5, 8; 1.2, 1.0, 0.8; tax rate weights 0.9 for R$, R$$, R$$$ and 1.2 for I-D, I-M, I-HT |
| Simultaneous construction | Construction Resources max 20,480 | 54,576 |

The full list of differences is in [Controller data](/docs/tech-specs/rci-controllers/controller-data/).

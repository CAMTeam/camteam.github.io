---
title : "Mixed Occupancy"
description: "Mixed residential, commercial and industrial buildings with independent capacities."
lead: "In the base game, Allow Joint Occupancy only lets several occupant types share one capacity. With SC4SIM a building can hold residents, commercial jobs and industrial jobs with independent capacities: RC, RI, CI or RCI. Tested in game with the SC4SIM test lots."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 4
draft: false
images: []
url: "docs/tech-specs/sc4sim/mixed-occupancy"
toc: true
---

## 4.1 Which buildings are mixed

A building is mixed when its exemplar has all of the following. Every other building keeps the game's rules.

| Property | ID | Requirement |
| --- | --- | --- |
| Allow Joint Occupancy | `0x27812836` | True. |
| Purpose | `0x27812833` | Residence (1), Services (2), Office (3), Agriculture (5), Processing (6), Manufacturing (7) or High Tech (8). This is the primary class: the zone the building grows in. |
| Capacity Satisfied | `0x27812834` | Pairs of type and capacity, with types of at least two classes, each capacity above 0, and no other type. |

| Class | Types (Capacity Satisfied codes) |
| --- | --- |
| Residential | R$ `0x1010`, R$$ `0x1020`, R$$$ `0x1030` |
| Commercial | CS$ `0x3110`, CS$$ `0x3120`, CS$$$ `0x3130`, CO$$ `0x3320`, CO$$$ `0x3330` |
| Industrial | I-A `0x4100`, I-D `0x4200`, I-M `0x4300`, I-HT `0x4400` |

## 4.2 Wealth rule

The game fills a secondary type only from a developer of the lot's own wealth. **Secondary types must have the building's wealth.** Industrial types have a fixed wealth:

| Wealth | Types |
| --- | --- |
| 1 ($) | R$, CS$, I-A |
| 2 ($$) | R$$, CS$$, CO$$, I-D, I-M |
| 3 ($$$) | R$$$, CS$$$, CO$$$, I-HT |

### Examples

| Mix | Purpose and wealth | Capacity Satisfied |
| --- | --- | --- |
| RC | Purpose Residence, Wealth 2 | `0x1020,120, 0x3120,30` |
| IC | Purpose Manufacturing, Wealth 2 | `0x4300,80, 0x3120,10` |
| RCI | Purpose Residence, Wealth 2 | `0x1020,120, 0x3120,20, 0x4300,15` |

## 4.3 Behaviour a modder can rely on

- The capacities of different classes are independent. Within one class the types stay exclusive, as in a normal building (R$ and R$$ share one capacity).
- Occupancy counts the primary class only: an empty secondary class cannot make the building decline.
- The demand census counts the secondary types too.
- With `MixedTraffic=true` (default) secondary residents commute, secondary industry ships freight, and secondary jobs count as commute destinations.
- Limits: the query dialog shows the primary capacity only; the game refreshes trip capacity only when jobs change by more than 10%; without SC4SIM a saved city falls back to the game's shared capacity.
- The `MixedOccupancy` cheat (needs `[SC4SIM] DebugCheats=true`) lists every mixed lot in `SC4SIM.log` and flags secondary types with the wrong wealth. Use it to validate a new lot.

PIM-X has 32 Mixed-Use (R-C-I) generators for these buildings (see [What the two models share](/docs/tech-specs/sc4sim/generation-models/#what-the-two-models-share)).

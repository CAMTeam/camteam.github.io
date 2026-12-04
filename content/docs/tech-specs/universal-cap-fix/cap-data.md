---
title : "CAP Data"
description: "The Demand Simulator property patched by the Universal CAP Fix, its 13 values and how the game reads them."
lead: "Both variants patch one property of the Demand Simulator: the commercial CAP relief granted by each type of neighbour connection."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 2
draft: false
images: []
url: "docs/tech-specs/universal-cap-fix/cap-data"
toc: true
---

## The cohort

| Field | Value |
| --- | --- |
| TGI | `0x05342861-0xB03697D1-0x4A1F3CE6` (cohort) |
| Exemplar Name (`0x00000020`) | `Patch: Universal CAP` |
| Exemplar Patch Targets (`0x0062E78A`) | `0xE7E2C2DB, 0x4A1F3CE6`: the Demand Simulator exemplar |
| Patched property | `0x4A1F38C5` *Demand: Commercical Cap Relief for Connections*, Float32 × 13 |

At load time the [Resource Loading Hooks DLL](https://github.com/0xC0000054/sc4-resource-loading-hooks) merges the cohort's properties into the Demand Simulator exemplar, whichever RCI controller provides it. The controller's other Demand Simulator properties are not changed.

## The 13 values

The values are listed in the order of the game's network types.

| Index | Network | Base game¹ | CAM Controller | Vanilla | Radical |
| :---: | --- | ---: | ---: | ---: | ---: |
| 0 | Road | 10000 | 100000 | 10000 | 10000 |
| 1 | Rail | 10000 | 10000 | 10000 | 60000 |
| 2 | Elevated highway | 100000 | 100000 | 100000 | 100000 |
| 3 | Street | 0 | 0 | 0 | 10000 |
| 4 | Water pipe | 0 | 0 | 0 | -1000 |
| 5 | Power line | 0 | 0 | 0 | -1000 |
| 6 | Avenue | 20000 | 20000 | 20000 | 20000 |
| 7 | Subway | 20000 | 20000 | 20000 | 80000 |
| 8 | Elevated rail | 20000 | 20000 | 20000 | 80000 |
| 9 | Monorail | 20000 | 20000 | 20000 | 80000 |
| 10 | One-way road | 0 | 0 | 0 | 10000 |
| 11 | Dirty Road (RHW) | 1000 | 50000 | 50000 | 50000 |
| 12 | Ground highway | 100000 | 100000 | 100000 | 100000 |

¹ Value in the CAM-Vanilla and CAM-SPAM controllers.

With the fix installed, its values replace the controller's: with the CAM Controller, the Road value becomes 10000 in both variants.

## How the game reads the table

{{< alert context="warning" >}}
**Static analysis, not yet confirmed in game.** The notes below come from an analysis of the code of SimCity 4 1.1.641.
{{< /alert >}}

- Only indices **0, 1, 2, 6, 7 and 11** are read. They correspond to the neighbour connection types the game counts: road, rail, highway (elevated and ground together), avenue, rapid transit (subway, elevated rail and monorail together) and dirty road.
- For each type, the relief added to the commercial CAP (demand `0x3800`) is the weight times log2 of the number of connections of that type.
- The street (3), water pipe (4), power line (5), elevated rail (8), monorail (9), one-way road (10) and ground highway (12) values therefore have no effect. In the Radical variant, elevated rail and monorail still get the extra relief, through the subway value (index 7).

Until an in-game test confirms or corrects these notes, the package keeps all 13 values as they were designed.

## History

| Version | Change |
| --- | --- |
| hand-made archive | Vanilla: Road 100000, the same as the CAM Controller. Radical: rail 40000, subway 30000, elevated rail 30000, monorail 40000; file named `CAM_Universal_CAP_Fix._Radical.dat`. |
| 1.0.0 | Vanilla: Road 10000, as in the readme and the base game. Radical: rail 60000, subway, elevated rail and monorail 80000; file renamed `CAM_Universal_CAP_Fix_Radical.dat`. |

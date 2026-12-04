---
title : "Data Check"
description: "The ordinance exemplars of the Ordinances package compared with their in-game descriptions: the problems found in 3.3.0 and fixed in 3.3.1."
lead: "The exemplars, cohorts and descriptions of the package are compared with each other. Version 3.3.0 had two wrong values and descriptions that did not match the data; version 3.3.1 fixes them all."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 3
draft: false
images: []
url: "docs/tech-specs/ordinances/data-check"
toc: true
---

## Version 3.3.1

Checked on 4 December 2026, on the text sources of version 3.3.1.

| Check | Result |
| --- | --- |
| Cohorts against Overhaul exemplars | match: every cohort holds the same values as the exemplar it patches |
| Enactment and repeal costs in the descriptions | match, all 20 ordinances |
| Monthly costs in the descriptions | match, all 20 ordinances |
| Effects in the descriptions | match: every effect of the exemplars is in the description, with the same value |
| Value scales | multipliers and percentages are consistent across ordinances |

## Problems found in 3.3.0

All fixed in 3.3.1.

### Wrong values

| Ordinance | 3.3.0 | 3.3.1 | Why |
| --- | --- | --- | --- |
| Youth Curfew Act | Flammability Effect `110` | `1.1` | Flammability Effect is a multiplier (Smoke Detectors uses `0.5`): `110` multiplied flammability by 110 instead of raising it by 10%, as the description said. |
| Clean Air and Water Act | Retractment Income `+350` | `-350` | The only positive value: repealing the ordinance paid the city 350 simoleons instead of costing 350. |

Both values were wrong in the Overhaul exemplar and in the Exemplar Patch cohort.

### Descriptions that differed from the data

In 3.3.1 the descriptions were changed to the values of the exemplars.

| Ordinance | 3.3.0 description | Data (and 3.3.1 description) |
| --- | --- | --- |
| All except CPR Training | Enactment cost 10 or 20, repeal cost 10 | Enactment cost 0 - 1,000, repeal cost 0 - 350 (see [Costs](/docs/tech-specs/ordinances/ordinance-data/#costs)) |
| Youth Curfew Act | Crime 0.30 (-70%) | 0.35 (-65%) |
| Youth Curfew Act | Mayor rating -25 | -20 |
| Youth Curfew Act | Health Quotient Boost Effect 90 (-10%) | Health Capacity Effect 90 (-10%) |
| Automobile Emission Reduction Act | Traffic air pollution 0.8 (-20%) | 0.9 (-10%) |
| Carpool Incentive | R$$: +5 for mass transit / -15 for cars | +15 / -15 |
| Tire Recycling | Monthly cost 50 + 0.001 per person | 20 + 0.001 per person |
| Community CPR Training | No costs or effects | Monthly 50 + 0.005, HQ boost 150 (+50%), EQ boost 110 (+10%) |
| Junior Sports | Crime -15% | also School EQ Boost Effect 103 (+3%) |
| Water Conservation | "Effetcs :" | "Effects :" |

The released `CAM_Maxis_Ordinance_Overhaul_Mod.dat` 3.3.0 also held Clean Air, Carpool Incentive and Car Smogging twice, with identical content: harmless, and stored once in the source.

## Notes

The conditions in some descriptions (a park, a police station, a landfill and a gas power plant, a recycling center, no nuclear plants) are not properties of these exemplars: the package does not change them.

---
title : "Data Check"
description: "The ordinance exemplars of the Ordinances package compared with their in-game descriptions, and the anomalies found in the data."
lead: "The exemplars and cohorts of version 3.3.0 were compared with each other and with the LTEXT descriptions. The cohorts match the exemplars; the descriptions differ in the enactment and repeal costs and in a few effects, and one value is probably wrong."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 3
draft: false
images: []
url: "docs/tech-specs/ordinances/data-check"
toc: true
---

Checked on 4 December 2026, on the text sources of version 3.3.0 (repository branch `master`).

## What matches

| Check | Result |
| --- | --- |
| Cohorts against Overhaul exemplars | match: every cohort holds the same values as the exemplar it patches |
| Monthly costs in the descriptions | match, except Tire Recycling |
| Effects in the descriptions | match, except Youth Curfew, Automobile Emission Reduction, Carpool Incentive, Community CPR Training and Junior Sports |
| Duplicate entries | the released Overhaul file holds Clean Air, Carpool Incentive and Car Smogging twice, with identical content: harmless |

## Anomalies in the data

| # | Ordinance | Data | Note |
| --- | --- | --- | --- |
| 1 | Youth Curfew Act | Flammability Effect `110` | Flammability Effect is a multiplier (Smoke Detectors uses `0.5`). The description says +10%, which is `1.1`; `110` multiplies flammability by 110. Probable error. |
| 2 | Clean Air and Water Act | Retractment Income `+350` | Every other ordinance has a negative or zero value. With the sign of the other ordinances, repealing Clean Air pays the city 350 simoleons. To check. |

## Descriptions that differ from the data

The in-game descriptions (LTEXT) show what the ordinance does. Where they differ from the exemplars, the game uses the exemplars.

| Ordinance | Description | Data |
| --- | --- | --- |
| All except CPR Training | Enactment cost 10 or 20, repeal cost 10 | Enactment cost 0 - 1,000, repeal cost 0 - 150 (see [Costs](/docs/tech-specs/ordinances/ordinance-data/#costs)) |
| Youth Curfew Act | Crime 0.30 (-70%) | Crime Effect `0.35` (-65%) |
| Youth Curfew Act | Mayor rating -25 | Mayor Rating `-20` |
| Youth Curfew Act | Health Quotient Boost Effect 90 (-10%) | Health Capacity Effect `90`; no HQ boost |
| Youth Curfew Act | Flammability Effect 110 (+10%) | Flammability Effect `110` (see anomaly 1) |
| Automobile Emission Reduction Act | Traffic air pollution 0.8 (-20%) | Traffic Air Pollution Effect `0.9` (-10%) |
| Carpool Incentive | R$$: +5 for mass transit / -15 for cars | `+15` / `-15` |
| Tire Recycling | Monthly cost 50 + 0.001 per person | Monthly Constant Income `-20` |
| Community CPR Training | No costs or effects listed | Monthly 50 + 0.005, HQ boost `150` (+50%), EQ boost `110` (+10%) |
| Junior Sports | Crime -15% | also School EQ Boost Effect `103` (+3%) |
| Water Conservation | "Effetcs :" | typo |

The conditions in some descriptions (a park, a police station, a landfill and a gas power plant, a recycling center, no nuclear plants) are not properties of these exemplars: the package does not change them.

## Suggested fixes

1. Youth Curfew: set Flammability Effect to `1.1` in both the exemplar and the cohort.
2. Clean Air: check the sign of Retractment Income.
3. Update the descriptions to the data (or the data to the descriptions): enactment and repeal costs of all ordinances, Youth Curfew, Automobile Emission Reduction, Carpool R$$, Tire Recycling, CPR Training, Junior Sports.

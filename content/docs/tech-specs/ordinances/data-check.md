---
title : "Data Check"
description: "The ordinance exemplars, Exemplar Patch cohorts and in-game descriptions of the Ordinances package checked against each other."
lead: "The exemplars, cohorts and descriptions of the package are compared with each other: every value matches."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 3
draft: false
images: []
url: "docs/tech-specs/ordinances/data-check"
toc: true
---

Checked on 4 December 2026, on the text sources of version 3.3.1. The ordinance data is the same in 4.0.0.

## Results

| Check | Result |
| --- | --- |
| Cohorts against Overhaul exemplars | match: every cohort holds the same values as the exemplar it patches |
| Enactment and repeal costs in the descriptions | match, all 20 ordinances |
| Monthly costs in the descriptions | match, all 20 ordinances |
| Effects in the descriptions | match: every effect of the exemplars is in the description, with the same value |
| Value scales | multipliers and percentages are consistent across ordinances |
| Duplicate TGIs | none |

## How to repeat the check

1. Read each ordinance exemplar of `CAM_Maxis_Ordinance_Overhaul_Mod` and `CAM_Ordinance`, and the cohort that targets it (**Exemplar Patch Targets**).
2. Compare every property of the cohort with the exemplar.
3. Follow **Description Key** to the LTEXT and compare the costs and every effect listed there with the properties: Enactment Income and Retractment Income with the enactment and repeal costs, Monthly Constant Income and Monthly Income Factor with the monthly cost, and each effect with its property.
4. Check that multipliers stay around 1 and percentages around 100 (see [Properties](/docs/tech-specs/ordinances/ordinance-data/#properties)).

## Notes

The conditions in some descriptions (a park, a police station, a landfill and a gas power plant, a recycling center, no nuclear plants) are not properties of these exemplars: the package does not change them.

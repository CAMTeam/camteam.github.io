---
title : "Education Data"
description: "The education properties of the CAM residential simulators, the Education Realism Mod files they come from, and the check of both against New_Properties.xml."
lead: "The residential simulator of the three controllers is the Education Realism Mod (ERM) simulator with 80% of education kept: the CAM Controller uses the CAM 2.1 compatible file, CAM-SPAM and CAM-Vanilla the plain one. This page lists the values and how they were checked."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 4
draft: false
images: []
url: "docs/tech-specs/rci-controllers/education-data"
toc: true
---

## Sources

| File | Content |
| --- | --- |
| `Residential simulator (0xE7E2C2DB-0x69189C84).txt` in each controller folder of the [controllers repository](https://github.com/CAMTeam/Colossus_Addon_Mod_RCI_Controllers) | the residential simulator, exemplar `0x6534284A-0xE7E2C2DB-0x69189C84`, 55 properties |
| Education Realism Mod (ERM) beta, by xBlaze89x, August 2023: `Residential Simulator/ERM_Residential Simulator_20.dat`, `_40`, `_60`, `_80` | the same exemplar, four values of EQ reset percent |
| ERM: `Residential Simulator/Cam_2_1 compatible/ERM_Residential Simulator_20_Cam2_1.dat` ... `_80_Cam2_1.dat` | the same, keeping the CAM 2.1 life expectancy to workforce curve |
| ERM: `ERM_Base_Buildings.dat` | seven Maxis civic building exemplars, group `0x07BDDF1C` |
| [New_Properties.xml (CAM Version)](/docs/tech-specs/new-properties/) `90ceac0` | the education categories of PIM-X |

The ERM files are QFS-compressed binary exemplars; they were decoded and compared property by property with the text exemplars of the controllers.

## Residential simulator: education properties

| Property | ID | Base game | ERM | CAM / CAM-SPAM / CAM-Vanilla |
| --- | --- | --- | --- | --- |
| EQ Decay (per month) | `0xC929C433` | 0.2 | 0.1 | 0.1 |
| Average Age reset value | `0xCA027307` | 40 | 25 | 25 |
| EQ reset percent | `0xCA027325` | 80 | 20 / 40 / 60 / 80 | 80 |
| Low / Medium / High Wealth EQ | `0xC929CC58` / `0x0929CC65` / `0x2929CC6B` | 20 / 40 / 60 | 20 / 40 / 60 | 20 / 40 / 60 |
| Low / Medium / High Wealth Average Age | `0xC929C652` / `0x0929CC30` / `0x0929CC36` | 25 / 30 / 35 | 25 / 30 / 35 | 25 / 30 / 35 |
| Maximum EQ Boost | `0x4AA84161` | | 1.3 | 1.3 |
| School Capacity Chunk Size | `0xEC43826B` | | 500, 750, 1000, 1000, 10000, 300, 1200 | same |
| School Funding to Coverage / to Efficiency Curve | `0xEA53B30F` / `0x691894C6` | | 0 → 50, 100 → 100, 120 → 110 / 0 → 0, 100 → 100, 120 → 110 | same |
| Avg. Age to 1-10 ... 81-90 Age Group | `0xEA540621` ... `0xEA540629` | | the age pyramid for each average age 20 - 60 | same |

The base-game values are those given in the ERM study. The CAM 2.1 manual changed the starting EQ to 10 / 15 / 20; neither the ERM CAM 2.1 compatible files nor the current controllers keep that change.

## Result of the check

The 55 properties of the eight ERM simulators and of the three controllers were compared. Only two properties differ:

| Property | ERM plain | ERM `Cam2_1` | CAM Controller | CAM-SPAM | CAM-Vanilla |
| --- | --- | --- | --- | --- | --- |
| EQ reset percent `0xCA027325` | 20 / 40 / 60 / 80 | 20 / 40 / 60 / 80 | 80 | 80 | 80 |
| Life Expectancy to Workforce % Curve `0x4941A92B` | 50 → 40, 100 → 60 | 50 → 50, 100 → 75 | 50 → 50, 100 → 75 | 50 → 40, 100 → 60 | 50 → 40, 100 → 60 |

So:

- the CAM Controller simulator is identical, value for value, to `ERM_Residential Simulator_80_Cam2_1.dat`;
- the CAM-SPAM and CAM-Vanilla simulators are identical to `ERM_Residential Simulator_80.dat`;
- the other six ERM files differ from the matching controller only in EQ reset percent, so a player can load one of them after the controller to choose another reset value (see [Education](/docs/feature-guides/rci-controllers/education/#the-80-variant-and-the-alternatives)).

The controllers do not include `ERM_Base_Buildings.dat`, and the [controllers README](https://github.com/CAMTeam/Colossus_Addon_Mod_RCI_Controllers) does not mention ERM or credit its author.

## ERM buildings

`ERM_Base_Buildings.dat` overrides seven Maxis exemplars (type `0x6534284A`, group `0x07BDDF1C`). Effectiveness is the `School Effectiveness vs. Average Age` curve (`0xC9299662`) at ages 20, 30 ... 80.

| Exemplar (instance) | EQ boost | Effectiveness | Radius | Students | Monthly cost | Plop cost |
| --- | --- | --- | --- | --- | --- | --- |
| K-8 Small School `0x03140000` | 8.5 | 5, 5, 1.1, 0, 0, 0, 0 | 384 | 500 | 300 + 100 | 300 |
| Larger Elementary `0x03850000` | 8.5 | 5, 5, 1.1, 0, 0, 0, 0 | 680 | 3,000 | 1,500 + 500 | 2,100 |
| 9-12 School `0x03170000` | 8 | 0, 2.5, 5, 0.5, 0, 0, 0 | 512 | 750 | 650 + 100 | 1,050 |
| Large High School `0x03890000` | 8 | 0, 2.5, 5, 0.5, 0, 0, 0 | 820 | 4,500 | 3,250 + 500 | 7,350 |
| City College `0x031C0000` | 8 | 0, 0.5, 1.5, 5, 2.5, 0.5, 0 | 5,800 | 7,000 | 1,000 | 3,000 |
| Small Library `0x03190000` | 0.1 | 15, 15, 15, 60, 60, 30, 15 | 512 | 30,000 | 250 | 1,000 |
| Museum `0x031D0000` | 1 | 1, 1, 1, 1, 2, 3.5, 3.5 | 5,800 | 7,000 | 250 | 1,500 |

Properties: EQ boost `0xA92AE446`, radius `0x691B42B3` (metres), students `0x8922041B`, monthly cost `0xEA54D286` (Budget Item: Cost, one value per budget line), plop cost `0x49CAC341`. The exemplar names are `CV28x28_K-8SmallSchool_0314`, `CV48x48_larger_elementary_school_0385`, `CV56x28_9-12LargeSchool_0317`, `CV67x95_large-high-school_0389`, `CV44x44_CityCollege_031C`, `CV10x24_SmallLibrary_0319` and `CV24x22_ScienceHistoryArtMuseum_031D`.

The library also has Park Effect `0x27812850` = 60 over 30 tiles and Landmark Effect `0x2781284F` = 20 over 15 tiles; the museum 25 over 25 and 60 over 15. All seven keep `School Population vs. Distance` (`0xE921A936`) at 0 → 100, 100 → 100.

Every value matches the tables of the ERM study, including the museum change announced with the release (radius and capacity of the college).

The base-game values, from the study:

| Building | EQ boost | Effectiveness | Radius | Students | Monthly cost |
| --- | --- | --- | --- | --- | --- |
| Elementary school | 24 | 5, 5, 0.5, 0, 0, 0, 0 | 384 | 500 | 300 |
| High school | 24 | 0, 0.5, 5, 2.5, 0, 0, 0 | 512 | 750 | 650 |
| City college | 24 | 0, 0.5, 1.5, 5, 2.5, 0.5, 0 | 5,800 | 7,000 | 1,000 |
| Library | 0.3 | 30, 30, 30, 30, 30, 25, 20 | 512 | 30,000 | 250 |
| Museum | 40 | 0.3, 0.3, 0.3, 0.3, 0.75, 1.5, 3 | 5,800 | 900 | 450 |
| Private school (reward) | 30 | 5, 5, 5, 2.5, 0, 0, 0 | 512 | 1,000 | 0 |

ERM does not override the private school, the university, the main library, the major art museum or the opera house.

## New_Properties.xml (CAM Version)

The education categories of New_Properties.xml give custom buildings the ERM **boosts**, but keep the base-game **effectiveness curves**, and the museum keeps both its base-game boost and curve:

| Category | EQ boost | Effectiveness in New_Properties.xml | Effectiveness in ERM | Result |
| --- | --- | --- | --- | --- |
| Elementary | 8.5 | 5, 5, **0.5**, 0, 0, 0, 0 | 5, 5, 1.1, 0, 0, 0, 0 | age 40: 4.25 instead of 9.35 |
| High School | 8 | 0, **0.5**, 5, **2.5**, 0, 0, 0 | 0, 2.5, 5, 0.5, 0, 0, 0 | 0, 4, 40, 20 instead of 0, 20, 40, 4: education comes ten years later |
| Private School | 8 | 0, 0.5, 5, 2.5, 0, 0, 0 | (not in ERM) | a high school |
| College | 8 | 0, 0.5, 1.5, 5, 2.5, 0.5, 0 | same | matches |
| Library | 0.1 | **30, 30, 30, 30, 30, 25, 20** | 15, 15, 15, 60, 60, 30, 15 | 3 at every age instead of 1.5 (20 - 40) and 6 (50 - 60) |
| Museum | **40** | **0, 0.3, 0.3, 0.3, 0.75, 1.5, 3** | boost 1: 1, 1, 1, 1, 2, 3.5, 3.5 | base-game strength: 12 to 120 per bracket instead of 1 to 3.5 |
| Opera | 2.4 | 20 → 0, 40 → 0, 50 → 0, 80 → 5 | (not in ERM) | |

From age 30 a custom museum made with PIM-X is therefore 12 to 34 times stronger than the ERM Maxis museum, the problem ERM was made to fix, and custom high schools and libraries behave differently from the Maxis ones they replace.

**Suggested fix:** copy the ERM curves into the Elementary, High School, Library and Museum categories, and the ERM museum boost (1). For the private school, Kel9509 proposed in the ERM thread (June 2026) a boost of 9 with the effectiveness 5, 5, 5, 2.5, 0, 0, 0 (elementary to junior college), and Ulisse Wolf agreed on the boost of 9; the file still has 8 and the high-school curve.

## Method

The `.dat` files were read with a DBPF reader with QFS decompression and the binary exemplars decoded property by property (type codes `0x0100` ... `0x0C00`, single or repeated values). Property names come from New_Properties.xml. Floats were compared rounded to four decimals; strings and booleans exactly.

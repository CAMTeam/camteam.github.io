---
title : "Education Data"
description: "The education properties of the CAM residential simulators and the education values of New_Properties.xml."
lead: "The three controllers share the same education settings in their residential simulator; only the life expectancy to workforce curve differs between CAM and the other two. New_Properties.xml gives custom education buildings the boosts and effectiveness curves these settings are balanced for."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 4
draft: false
images: []
url: "docs/tech-specs/rci-controllers/education-data"
toc: true
---

## Residential simulator

Exemplar `0x6534284A-0xE7E2C2DB-0x69189C84`, 55 properties, file `Residential simulator (0xE7E2C2DB-0x69189C84).txt` in each controller folder of the [controllers repository](https://github.com/CAMTeam/Colossus_Addon_Mod_RCI_Controllers).

| Property | ID | Base game | CAM / CAM-SPAM / CAM-Vanilla |
| --- | --- | --- | --- |
| EQ Decay (per month) | `0xC929C433` | 0.2 | 0.1 |
| Average Age reset value | `0xCA027307` | 40 | 25 |
| EQ reset percent | `0xCA027325` | 80 | 80 |
| Low / Medium / High Wealth EQ | `0xC929CC58` / `0x0929CC65` / `0x2929CC6B` | 20 / 40 / 60 | 20 / 40 / 60 |
| Low / Medium / High Wealth Average Age | `0xC929C652` / `0x0929CC30` / `0x0929CC36` | 25 / 30 / 35 | 25 / 30 / 35 |
| Maximum EQ Boost | `0x4AA84161` | | 1.3 |
| School Capacity Chunk Size | `0xEC43826B` | | 500, 750, 1000, 1000, 10000, 300, 1200 |
| School Funding to Coverage / to Efficiency Curve | `0xEA53B30F` / `0x691894C6` | | 0 → 50, 100 → 100, 120 → 110 / 0 → 0, 100 → 100, 120 → 110 |
| Avg. Age to 1-10 ... 81-90 Age Group | `0xEA540621` ... `0xEA540629` | | the age pyramid for each average age 20 - 60 |

The 55 properties are identical in the three controllers except one:

| Property | CAM Controller | CAM-SPAM | CAM-Vanilla |
| --- | --- | --- | --- |
| Life Expectancy to Workforce % Curve `0x4941A92B` | 50 → 50, 100 → 75 | 50 → 40, 100 → 60 | 50 → 40, 100 → 60 |

The CAM 2.1 manual changed the starting EQ to 10 / 15 / 20; the current controllers use the base-game 20 / 40 / 60.

## Education buildings

Effectiveness is the `School Effectiveness vs. Average Age` curve (`0xC9299662`) at ages 20, 30 ... 80; EQ boost is `0xA92AE446`.

| Building | Base game: EQ boost | Base game: effectiveness | CAM: EQ boost | CAM: effectiveness |
| --- | --- | --- | --- | --- |
| Elementary school | 24 | 5, 5, 0.5, 0, 0, 0, 0 | 8.5 | 5, 5, 1.1, 0, 0, 0, 0 |
| High school | 24 | 0, 0.5, 5, 2.5, 0, 0, 0 | 8 | 0, 2.5, 5, 0.5, 0, 0, 0 |
| Private school | 30 | 5, 5, 5, 2.5, 0, 0, 0 | 9 | 5, 5, 5, 2.5, 0, 0, 0 |
| City college | 24 | 0, 0.5, 1.5, 5, 2.5, 0.5, 0 | 8 | 0, 0.5, 1.5, 5, 2.5, 0.5, 0 |
| Library | 0.3 | 30, 30, 30, 30, 30, 25, 20 | 0.1 | 15, 15, 15, 60, 60, 30, 15 |
| Museum | 40 | 0.3, 0.3, 0.3, 0.3, 0.75, 1.5, 3 | 1 | 1, 1, 1, 1, 2, 3.5, 3.5 |

The CAM values of the Maxis buildings:

| Building (instance, group `0x07BDDF1C`) | Radius `0x691B42B3` | Students `0x8922041B` | Monthly cost `0xEA54D286` | Plop cost `0x49CAC341` |
| --- | --- | --- | --- | --- |
| K-8 Small School `0x03140000` | 384 | 500 | 300 + 100 | 300 |
| Larger Elementary `0x03850000` | 680 | 3,000 | 1,500 + 500 | 2,100 |
| 9-12 School `0x03170000` | 512 | 750 | 650 + 100 | 1,050 |
| Large High School `0x03890000` | 820 | 4,500 | 3,250 + 500 | 7,350 |
| City College `0x031C0000` | 5,800 | 7,000 | 1,000 | 3,000 |
| Small Library `0x03190000` | 512 | 30,000 | 250 | 1,000 |
| Museum `0x031D0000` | 5,800 | 7,000 | 250 | 1,500 |

The library has Park Effect `0x27812850` = 60 over 30 tiles and Landmark Effect `0x2781284F` = 20 over 15 tiles; the museum 25 over 25 and 60 over 15. All keep `School Population vs. Distance` (`0xE921A936`) at 0 → 100, 100 → 100.

## New_Properties.xml (CAM Version)

From the 2026-12-04 version, the education categories of [New_Properties.xml](/docs/tech-specs/new-properties/) use the CAM boosts and effectiveness curves of the table above for Elementary, High School, Private School, College, Library and Museum. The Opera category keeps EQ boost 2.4 with effectiveness 20 → 0, 40 → 0, 50 → 0, 80 → 5. Radius, capacity and costs come from the generators described in the [Balance model](/docs/tech-specs/new-properties/balance-model/).

Lots made with an earlier version keep their old values until they are rebuilt in PIM-X (see [New_Properties.xml version history](/docs/reference/new-properties-version-history/)).

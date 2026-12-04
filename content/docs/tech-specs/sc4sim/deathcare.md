---
title : "Deathcare"
description: "Properties, recognition, authoring rules and monthly cycle of cemeteries and crematoria."
lead: "Cemeteries and crematoria collect the dead of the neighbourhoods around them, with SimCity 4's own service model: a radius and a capacity, like schools and hospitals. Deathcare is part of the Afterlife module and is on by default (DEATHCARE=1 in [Afterlife])."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 6
draft: false
images: []
url: "docs/tech-specs/sc4sim/deathcare"
toc: true
---

## 6.1 Building properties

| Property | ID | Type | Meaning |
| --- | --- | --- | --- |
| SC4SIM Deathcare Type | `0x5C4DD001` | Uint32 | 0 none, 1 cemetery, 2 crematorium. |
| SC4SIM Deathcare Capacity | `0x5C4DD002` | Uint32 | Cemetery: graves. Crematorium: bodies per month. |
| SC4SIM Deathcare Radius | `0x5C4DD003` | Float32 | Service radius in metres (default 1024). |

## 6.2 How a building is recognised

| Building | Recognised by | Without the capacity property | Without the radius |
| --- | --- | --- | --- |
| Cemetery | `0x5C4DD001` = 1, or occupant group `0x5C4DD101` (Cemetery, SC4SIM Deathcare) or `0x1700` (Maxis Building: Cemetery) | `DEATHCARE_GRAVES_PER_CELL` (40) graves per lot cell | `DEATHCARE_RADIUS` (1024 m) |
| Crematorium | `0x5C4DD001` = 2, or occupant group `0x5C4DD100` | `DEATHCARE_CREMATION_PER_MONTH` (50) | as above |

## 6.3 Authoring rules

- Use the generators of [New_Properties.xml (CAM Version)](/docs/tech-specs/new-properties/) under **Hospital: Cemetery (SC4SIM Deathcare)** and **Crematorium (SC4SIM Deathcare)**. They fill the properties from the lot size, add the budget line and the submenu.
- **Must not** give a deathcare building the Health occupant group `0x1507`: the residential simulator counts every `0x1507` building as a hospital.
- Deathcare buildings have no Reward group (`0x150B`). They appear only through the Submenus DLL: Cemeteries `0x5C4DD200`, Crematoria `0x5C4DD201`, in the Health menu.
- Monthly costs go to the Deathcare budget department `0x5C4DD400` (lines `0x5C4DD401` cemeteries, `0x5C4DD402` crematoria), which needs the Custom Budget Departments DLL.
- Hearses are cosmetic: `deathcare_hearses.lua` (Lua `0xCA63E2A3` / `0x4A5E8F3F` / `0x8C4DD500`) sends the game's hearse automata out of buildings of groups `0x5C4DD100` and `0x5C4DD101`.

## 6.4 Example: a 4 x 4 cemetery

What the generator Cemetery (SC4SIM Deathcare) writes for a cemetery on a 4 x 4 lot (16 cells). The formulas are those of `new_properties.xml`; the comments show the result.

```text
0x5C4DD001 SC4SIM Deathcare Type      = 1           ; cemetery
0x5C4DD002 SC4SIM Deathcare Capacity  = 640         ; 40 graves x 16 cells
0x5C4DD003 SC4SIM Deathcare Radius    = 1024.0      ; 768 + 64 x int(sqrt(16)) metres
0x4AA60EBC Catalog Capacity           = 640         ; shown in the catalog: graves
0xAA1DD396 OccupantGroups             = 0x5C4DD101  ; Cemetery (SC4SIM Deathcare), not 0x1507
0xAA1DD399 Building Submenus          = 0x5C4DD200  ; Health > Cemeteries
0x2A499F85 Query exemplar GUID        = 0xCA8B96C2  ; cemetery query with the deathcare rows
0x6AD54804 Catalog Monthly Cost       = 50          ; 10 x int(1 + 16 / 4)
0xEA54D283 Budget Item: Department    = 0x5C4DD400  ; Deathcare
0xEA54D284 Budget Item: Line          = 0x5C4DD401  ; cemeteries
0xEA54D286 Budget Item: Cost          = 50
0x27812851 Pollution at center        = -16, 3, 1, 0 ; air, water, garbage, radiation
0x091B42A2, 0x2921A9CC, 0x69220415 removed           ; hospital properties: not a hospital
```

- The cemetery is recognised by its Deathcare Type. The occupant group `0x5C4DD101` also identifies it and drives the hearses; the Health group `0x1507` must not be present.
- The negative air pollution makes the cemetery a small green area, as in the base game.
- A crematorium on the same lot would get 2 as type, `25 x (1 + int(16 / 4))` = 125 bodies per month, a radius of 1024 + 64 x 4 = 1280 m, occupant group `0x5C4DD100` and submenu `0x5C4DD201`.
- Change the capacity or the radius only through the generator formulas, so that cost and capacity stay proportional.

## 6.5 Monthly cycle and effects

- The dead of each tract go first to the nearest crematorium in range with room left this month, then to the nearest cemetery in range with free graves. The rest stays uncollected, at most `DEATHCARE_MAX_UNCOLLECTED_SHARE` (10%) of the tract's residents.
- A cemetery that reaches `DEATHCARE_EMPTY_THRESHOLD` (80%) is emptied by the crematoria in range. The dead of a demolished cemetery are relocated the next month.
- Uncollected dead lower the tract's health quotient and, with `DEATHCARE_AURA=1`, give a negative transient aura of 4 per 1% uncollected, at most 60 on the -127..127 scale. The Deathcare data view shows it ([Data views](/docs/tech-specs/sc4sim/data-views/)).
- Notices are advice of the Health and Education advisor ([Deathcare advice](/docs/tech-specs/sc4sim/advisors-rewards-and-advice/#83-deathcare-advice)), at most once a year each.

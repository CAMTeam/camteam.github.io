---
title : "SC4SIM Features"
description: "What the CAM Version adds for the SC4SIM systems: deathcare, the Manufacturing zone and mixed-use growables."
lead: "The CAM Version defines the properties, occupant groups, submenus and generators that the SC4SIM systems read."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 3
draft: false
images: []
url: "docs/tech-specs/new-properties/sc4sim-features"
toc: true
---

| Feature | What the XML adds | Needs |
| --- | --- | --- |
| Deathcare | Properties Deathcare Type, Capacity and Radius (`0x5C4DD001` - `0x5C4DD003`); occupant groups Crematorium (`0x5C4DD100`) and Cemetery (`0x5C4DD101`); Cemeteries (`0x5C4DD200`) and Crematoria (`0x5C4DD201`) submenus under Health; Cemetery and Crematorium generators under Hospital. The Reward Cemetery generator is unchanged. | SC4SIM.dll 1.9.4 or later |
| Manufacturing zone | Zone `0x0D` of LotConfigPropertyZoneTypes is shown as *I - Manufacturing* instead of Spaceport. | SC4SIM ManufacturingZone |
| Mixed-use growables | A Mixed-Use (R-C-I) category with residential, commercial and industrial generators, each also W2W. | SC4SIM MixedOccupancy, SC4QueryUIHooks.dll |
| Casino specialization | The **Specialization: Gambling > Casino** generator. | Legalize Gambling Ordinance Upgrade, Custom Budget Departments |
| Power | ExtendedPowerType, MWh and KVA Rating, NEON occupant groups, load class and NEON submenus on every power generator. | NEON, SC4NEON.dll |

What each system expects from a lot is in the SC4SIM Tech Specs: [Deathcare](/docs/tech-specs/sc4sim/deathcare/), [Manufacturing (I-M) zone](/docs/tech-specs/sc4sim/manufacturing-zone/), [Mixed occupancy](/docs/tech-specs/sc4sim/mixed-occupancy/), [Casino specialization](/docs/tech-specs/sc4sim/building-content-with-pim-x/#35-casino-specialization).

## Deathcare generators

| Generator | Writes |
| --- | --- |
| Cemetery (SC4SIM Deathcare) | Type 1; capacity 40 graves per lot cell; radius `768 + 64 × int(sqrt(cells))` m; occupant group `0x5C4DD101`; submenu `0x5C4DD200`; monthly cost `10 × int(1 + cells / 4)`; plop cost `PaybackCivic` months; budget line `0x5C4DD400` / `0x5C4DD401`; negative air pollution (a small green area). |
| Crematorium (SC4SIM Deathcare) | Type 2; `25 × (1 + int(cells / 4))` bodies a month; radius `1024 + 64 × int(sqrt(cells))` m; occupant group `0x5C4DD100`; submenu `0x5C4DD201`; budget line `0x5C4DD400` / `0x5C4DD402`. |

For a 4 x 4 lot: cemetery 640 graves, 1,024 m, 50 a month, 1,500 to build; crematorium 125 bodies a month, 1,280 m, 120 a month, 3,600 to build. Both remove the hospital properties and never carry the Health group `0x1507`. A full example is in [Example: a 4 x 4 cemetery](/docs/tech-specs/sc4sim/deathcare/#64-example-a-4-x-4-cemetery).

## Mixed-use growables

- **Mixed-Use Residential**: homes above shops (R/CS $, $$, $$$), Live-Work (R/I-m $$) and Farmstead (R/I-a $).
- **Mixed-Use Commercial**: shops with apartments (CS/R $, $$, $$$) and offices with apartments (CO/R $$, $$$).
- **Mixed-Use Industrial**: Farm with Farmhouse (I-a/R $), Farm with Farmhouse and Farm Shop (I-a/R/CS $), Workshop with Flats (I-m/R $$) and Tech Campus (I-ht/R $$$).

Every generator also has a W2W version, sets *Allow Joint Occupancy* = true and gives the secondary uses the building's own wealth, the only wealth the game fills (see the [wealth rule](/docs/tech-specs/sc4sim/mixed-occupancy/#42-wealth-rule)). The query exemplars point to the mixed-use queries of CAM's `CAM_UI.dat` (`0x5C4DE200` - `0x5C4DE20B`), which add rows with the occupancy and capacity of the secondary uses.

| Occupant group | ID |
| --- | --- |
| Building: Mixed-Use (R-C-I), every mixed-use building | `0x5C4DE000` |
| Mixed-Use Residential, Commercial, Industrial | `0x5C4DE010`, `0x5C4DE020`, `0x5C4DE030` |
| One per generator | `0x5C4DE011` - `0x5C4DE015`, `0x5C4DE021` - `0x5C4DE025`, `0x5C4DE031` - `0x5C4DE034` |

These groups come next to the usual R, C and I groups of each use.

---
title : "Cheats"
description: "Every cheat code of SC4SIM."
lead: "Open the cheat box with Ctrl+X and type one of the codes below."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 1
draft: false
images: []
url: "docs/reference/cheats"
toc: true
---

## Player cheats

| Cheat | Effect |
| --- | --- |
| `IMZone` | Dense Industrial tool paints the Manufacturing zone (type again to stop). |
| `IMZoneConvert` | Empty dense industrial cells become Manufacturing zone. |
| `IMZoneRevert` | Empty Manufacturing cells become dense industrial zone. |
| `ScanPumps` | Checks every fresh and salt water pump and reports the ones that produce nothing. |
| `FundingReset [percent]` | Sets every funding slider to 100% (or the percentage you type). |
| `RemovePhantomBudgetItems <category> [all]` | Removes budget items of buildings that no longer exist (Fire, Police, Jail, Power, Education, Health); with `all`, the whole category. |
| `keepwires` | On/off: power lines stay in place when you zone over them or a building grows under them. |

## Diagnostic cheats (for modders)

These cheats are registered only with `DebugCheats=true` in the `[SC4SIM]` section of `SC4SIM.ini`.

| Cheat | Effect |
| --- | --- |
| `MixedOccupancy` | Lists every mixed lot in `SC4SIM.log` and flags secondary types with the wrong wealth. |
| `IMZoneInfo` | Writes the status and counters of the Manufacturing zone to the log. |
| `FundingResync` | Resynchronises the department budgets with the buildings' current costs. |
| `LogIndustrialDemandValues` | Writes the industrial demand values to the log. |

See [Testing and diagnostics](/docs/tech-specs/sc4sim/testing-and-troubleshooting/) in the Tech Specs.

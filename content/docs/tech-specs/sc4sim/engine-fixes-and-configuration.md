---
title : "Engine Fixes and Configuration"
description: "Engine fixes a modder can rely on, and the sections of SC4SIM.ini relevant to content."
lead: "What the engine fixes change for content, and which settings of SC4SIM.ini matter to plugin authors."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 13
draft: false
images: []
url: "docs/tech-specs/sc4sim/engine-fixes-and-configuration"
toc: true
---

## Engine fixes that affect content

| Fix | What a modder can rely on |
| --- | --- |
| Trip capacity by wealth (`TripCapacityWealthFix`) | The $$ and $$$ jobs of a building are written even when they are within 10% of its $ jobs: high-tech industry, clinics, power plants and mixed lots get their $$$ commuters. No data workaround is needed, and none should be shipped. |
| Phantom funding sliders (`FundingSliderFix`) | A mod may change the monthly cost of civic buildings already in a city: department budgets resync full funding every month, and the sliders no longer jump to 0% or 120%. |
| Phantom budget items (`RemovePhantomBudgetItems`) | Players can remove budget lines of buildings whose plugin was uninstalled with the `RemovePhantomBudgetItems [all]` cheat. |
| Port upgrades (`PortUpgradeFix`) | A staged seaport (BSC Functional Seaports) keeps its industrial cap relief across upgrades: the old stage's effects are removed with its own values, and the new stage's are added at once, at the old stage's utilisation. |
| Seaport demand cap (`SeaportDemandCapFix`) | Industrial cap relief from seaport trips uses the industrial factor (default 20 per trip instead of 2). If a plugin already swaps the two factors in the demand simulator exemplar, SC4SIM does not change the code, because both corrections would cancel out. Balance seaport lots for the fixed formula. |

The player-side description of each fix is in [Game fixes](/docs/feature-guides/sc4sim/game-fixes/).

## Configuration reference

Players configure SC4SIM in `SC4SIM.ini`, next to the DLL. **A plugin must not ship its own `SC4SIM.ini`:** it would replace the player's settings. Document the settings your content needs instead.

| Section | Keys relevant to content |
| --- | --- |
| `[SC4SIM]` | `DebugCheats`: registers the diagnostic cheats. |
| `[MixedOccupancy]` | `Enabled`, `MixedTraffic`, `DebugLog`. |
| `[ManufacturingZone]` | `Enabled`, `ZoneSlot` (13 or 10), `ZoneTexture`, `Cursor`, `ZoneName`. |
| `[Afterlife]` | `Enabled`, balance constants, `DEATHCARE*` keys (capacities, radius, thresholds, effects, aura). |
| `[PowerGraph]`, `[WaterGraph]`, `[CrimeGraph]`, `[FireGraph]`, `[HealthGraph]`, `[PopulationGraph]`, `[EducationGraph]`, `[EconomyGraph]`, `[TransportGraph]` | `Enabled`: monthly recording of the history types. |
| `[GraphWindow]` | `Enabled`, `LegendExtraWidth` (0 - 200). |
| `[GameFixes]` | One switch per fix above. |
| `[UnderfundedNotices]` | `Preset` and one priority per FUN notice. |
| `[SC4PowerPoleCustomization]` | `Enabled`, `CrossZones`, `DezoneUnderPoles`, `DezoneFieldCells`, `MaxPointsPerDirection`, `DebugLog`; `[PowerPoles.<Name>]` styles. |

How players edit the file is explained in [Editing SC4SIM.ini](/docs/reference/sc4sim-ini/).

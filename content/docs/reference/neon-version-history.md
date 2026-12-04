---
title : "NEON Version History"
description: "Changes of SC4NEON.dll and of the NEON Lua."
lead: "What changed in each version of SC4NEON.dll and of the NEON Lua."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 5
draft: false
images: []
url: "docs/reference/neon-version-history"
toc: true
---

## SC4NEON.dll 0.3.4 (25 October 2026)

- The conditions of the Maxis power plants (coal, gas, wind, oil, fission, fusion, solar, waste to energy) are the original NEON ones again.
- **CAM Electric Generator** (`55FDAF8F` / `561E640A`, `CAM_Maxis_Building_Extended.dat`): a NEON natural gas generator, peak, 800 MWh / 2,000 kVA, legacy group `BB350101` (gas generators #2), always available.

## NEON Lua (25 October 2026)

- The 69 NEON rewards are delivered by the **Utilities advisor** instead of the City Planner, through `create_reward_utilities` (as Maxis's `create_reward_cityplanning`, with the Utilities advice type). NEON defines it only if no other mod (SC4SIM) does.

## 0.3.3

- A building without NEON groups counts as an unsupported power plant only if it also has a Maxis power plant type (`0x27812853`): parks and landmarks with 1 MWh of power produced no longer appear in the power company office. The log writes "large/small" only for power plants.

## 0.3.2

- Every 10 game seconds (at the first `neon.update`) the DLL rechecks the buildings of the city and corrects the counts if it missed an "occupant inserted/removed" message (logged as "Resync").
- The infrastructure capacity used by the grid limits is no longer enlarged when the game produces more power than the plants NEON counts.

## 0.3.0: rewards and balance

- The Maxis power plants (`CAM_Power_Garbage_Buildings.dat`) come first, because not every player installs third-party lots.
- **Values from the installed lots.** When a city opens, the DLL writes into `kva_rating` / `mwh_rating` the average kVA and MWh of the installed lots of each group, then those of the lots in the city. `neon.installed(group)` tells whether a lot of that group is in Plugins.
- **Required dependencies.** Transformers, distribution substations and transmission stations are required: the DLL counts the installed lots of each type and, if one is missing, logs an error and the advisor warns the player (`NEON_MISSING_DEPENDENCIES`). The **2x2 Maxis Power Substation** (`88630077`, 10 MVA) is included as a transmission station.
- Reward fixes:

| Reward | Before | Now |
| --- | --- | --- |
| PEG GeoThermal 10 MW | read the non-existent group `BB350063` (0 kVA) | `BB350071` (15,000 kVA) |
| SM2 Geothermal | free base room 4,600 MWh | 25,000 MWh (its own production) |
| SM2 Sim Gideon NG | `game.g_power_consumed` | `MWH_DEMAND_TOTAL`, like the others |
| Tesla Powerpack XS / SM / MD / LG | 15 / 30 / 76 / 300 MWh of I+B generation | 1,500 / 3,000 / 7,000 / 28,000 (about MW × 750, the game's scale) |
| Distribution substations 1 / 2 / 7 / 10 / 15 / 25 MVA | demand 2,000 / 5,000 / 2,500 / 10,000 / 15,000 / 25,000 MWh | kVA / 2.5: 400 / 800 / 2,800 / 4,000 / 6,000 / 10,000 |
| Transmission stations 20 / 35 / 60 / 60S / 90 / 120 MVA | 3,000 / 10,000 / 30,000 / 30,000 / 50,000 / 70,000 MWh | half of kVA / 2.5: 4,000 / 7,000 / 12,000 / 12,000 / 18,000 / 24,000 |

- `kva_rating` / `mwh_rating` aligned with the 2.5 × MWh rule for the verified lots: SM2 Geothermal 62,500 / 25,000, PEG GeoThermal 15,000, PEG GeoThermal Small 5,500, SM2 Sim Gideon 73,750 / 29,500, SG Hardun 15,000 / 6,000, Medium Clean Coal 52,500, SM2 GE Solar 6,250 / 2,500, Chicago Union Station 3,125, SM2 panels 100 MWh, SM2 L generator 1,500 MWh.

## 0.2.0: real grid limits

- With `Enabled=1` in `SC4NEON.ini` the power NEON cannot deliver really does not reach the buildings (see [Grid limits and blackouts](/docs/feature-guides/neon/grid-limits-and-blackouts/)).

## 0.1.3

- A building's values (groups, MWh, kVA) come from the exemplar of its type, read at load time, not from the building in the city (used only if SC4ResourceLoadingHooks is missing). The log writes one line per building type counted, with MWh, kVA, class and groups.
- New NEON group `0xBB350079` (Large Fission #2) for BurroDiablo's VVER-1000, counted with the other large fission plants.

## 0.1.2

- The log reports each exemplar once, with the building's groups when there is a problem, and when a city opens writes how many buildings it saw and how many NEON counts.
- Fixed a crash on city load (`ACCESS_VIOLATION` in `NeonDllDirector::AddOccupant`): the groups were read with `cISC4Occupant::GetOccupantGroups`, which fills a `std::set` with the game's Visual C++ 2003 STL. The DLL now reads the OccupantGroups property (`0xAA1DD396`).

## DLL-only Lua

- `NEON_LUA_DLL_ONLY` (2,324 lines instead of 3,509) is the script of NEON V 0.1.2. `kva_rating.ID_BB3501A4` (Maxis gas plant) now reads the kVA property `0xE652E51F` instead of the MWh one. New advisor message when the DLL is missing.

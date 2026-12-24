---
title : "Installing NEON"
linkTitle: "NEON"
description: "Install NEON, the power grid of the Colossus Addon Mod, with SC4NEON.dll and the lots it needs."
lead: "NEON (Nex-gen Energy Operating System) turns power into a real grid: plants, transmission stations, distribution substations and transformers. It is an optional component of CAM, derived from AMPS by RobertaME."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 7
draft: false
images: []
url: "docs/getting-started/installing-neon"
toc: true
amps: true
---

{{< alert context="warning" >}}
**Test version.** SC4NEON.dll 0.3.4 is a source release: its model has been checked against the original Lua outside the game, and in-game testing is the next step. NEON changes deeply how power plants work. Play it in a test region and keep backups of your cities.
{{< /alert >}}

## What you need

| Component | Required | Notes |
| --- | --- | --- |
| SimCity 4 Deluxe / Rush Hour **1.1.641** | yes | Windows. The grid limits stay off on any other version. |
| NEON (Colossus Addon Mod) **V 0.1.2** | yes | The data files: lots, texts and the NEON Lua. Its Lua (`NEON_LUA_DLL_ONLY`) works only with the DLL below. |
| **SC4NEON.dll** 0.3.4 | yes | The grid simulation. [Source and releases](https://github.com/CAMTeam/SC4-Nex-gen-Energy-Operating-System). |
| [sc4-lua-extensions](https://github.com/0xC0000054/sc4-lua-extensions) | yes | Some rating tables still read exemplars from Lua. |
| [SC4ResourceLoadingHooks](https://github.com/0xC0000054/sc4-resource-loading-hooks) | recommended | Lets the DLL check every power plant as it is loaded, and read the values of the lots you installed. |
| [SC4 System Integration Module](/docs/getting-started/installing-sc4sim/) | recommended | Provides the Utilities advisor rewards. NEON defines its own copy if SC4SIM is missing. |

Without SC4NEON.dll the grid stays at zero, the NEON rewards stay locked and the Utilities advisor warns you that the DLL is missing.

## Manual installation

{{< manual-install >}}

1. Install NEON V 0.1.2 and the [required lots](#required-lots).
2. Copy `SC4NEON.dll` to the top level of your Plugins folder, next to the other DLL mods (`SC4SIM.dll`, `SC4ResourceLoadingHooks.dll`, the Lua extensions).
3. Start the game and open a city in a test region.
4. Close the game and open `SC4NEON.log`, next to the DLL: it reports what was loaded and counted, and lists any required lot type that is missing.
5. The first start creates `SC4NEON.ini` next to the DLL. You do not need to change it (see [Grid limits and blackouts](/docs/feature-guides/neon/grid-limits-and-blackouts/)).

## Required lots

The chain plants → transmission → distribution → transformers is always required: by the rewards and by the grid limits. When a city opens, the DLL counts the installed lots of each type. If a type is missing it writes an error in the log and the Utilities advisor warns you.

| Type | Lots with NEON patches | Download |
| --- | --- | --- |
| Transformers | KK Transformer Lots: 250 kVA, 500 kVA, 1.5 MVA, 3 MVA, 6 MVA | Included in NEON |
| Distribution substations | SM2 HV Transformer (500 kVA) | [Simtropolis](https://community.simtropolis.com/files/file/32790-sm2-hv-transformer/) |
| | DK1 Substation (1 MVA) | [Simtropolis](https://community.simtropolis.com/files/file/22535-dk1-power-plant/) |
| | PEG Power SubStation2 (2 MVA), PEG Power Sub-Station (7 MVA) | [Simtropolis](https://community.simtropolis.com/files/file/21685-peg-power-substations/) |
| | SM2 Main Transformer (3 MVA), SM2 Main Transformer with building (5 MVA) | [Simtropolis](https://community.simtropolis.com/files/file/31369-sm2-main-transformers/) |
| | SM2 Power Transformer 1 and 2 (15 and 25 MVA) | [Simtropolis](https://community.simtropolis.com/files/file/32002-sm2-power-pack/) |
| Transmission stations | **2x2 Maxis Power Substation** (10 MVA), included in NEON. It uses the models and props of Takingyouthere's Transformer Substation, which must be installed; remove that download's own lot (`64A800CD`). | [Transformer Substation](https://community.simtropolis.com/files/file/31217-transformer-substation/) |
| | Homefryes Substation 1 to 4 (20, 35, 90 and 120 MVA) | [Simtropolis](https://community.simtropolis.com/files/file/15877-substation-pack/), or the [KK re-lot](https://community.simtropolis.com/files/file/34272-kk-relot-substation-pack/) |
| | SM2 Power Transformer 3 and SM2 Power Substation (60 MVA, 60 MVA shoreline) | [Simtropolis](https://community.simtropolis.com/files/file/32002-sm2-power-pack/) |

## Optional lots

The Maxis power plants (in `CAM_Power_Garbage_Buildings.dat`) come first, because not every player installs third-party lots. With them, the required lots and a generator you can play a whole city. The lots below add options; each one appears in the menu when its [unlock condition](/docs/feature-guides/neon/power-plants-and-unlocks/) is met.

| Use | Lot | Download |
| --- | --- | --- |
| Power on day one | CAM Electric Generator (natural gas, always available) | Included in CAM |
| | PEG-MTP LT Generator (945 kW diesel) | [Simtropolis](https://community.simtropolis.com/files/file/21103-peg-mtp-ltusa-container-generator/) |
| | Stromgenerator by Andreas Roth (180 kW natural gas) | [Simtropolis](https://community.simtropolis.com/files/file/16141-sfbt-rural-power-supply/) |
| Wind turbines | KK Wind Farm Maintenance Facility (needed to build the Maxis Wind Power Plant) | [Simtropolis](https://community.simtropolis.com/files/file/34196-kk-wind-farm-maintenance-facility/) |
| Solar | SM2 Modular Solar Power Plant (PV panel sets, inverter, step-up transformer) | [Simtropolis](https://community.simtropolis.com/files/file/32484-sm2-modular-solar-power-plant/) |
| | SM2 GE Solar Power Plant (370 kW) | [Simtropolis](https://community.simtropolis.com/files/file/32496-sm2-ge-solar-power-plant/) |
| Storage | SM2 Tesla Power Storage Pack (1.9, 3.7, 9.3 and 37 MWh) | [Simtropolis](https://community.simtropolis.com/files/file/34129-sm2-tesla-power-storage-pack/) |
| Geothermal | PEG-MTP Geothermal (4 MW) | [Simtropolis](https://community.simtropolis.com/files/file/19492-peg-mtp-geothermal-power-plant/) |
| | SM2 Geothermal Power Plant (8 MW) | [Simtropolis](https://community.simtropolis.com/files/file/32918-sm2-geothermal-power-plant/) |
| | PEG GeoThermal Power Plant (10 MW) | [Simtropolis](https://community.simtropolis.com/files/file/19417-peg-geothermal-power-plant/) |
| Coal | Chicago Union Station Power Plant (2 MW) | [Simtropolis](https://community.simtropolis.com/files/file/29172-chicago-union-station-power-plant/) |
| | SG Hardun Coal Power Plant (15 MW clean coal) | [Simtropolis](https://community.simtropolis.com/files/file/15092-hardun-coal-power-plant/) |
| | Medium Clean Coal Power Plant (35 MW) | [Simtropolis](https://community.simtropolis.com/files/file/24759-clean-coal-power-plant/) |
| Natural gas | SM2 Sim Gideon NG Power Plant (34 MW) | [Simtropolis](https://community.simtropolis.com/files/file/34319-sm2-sim-gideon-ng-power-plant/) |
| Fission | BurroDiablo Nuclear Plant (1.2 GW), and the VVER-1000 by BurroDiablo | [Simtropolis](https://community.simtropolis.com/files/file/18848-el-nukeplant-lot/) |
| Power company | KK Power Company buildings, SM2 AMPS office buildings | See [Power company buildings](/docs/feature-guides/neon/power-company-buildings/) |

Power plants without NEON support still work: NEON counts them apart, by their Maxis power plant type, and the power company office shows them as unsupported plants.

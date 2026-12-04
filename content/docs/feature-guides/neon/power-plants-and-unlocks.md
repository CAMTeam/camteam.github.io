---
title : "Power Plants and Unlocks"
description: "How to start a grid, and the condition that unlocks each NEON transformer, substation, station and power plant."
lead: "NEON lots appear in the build menus as rewards of the Utilities advisor. Each one unlocks when its condition is met, and most of them also need room in the part of the grid below them."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 3
draft: false
images: []
url: "docs/feature-guides/neon/power-plants-and-unlocks"
toc: true
amps: true
---

## Starting a grid

1. **Day one: a generator.** Generators need no grid. The CAM Electric Generator is always available; the 180 kW natural gas generator and the 945 kW diesel generator unlock after the first months, while your grid is still small.
2. **Transformers.** Place transformers where people live and work. Their capacity is what lets you build distribution substations.
3. **A distribution substation.** It unlocks the small power plants (1 to 8 MW). When you place your first one, the Utilities advisor explains base, intermediate and peak load.
4. **A transmission station.** It unlocks the large plants (8 MW and more): the Maxis coal, oil, fission and fusion plants among them.
5. **Grow the chain together.** Each new plant needs unused capacity in the step below it: plants need transmission or distribution capacity, substations need transformer capacity, stations need distribution capacity.

The Utilities advisor delivers every NEON reward. If SC4NEON.dll is missing, or a required lot type is not installed, the advisor warns you with an urgent message.

## What "unused capacity" means

| Condition | Meaning |
| --- | --- |
| Unused transformer capacity | The kVA of your transformers not yet used by your distribution substations must be at least the kVA of the new substation. |
| Unused distribution capacity | The kVA of your distribution substations not yet used must be at least the kVA of the new lot (small plant or transmission station). |
| Unused transmission capacity | The kVA of your transmission stations not yet used must be at least the kVA of the new large plant. |

Power demand below is the city's monthly demand plus exports, in MWh.

## Transformers

| Lot | Unlocks when |
| --- | --- |
| 1.5 MVA commercial transformers (7 lots) | Commercial service population of at least 1,000. |
| 3 MVA industrial transformers (6 lots) | Dirty plus manufacturing industry population of at least 1,000. |
| 6 MVA industrial transformers (8 lots) | Dirty plus manufacturing industry population of at least 5,000. |

## Distribution substations

| Lot | Unlocks when |
| --- | --- |
| 500 kVA (SM2 HV Transformer) | Unused transformer capacity. |
| 1 MVA (DK1 Substation) | Unused transformer capacity, R$$ + R$$$ population of 5,000, power demand of 400 MWh. |
| 2 MVA (PEG Power SubStation2) | Unused transformer capacity, R$$$ population of 800, power demand of 800 MWh. |
| 3 MVA (SM2 Main Transformer) | Unused transformer capacity. |
| 5 MVA (SM2 Main Transformer with building) | Unused transformer capacity. |
| 7 MVA (PEG Power Sub-Station) | Unused transformer capacity, R$$ population of 5,000, power demand of 2,800 MWh. |
| 15 MVA (SM2 Power Transformer 1) | Unused transformer capacity, power demand of 6,000 MWh. |
| 25 MVA (SM2 Power Transformer 2) | Unused transformer capacity, power demand of 10,000 MWh. |

## Transmission stations

| Lot | Unlocks when |
| --- | --- |
| 10 MVA (2x2 Maxis Power Substation) | Unused distribution capacity. |
| 20 MVA | Unused distribution capacity, at least 1 large power plant, power demand of 4,000 MWh. |
| 35 MVA | Unused distribution capacity, at least 2 large power plants, power demand of 7,000 MWh. |
| 60 MVA | Unused distribution capacity, at least 3 large power plants, power demand of 12,000 MWh. |
| 60 MVA shoreline | As the 60 MVA station, and at least one bridge in the city. |
| 90 MVA | Unused distribution capacity, at least 4 large power plants, power demand of 18,000 MWh. |
| 120 MVA | Unused distribution capacity, at least 4 large power plants, power demand of 24,000 MWh. |

## Generators

| Lot | Available when |
| --- | --- |
| CAM Electric Generator (natural gas, peak) | Always. |
| 180 kW natural gas generator | From the third month of the first year, while unused distribution capacity is below 1,000 kVA and the residential population is below 10,000. |
| 945 kW diesel generator | From the fourth month of the first year, while unused distribution capacity is at most 1,000 kVA. |

Generators are meant to carry a young city: they stop being offered once your grid can do better.

## Power plants

| Plant | Class | Unlocks when |
| --- | --- | --- |
| 2 MW coal (Chicago Union Station) | Base | Unused distribution capacity. |
| 10 MW coal (Maxis) | Base | Unused transmission capacity. |
| 15 MW clean coal (SG Hardun) | Base | Unused transmission capacity, high-tech population of 4,000, power demand of 10,000 MWh. |
| 35 MW clean coal (Medium Clean Coal) | Base | Unused transmission capacity, high-tech population of 4,000, power demand of 30,000 MWh. |
| 9 MW waste to energy (Maxis) | Base | Unused transmission capacity. |
| 4 MW geothermal (PEG-MTP) | Base | Unused distribution capacity, and room for 2,200 MWh more of base load. |
| 8 MW geothermal (SM2) | Base | Unused transmission capacity, and room for 25,000 MWh more of base load. |
| 10 MW geothermal (PEG) | Base | Unused transmission capacity, and room for 6,000 MWh more of base load. |
| 25 MW fission (Maxis) | Base | Unused transmission capacity, and the Maxis condition: city population and power demand high enough and no Nuclear Free Zone ordinance, or the Maxis mission completed. |
| 1.2 GW fission facility (BurroDiablo) | Base | Unused transmission capacity, and a large fission plant other than the Maxis one already in the city. |
| Fusion (Maxis) | Base | Unused transmission capacity, and high-tech population of 8,000 with power demand of 30,000 MWh, or the Maxis industrial complex mission completed. |
| 1 MW wind turbine (Maxis) | Intermediate | Unused distribution capacity, and a Wind Farm Maintenance Facility for every 25 turbines. |
| 370 kW solar (SM2 GE) | Intermediate | Unused distribution capacity, and at least 128 PV panel sets. |
| 2.5 MW solar thermal (Maxis) | Intermediate | Unused distribution capacity, and the Maxis condition: enough high-wealth residents and a good mayor rating, or the Monorail mission completed. |
| 15 MW oil (Maxis) | Peak | Unused transmission capacity. |
| 6.5 MW natural gas (Maxis) | Peak | Unused distribution capacity, manufacturing plus high-tech population of 6,000, power demand of 7,500 MWh. |
| 34 MW natural gas (SM2 Sim Gideon) | Peak | Unused transmission capacity, manufacturing plus high-tech population of 10,000, power demand of 37,500 MWh. |

## Storage and solar equipment

| Lot | Unlocks when |
| --- | --- |
| 1.9 MWh Tesla Powerpack Station | High-tech population of 1,000, intermediate plus base generation of 1,500 MWh. |
| 3.7 MWh Tesla Powerpack Station | High-tech population of 2,000, intermediate plus base generation of 3,000 MWh. |
| 9.3 MWh Tesla Powerpack Station | High-tech population of 3,000, intermediate plus base generation of 7,000 MWh. |
| 37 MWh Tesla Powerpack Station | High-tech population of 5,000, intermediate plus base generation of 28,000 MWh. |
| 25 kW PV panel set | One inverter for every 16 panel sets. |
| 410 kW inverter | Up to 8 inverters freely; then one step-up transformer for every 8 more. |
| 3.3 MW step-up transformer | Unused distribution capacity. |

The values are those of NEON's Lua and of SC4NEON.dll 0.3.4. When a city opens, the DLL reads the kVA and MWh of the lots you installed, so the capacity checks use the real values of your lots even before you build them.

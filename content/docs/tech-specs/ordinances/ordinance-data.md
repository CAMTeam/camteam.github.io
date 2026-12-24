---
title : "Ordinance Data"
description: "Identifiers, properties and values of the ordinance exemplars and Exemplar Patch cohorts of the Ordinances package."
lead: "The Maxis ordinances are redefined twice: by full exemplars in the Overhaul file and by Exemplar Patch cohorts that write the same values into whatever ordinance exemplars the game loads."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 2
draft: false
images: []
url: "docs/tech-specs/ordinances/ordinance-data"
toc: true
---

Values from the source of version 3.3.1; the ordinance data is the same in 4.0.0.

## How the package changes the ordinances

1. **`CAM_Maxis_Ordinance_Overhaul_Mod.dat`** holds a complete copy of the 19 Maxis ordinance exemplars (Type `0x6534284A`, Group `0xA9C2C209`, same Instances as the game), with the CAM values. It overrides the Maxis exemplars like any plugin, so the last file to load wins.
2. **`CAM_Ordinance.dat`** holds 19 cohorts (Type `0x05342861`, Group `0xB03697D1`). Each one lists one ordinance in **Exemplar Patch Targets** (`0x0062E78A`, Group and Instance pairs). At load time the [Resource Loading Hooks DLL](https://github.com/0xC0000054/sc4-resource-loading-hooks) adds or overwrites the cohort's properties in the target exemplar, without changing the files. The cohorts hold the same costs and effects as the Overhaul exemplars (identity and text keys excluded), so the CAM values apply even when another plugin replaces a Maxis ordinance exemplar after the Overhaul file.
3. **Paying Parking** is a new ordinance exemplar in `CAM_Ordinance.dat`, in the Maxis ordinance group with its own Instance. The game does not load ordinances it does not know: the [Custom Ordinance Exemplar Host DLL](https://community.simtropolis.com/files/file/36860-custom-ordinance-exemplar-host-dll/) adds it.
4. **`CAM_Ordinance_Locale_en.dat`** holds the name and description LTEXT (Group `0x6A231EAA`) that the exemplars point to through **Name Key** (`0x6A416B21`) and **Description Key** (`0xCA416B2A`).

{{< alert context="warning" >}}
**For plugin authors.** A plugin that changes a Maxis ordinance must expect the CAM cohorts to overwrite the properties they set, whatever the load order. To change an ordinance on top of CAM, use your own Exemplar Patch cohort, or change the CAM source.
{{< /alert >}}

## Identifiers

| Ordinance | Exemplar Instance (Group `0xA9C2C209`) | File | Cohort Instance (Group `0xB03697D1`) |
| --- | --- | --- | --- |
| Paying Parking | `0x97D76F6E` | `CAM_Ordinance.dat` | - |
| Clean Air and Water Act | `0xA2BF1E43` | `CAM_Maxis_Ordinance_Overhaul_Mod.dat` | `0x31E92C55` |
| Automobile Emission Reduction Act | `0xC2BF1E04` | `CAM_Maxis_Ordinance_Overhaul_Mod.dat` | `0xF6DAF66B` |
| Nuclear Free Zone | `0xE0D0722E` | `CAM_Maxis_Ordinance_Overhaul_Mod.dat` | `0x94FC2B8B` |
| Landfill Gas Recovery Program | `0x22F6E80C` | `CAM_Maxis_Ordinance_Overhaul_Mod.dat` | `0xDF04BC73` |
| Tire Recycling Program | `0xC2F6E81F` | `CAM_Maxis_Ordinance_Overhaul_Mod.dat` | `0x5674A89F` |
| Paper Waste Reduction Program | `0x22F6E81B` | `CAM_Maxis_Ordinance_Overhaul_Mod.dat` | `0x37272DEF` |
| Trash Presort Requirement | `0x42BF1E18` | `CAM_Maxis_Ordinance_Overhaul_Mod.dat` | `0x97DBABCA` |
| Carpool Incentive Program | `0xA2BF1DDC` | `CAM_Maxis_Ordinance_Overhaul_Mod.dat` | `0x4F426D50` |
| Commuter Shuttle Service | `0xA2BF1DE5` | `CAM_Maxis_Ordinance_Overhaul_Mod.dat` | `0xCB00EC81` |
| Power Conservation Act | `0x82B9999B` | `CAM_Maxis_Ordinance_Overhaul_Mod.dat` | `0xC0E36B23` |
| Water Conservation Program | `0x02BF1DFA` | `CAM_Maxis_Ordinance_Overhaul_Mod.dat` | `0xC3A5FF58` |
| Free Clinic Program | `0x40D07236` | `CAM_Maxis_Ordinance_Overhaul_Mod.dat` | `0x95C1AF15` |
| Community CPR Training Program | `0x00D0723D` | `CAM_Maxis_Ordinance_Overhaul_Mod.dat` | `0x6AB26737` |
| Pro-Reading Campaign | `0xE0D07233` | `CAM_Maxis_Ordinance_Overhaul_Mod.dat` | `0xFBD2C009` |
| Smoke Detector Program | `0x62BF1DAA` | `CAM_Maxis_Ordinance_Overhaul_Mod.dat` | `0x97DFE89F` |
| Neighborhood Watch Program | `0x62BF1DB9` | `CAM_Maxis_Ordinance_Overhaul_Mod.dat` | `0x28E9B04D` |
| Junior Sports Programs | `0x815B4CEF` | `CAM_Maxis_Ordinance_Overhaul_Mod.dat` | `0xA99F86B7` |
| Youth Curfew Act | `0xC2BF1DC5` | `CAM_Maxis_Ordinance_Overhaul_Mod.dat` | `0xE0CEEC43` |
| Tourism Promotion Program | `0x62F6E7CF` | `CAM_Maxis_Ordinance_Overhaul_Mod.dat` | `0x96DA9AB4` |

The **ID** property (`0x28EBBC30`) of each exemplar equals its Instance. **Exemplar Type** is `0x0000000E` (ordinance).

## Properties

| Property | ID | Type | Meaning |
| --- | --- | --- | --- |
| Year Available | `0x28EBBC35` | Uint32 | Year the ordinance becomes available. `0` everywhere except Power Conservation (`1970`, as in the base game). |
| Monthly Chance | `0x28EBBC36` | Float32 | Monthly chance of the ordinance becoming available. `0.005` everywhere. |
| Enactment Income | `0x28EBBC37` | Sint32 | Money the city receives when the ordinance is enacted: a negative value is a cost. |
| Retractment Income | `0x28EBBC38` | Sint32 | Money the city receives when the ordinance is repealed: a negative value is a cost. |
| Monthly Constant Income | `0x28EBBC39` | Sint32 | Fixed part of the monthly income (negative: cost). |
| Monthly Income Factor | `0x28EBBC3A` | Float32 | Factor applied to the cost basis of the ordinance (population, or funding of a department). |
| Advisor ID | `0x28EBBC3B` | Uint32 | `0` everywhere. |
| Income Ordinance | `0x28EBBC3C` | Bool | `True` puts the ordinance in the income part of the budget (Paying Parking). |
| Name Key, Description Key | `0x6A416B21`, `0xCA416B2A` | Uint32 x 3 | LTEXT Type, Group and Instance of the name and description. |
| Air Effect, Traffic Air Pollution Effect, Garbage Effect, Crime Effect, Flammability Effect, Power Reduction Effect, Water Use Reduction | `0x08F79B8E`, `0x8A67E378`, `0xE8F79C90`, `0x28ED0380`, `0x28F42AA0`, `0x0911E117`, `0xA8F4EB0C` | Float32 | Multipliers (1 = no effect). |
| Water Effect by zone type | `0x8A67E374` | Float32 x 16 | Water pollution multiplier for each zone type. |
| Demand Effect:IR, ID, IM, IHT, Co$$, Co$$$, Cs$, Cs$$, Cs$$$ | `0x2A654100`, `0x2A654200`, `0x2A654300`, `0x2A654400`, `0x2A653320`, `0x2A653330`, ... | Float32 | Demand multipliers. |
| Health Quotient Boost, Health Quotient Decay, Health Capacity, Health Coverage Radius %, School EQ Boost, School EQ Decay, School Capacity, School Coverage Radius % Effect | `0xE91B3AEE`, `0xC92D9C7A`, `0x092D909B`, `0x491B3AD5`, `0xA92D9D7A`, `0x692EF65A`, `0x892D9D02`, `0xA91B3AF4` | Float32 | Percentages (100 = no effect, range 0 - 200). |
| Mayor Rating | `0xAA5B8407` | Sint32 | Added to the mayor rating while the ordinance is in force. |
| Travel Strategy Modifier | `0x8A612FEE` | Sint32 x 9 | For R$, R$$ and R$$$, three values: the change of the share of travellers using each of the three travel strategies. The descriptions call them mass transit, car and fastest route. |

## Costs

Values as stored (simoleons; negative = paid by the city).

| Ordinance | Enactment Income | Retractment Income | Monthly Constant Income | Monthly Income Factor |
| --- | --- | --- | --- | --- |
| Paying Parking | -150 | 0 | 0 | 0.015 |
| Clean Air and Water Act | -500 | -350 | -200 | -0.008 |
| Automobile Emission Reduction Act | -200 | -100 | -50 | -0.004 |
| Nuclear Free Zone | 0 | -100 | -50 | -0.001 |
| Landfill Gas Recovery Program | -200 | -50 | -20 | -0.001 |
| Tire Recycling Program | -250 | -100 | -20 | -0.001 |
| Paper Waste Reduction Program | -250 | -50 | -20 | -0.0035 |
| Trash Presort Requirement | -150 | -50 | -150 | -0.003 |
| Carpool Incentive Program | -800 | -100 | -50 | -0.005 |
| Commuter Shuttle Service | -800 | -100 | -50 | -0.005 |
| Power Conservation Act | -1000 | -150 | 0 | -0.005 |
| Water Conservation Program | -1000 | -150 | -50 | -0.005 |
| Free Clinic Program | -150 | -50 | -150 | -0.005 |
| Community CPR Training Program | -10 | -10 | -50 | -0.005 |
| Pro-Reading Campaign | -150 | -50 | -150 | -0.005 |
| Smoke Detector Program | -150 | -25 | 0 | -0.002 |
| Neighborhood Watch Program | -150 | 0 | -100 | -0.001 |
| Junior Sports Programs | -200 | -50 | -100 | -0.003 |
| Youth Curfew Act | -1000 | -150 | -250 | -0.004 |
| Tourism Promotion Program | -200 | -50 | -250 | -0.01 |

## Effects

| Ordinance | Properties |
| --- | --- |
| Paying Parking | Income Ordinance `True`<br>Travel Strategy Modifier `{5,-5,0,5,-5,0,5,-5,0}`<br>Traffic Air Pollution Effect `1.05`<br>Mayor Rating `-10` |
| Clean Air and Water Act | Air Effect `0.8`<br>Demand Effect:ID `0.85`<br>Demand Effect:IHT `1.05`<br>Travel Strategy Modifier `{0,-5,0,0,-5,0,0,-5,0}`<br>Water Effect by zone type `16 x 0.5`<br>Traffic Air Pollution Effect `0.6` |
| Automobile Emission Reduction Act | Air Effect `0.95`<br>Traffic Air Pollution Effect `0.9`<br>Mayor Rating `2`<br>Health Quotient Boost Effect `102` |
| Nuclear Free Zone | Demand Effect:IR `1.05`<br>Demand Effect:IHT `0.9`<br>Mayor Rating `5` |
| Landfill Gas Recovery Program | Air Effect `0.95` |
| Tire Recycling Program | Water Effect by zone type `16 x 0.95`<br>Garbage Effect `0.95` |
| Paper Waste Reduction Program | Demand Effect:Co$$ `0.99`<br>Demand Effect:Co$$$ `0.99`<br>Garbage Effect `0.85` |
| Trash Presort Requirement | Water Effect by zone type `16 x 0.9`<br>Garbage Effect `0.85` |
| Carpool Incentive Program | Air Effect `0.98`<br>Travel Strategy Modifier `{15,-15,0,15,-15,0,25,-25,0}`<br>Traffic Air Pollution Effect `0.9` |
| Commuter Shuttle Service | Air Effect `0.98`<br>Travel Strategy Modifier `{15,0,-15,25,0,-25,15,0,-15}`<br>Traffic Air Pollution Effect `0.9` |
| Power Conservation Act | Power Reduction Effect `0.75`<br>Demand Effect:ID `0.98`<br>Demand Effect:IM `0.98`<br>Demand Effect:IHT `1.02`<br>Mayor Rating `-2` |
| Water Conservation Program | Demand Effect:IR `0.95`<br>Demand Effect:ID `0.98`<br>Demand Effect:IM `0.98`<br>Demand Effect:IHT `1.02`<br>Water Use Reduction `0.75`<br>Mayor Rating `-2` |
| Free Clinic Program | Health Capacity Effect `115`<br>Health Coverage Radius % Effect `115`<br>Health Quotient Decay Effect `200`<br>Health Quotient Boost Effect `115` |
| Community CPR Training Program | School EQ Boost Effect `110`<br>Health Quotient Boost Effect `150` |
| Pro-Reading Campaign | School EQ Decay Effect `200`<br>School Capacity Effect `115`<br>School Coverage Radius % Effect `115`<br>School EQ Boost Effect `115` |
| Smoke Detector Program | Flammability Effect `0.5`<br>Demand Effect:IM `1.02`<br>Health Quotient Boost Effect `102` |
| Neighborhood Watch Program | Crime Effect `0.8` |
| Junior Sports Programs | Crime Effect `0.85`<br>School EQ Boost Effect `103` |
| Youth Curfew Act | Health Capacity Effect `90`<br>Crime Effect `0.35`<br>Flammability Effect `1.1`<br>School EQ Boost Effect `90`<br>Mayor Rating `-20` |
| Tourism Promotion Program | Demand Effect:Cs$ `1.05`<br>Demand Effect:Cs$$ `1.05`<br>Demand Effect:Cs$$$ `1.05` |

---
title : "Maxis Buildings Blocker"
description: "Which Maxis buildings the Maxis Buildings Blocker removes from the build menus, and the CAM building that replaces each one."
summary: "Why CAM blocks the Maxis buildings, what changes in the build menus and the full list of blocked buildings."
date: 2026-12-05T00:00:00+01:00
lastmod: 2026-12-05T00:00:00+01:00
draft: false
images: []
weight: 35
url: "docs/feature-guides/maxis-buildings-blocker/"
toc: true
---

The Colossus Addon Mod replaces many Maxis civic, park, reward, utility and power buildings with its own versions, provided by [SC4SIM](/docs/feature-guides/sc4sim/). Without a blocker, the original Maxis buildings stay in the build menus next to the CAM ones, and it is easy to plop the wrong one.

**Colossus Addon Mod - Maxis Buildings Blocker** removes **67 Maxis buildings** from the build menus, so only the CAM version of each building is left. Install it as described in [Installing the Maxis Buildings Blocker](/docs/getting-started/installing-the-maxis-buildings-blocker/).

## What changes in game

- **Build menus.** The blocked Maxis buildings have no button in their menu any more. The CAM building that replaces each one is in the same menu.
- **Casino and Opera House.** Two Maxis lots that would still show a second copy of a building, the Casino and the Opera House, are disabled.
- **Existing cities.** Maxis buildings already in your cities stay where they are and keep working, with all their values. The blocker only changes what you can build from now on.
- **Everything else.** Each blocked building keeps every other value unchanged: costs, capacity, coverage, jobs and effects are the ones of the Maxis building.

{{< alert context="success" >}}
**Replacing old buildings.** To move an existing city to the CAM buildings, bulldoze a Maxis building and plop its CAM replacement from the same menu: the tables below give the CAM building of each Maxis one.
{{< /alert >}}

## Blocked buildings

Each Maxis building below is replaced in the menus by the CAM building with the ID in the last column.

### Civic (education, health, police, fire, jail) (17)

| Maxis building | Maxis ID | Replaced by CAM building |
| --- | --- | --- |
| CV10x24_SmallLibrary_0319 | `0x03190000` | `0xD3841676` |
| CV12x14_2engineStationHouse_0310 | `0x03100000` | `0x640875EE` |
| CV12x14_urgentcareclinic_0311 | `0x03110000` | `0x073D7BE2` |
| CV19x15_DeluxeFireStation_038E | `0x038E0000` | `0xA3DB5600` |
| CV24x22_ScienceHistoryArtMuseum_031D | `0x031D0000` | `0x835C93DA` |
| CV24X24_4carLocalPrecinct_030C | `0x030C0000` | `0xD1CE0B65` |
| CV28x28_K-8SmallSchool_0314 | `0x03140000` | `0x6440BC0C` |
| CV32x28_36carLocalPrecinct_030F | `0x030F0000` | `0x468FD65F` |
| CV32x32_4engineStationHouse_030B | `0x030B0000` | `0xD7C564C4` |
| CV38x48_Jail_0337 | `0x03370000` | `0xA2B88DC7` |
| CV40x36_DeluxePrecinct_0386 | `0x03860000` | `0xACCCDC74` |
| CV44x44_CityCollege_031C | `0x031C0000` | `0xE51F11DC` |
| CV44x44_LargeMedicalCenter_0313 | `0x03130000` | `0xBAF82E52` |
| CV48x48_larger_elementary_school_0385 | `0x03850000` | `0x7E728AD1` |
| CV56x28_9-12LargeSchool_0317 | `0x03170000` | `0x5DA1D007` |
| CV67x95_large-high-school_0389 | `0x03890000` | `0xC4B4329F` |
| CV9X7_PoliceKiosk_0388 | `0x03880000` | `0x5D621FE4` |

### Parks (25)

| Maxis building | Maxis ID | Replaced by CAM building |
| --- | --- | --- |
| PZ11x9x11_Gazebo_1DDE | `0x6A636337` | `0xED71D0A0` |
| PZ16x32x2_tennis-court_298F | `0x298F0000` | `0x8ED460E1` |
| PZ17x9x15_RangerStation_1F34 | `0x1F340000` | `0xB7F078C3` |
| PZ1x1_Cement_4ab05a12 | `0x4AB05A12` | `0x420C6C28` |
| PZ1x1_Grass_4ab05a13 | `0x4AB05A13` | `0x213374F7` |
| PZ1x1_ParkBasketball1_8a635ad0 | `0x8A635AD0` | `0x04B40498` |
| PZ1x1_ParkFlowerGarden1_2a635ab0 | `0x2A635AB0` | `0x03A60593` |
| PZ1x1_ParkFlowerGarden2_2a635acf | `0xEA8756CF` | `0x07C65B47` |
| PZ1x1_ParkFlowerGarden3_2a635ad0 | `0xEA8756D0` | `0x2A97E8B4` |
| PZ1x1_ParkGreens1_4a635a8a | `0x4A635A8A` | `0xA48695F9` |
| PZ1x1_ParkGreens2_4a635a8b | `0x4A635A8B` | `0x34DC0527` |
| PZ1x1_ParkGreens3_4a635a8c | `0x4A635A8C` | `0x182F41EB` |
| PZ1x1_ParkPlayground1_6a636333 | `0x6A636333` | `0xB47406A3` |
| PZ1x1_ParkVictoryGarden1_0a635a90 | `0x0A635A90` | `0x18161EF7` |
| PZ1x1_ParkVictoryGarden2_0a635a91 | `0x0A635A91` | `0x4FB0D650` |
| PZ1x1_ParkVictoryGarden3_0a635a92 | `0x0A635A92` | `0xA3153319` |
| PZ1x1_ParkVictoryGarden4_0a635a93 | `0x0A635A93` | `0x3A563CED` |
| PZ1x1_Playground2_6a636334 | `0x6A636334` | `0xA615C441` |
| PZ1x1_Plaza1 | `0x4A635AD2` | `0x70BC7180` |
| PZ1x1_Plaza2 | `0x4A635AD3` | `0x9DE24D07` |
| PZ1x1_Plaza3 | `0x4A635AD4` | `0xCD68BB2E` |
| PZBaseball16x16x11_Backstop_1DBE | `0x1DBE0000` | `0xCEBC4526` |
| PZPark3x6x5_Lifeguardtower_1DDD | `0x1DDD0000` | `0x6387BEB8` |
| Pzskate1x1_skateboardpark1 | `0x6A636339` | `0x49B1163D` |
| Pzsoc3x8x3_goalpost_1E17 | `0x1E170000` | `0x7D4F6A2A` |

### Rewards and landmarks (12)

| Maxis building | Maxis ID | Replaced by CAM building |
| --- | --- | --- |
| RW112x128_MnrLgStadium | `0x03440000` | `0xA3B039BF` |
| RW144x128_MjrLgStadium | `0x03280000` | `0xE227200C` |
| RW24x30_PrivateSchool2_0379 | `0x03790000` | `0x7234A17A` |
| RW24x30_PrivateSchool3_037A | `0x037A0000` | `0x9267E7BE` |
| RW24x30_PrivateSchool_0318 | `0x03180000` | `0x4DFF21E0` |
| RW30x44_MainCityLibrary_031B | `0x031B0000` | `0xE56B15D9` |
| RW36x50_DiseaseCtr_033F | `0x033F0000` | `0xB2C16571` |
| RW42x38_MajorArtMuseum_033C | `0x033C0000` | `0x6B4F4B2B` |
| RW44x28_UnivAdminTower_033D | `0x033D0000` | `0xBAFDAF2C` |
| RW44x50_OperaHouse_032B | `0x032B0000` | `0x12383A55` |
| RW64x64_Casino_033A | `0x033A0000` | `0x6D0F1CD1` |
| RW64x64_Prison_0338 | `0x03380000` | `0x21483528` |

### Power and recycling (9)

| Maxis building | Maxis ID | Replaced by CAM building |
| --- | --- | --- |
| Up26x8_WindPower_1F45 | `0x1F450000` | `0x024059E9` |
| Up44x32_Recycling Center_0368 | `0x03680000` | `0x9BAAB398` |
| Up64x64_CoalPowerPlant_1F4D | `0x1F4D0000` | `0xE0C896CC` |
| Up64x64_NaturalGasPowerPlant_1F43 | `0x1F430000` | `0xC9FBC2CD` |
| Up64x64_OilPowerPlant_1F42 | `0x1F420000` | `0x46DF0D2F` |
| Up64x64_WastetoEnergy_1F47 | `0x1F470000` | `0x97F38E39` |
| Up64x80_NuclearPowerPlant_1F3F | `0x1F3F0000` | `0x055D65AE` |
| Up80x80_HydrogenPowerPlant_1F46 | `0x1F460000` | `0x78A0F71A` |
| Up94x94_SolarPowerPlant_1F44 | `0x1F440000` | `0xB031EC3E` |

### Water (4)

| Maxis building | Maxis ID | Replaced by CAM building |
| --- | --- | --- |
| Uw14x14_WaterPumpingStation_1F49 | `0x1F490000` | `0x45593173` |
| Uw15x15_WaterTower_1F4A | `0x1F4A0000` | `0xFBAFF7CA` |
| Uw32x14_LargeWaterPumpingStation_0387 | `0x03870000` | `0x80903CE7` |
| Uw32x18_WaterPurificationPlant1_1F4B | `0x1F4B0000` | `0x1083AE23` |

## Not blocked on purpose

- The landmarks and reward buildings that CAM overrides directly, with the same ID: there is nothing to block, only the CAM version exists.
- The transportation buildings and the marina, which have no CAM copy.

How the blocker removes a building from the menus is in the [Maxis Buildings Blocker tech specs](/docs/tech-specs/maxis-buildings-blocker/).

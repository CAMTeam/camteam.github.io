---
title : "Blocker Data"
description: "How the exemplars of the Maxis Buildings Blocker remove the Maxis buildings from the build menus, with the TGI of every entry."
lead: "The blocker overrides 67 Maxis building exemplars without their menu properties, and replaces 2 Maxis lot exemplars with empty ones."
date: 2026-12-05T00:00:00+01:00
lastmod: 2026-12-05T00:00:00+01:00
weight: 2
draft: false
images: []
url: "docs/tech-specs/maxis-buildings-blocker/blocker-data"
toc: true
---

## How a building is blocked

Each building exemplar of the blocker is a full copy of the Maxis exemplar, with the same Type, Group and Instance, so it overrides the Maxis one when it loads from `900-overrides`. Every value is kept, except three properties that are removed:

| Property | ID | Without it |
| --- | --- | --- |
| Item Icon | `0x8A2602B8` | The building has no button in the menu. |
| Item Order | `0x8A2602B9` | The building has no position in the menu. |
| Lot Resource Key | `0xEA260589` | The building no longer points to its Maxis lot, so the lot cannot appear in the menus either. |

Buildings already placed in a city keep working: the blocker removes only what the build menus use.

## Disabled lots

The Maxis Casino and Opera House lots would still show a second copy of a building. The blocker replaces their lot exemplars with exemplars that hold only an Exemplar Name ending in `-invalidated-for-MZ`, with no Exemplar Type and no lot configuration, so the game no longer loads them as lots.

| Lot exemplar | Group | Instance | Properties |
| --- | --- | --- | ---: |
| `RW5x4_Casino_033a-invalidated-for-MZ` | `0xA8FBD372` | `0x6A482105` | 1 |
| `Rw3x4_OperaHouse_032B-invalidated-for-MZ` | `0xA8FBD372` | `0x2A4946FB` | 1 |

## Building exemplars

All entries have Type `0x6534284A` (Exemplar). The groups are the ones of the Maxis exemplars: `0x07BDDF1C` (civic and parks), `0x8A3858D8` (rewards and landmarks), `0xC8DBCCBA` (power, recycling and water). *Properties* is the number of properties left in the blocker's exemplar; *CAM building* is the instance of the SC4SIM building that replaces it in the menus.

### Civic (education, health, police, fire, jail) (17)

| Maxis building exemplar | Group | Instance | Properties | CAM building |
| --- | --- | --- | ---: | --- |
| `CV10x24_SmallLibrary_0319` | `0x07BDDF1C` | `0x03190000` | 31 | `0xD3841676` |
| `CV12x14_2engineStationHouse_0310` | `0x07BDDF1C` | `0x03100000` | 35 | `0x640875EE` |
| `CV12x14_urgentcareclinic_0311` | `0x07BDDF1C` | `0x03110000` | 34 | `0x073D7BE2` |
| `CV19x15_DeluxeFireStation_038E` | `0x07BDDF1C` | `0x038E0000` | 37 | `0xA3DB5600` |
| `CV24x22_ScienceHistoryArtMuseum_031D` | `0x07BDDF1C` | `0x031D0000` | 31 | `0x835C93DA` |
| `CV24X24_4carLocalPrecinct_030C` | `0x07BDDF1C` | `0x030C0000` | 36 | `0xD1CE0B65` |
| `CV28x28_K-8SmallSchool_0314` | `0x07BDDF1C` | `0x03140000` | 34 | `0x6440BC0C` |
| `CV32x28_36carLocalPrecinct_030F` | `0x07BDDF1C` | `0x030F0000` | 36 | `0x468FD65F` |
| `CV32x32_4engineStationHouse_030B` | `0x07BDDF1C` | `0x030B0000` | 35 | `0xD7C564C4` |
| `CV38x48_Jail_0337` | `0x07BDDF1C` | `0x03370000` | 25 | `0xA2B88DC7` |
| `CV40x36_DeluxePrecinct_0386` | `0x07BDDF1C` | `0x03860000` | 38 | `0xACCCDC74` |
| `CV44x44_CityCollege_031C` | `0x07BDDF1C` | `0x031C0000` | 30 | `0xE51F11DC` |
| `CV44x44_LargeMedicalCenter_0313` | `0x07BDDF1C` | `0x03130000` | 32 | `0xBAF82E52` |
| `CV48x48_larger_elementary_school_0385` | `0x07BDDF1C` | `0x03850000` | 36 | `0x7E728AD1` |
| `CV56x28_9-12LargeSchool_0317` | `0x07BDDF1C` | `0x03170000` | 34 | `0x5DA1D007` |
| `CV67x95_large-high-school_0389` | `0x07BDDF1C` | `0x03890000` | 35 | `0xC4B4329F` |
| `CV9X7_PoliceKiosk_0388` | `0x07BDDF1C` | `0x03880000` | 34 | `0x5D621FE4` |

### Parks (25)

| Maxis building exemplar | Group | Instance | Properties | CAM building |
| --- | --- | --- | ---: | --- |
| `PZ11x9x11_Gazebo_1DDE` | `0x07BDDF1C` | `0x6A636337` | 26 | `0xED71D0A0` |
| `PZ16x32x2_tennis-court_298F` | `0x07BDDF1C` | `0x298F0000` | 24 | `0x8ED460E1` |
| `PZ17x9x15_RangerStation_1F34` | `0x07BDDF1C` | `0x1F340000` | 24 | `0xB7F078C3` |
| `PZ1x1_Cement_4ab05a12` | `0x07BDDF1C` | `0x4AB05A12` | 22 | `0x420C6C28` |
| `PZ1x1_Grass_4ab05a13` | `0x07BDDF1C` | `0x4AB05A13` | 22 | `0x213374F7` |
| `PZ1x1_ParkBasketball1_8a635ad0` | `0x07BDDF1C` | `0x8A635AD0` | 21 | `0x04B40498` |
| `PZ1x1_ParkFlowerGarden1_2a635ab0` | `0x07BDDF1C` | `0x2A635AB0` | 22 | `0x03A60593` |
| `PZ1x1_ParkFlowerGarden2_2a635acf` | `0x07BDDF1C` | `0xEA8756CF` | 22 | `0x07C65B47` |
| `PZ1x1_ParkFlowerGarden3_2a635ad0` | `0x07BDDF1C` | `0xEA8756D0` | 22 | `0x2A97E8B4` |
| `PZ1x1_ParkGreens1_4a635a8a` | `0x07BDDF1C` | `0x4A635A8A` | 22 | `0xA48695F9` |
| `PZ1x1_ParkGreens2_4a635a8b` | `0x07BDDF1C` | `0x4A635A8B` | 22 | `0x34DC0527` |
| `PZ1x1_ParkGreens3_4a635a8c` | `0x07BDDF1C` | `0x4A635A8C` | 22 | `0x182F41EB` |
| `PZ1x1_ParkPlayground1_6a636333` | `0x07BDDF1C` | `0x6A636333` | 21 | `0xB47406A3` |
| `PZ1x1_ParkVictoryGarden1_0a635a90` | `0x07BDDF1C` | `0x0A635A90` | 21 | `0x18161EF7` |
| `PZ1x1_ParkVictoryGarden2_0a635a91` | `0x07BDDF1C` | `0x0A635A91` | 21 | `0x4FB0D650` |
| `PZ1x1_ParkVictoryGarden3_0a635a92` | `0x07BDDF1C` | `0x0A635A92` | 21 | `0xA3153319` |
| `PZ1x1_ParkVictoryGarden4_0a635a93` | `0x07BDDF1C` | `0x0A635A93` | 21 | `0x3A563CED` |
| `PZ1x1_Playground2_6a636334` | `0x07BDDF1C` | `0x6A636334` | 22 | `0xA615C441` |
| `PZ1x1_Plaza1` | `0x07BDDF1C` | `0x4A635AD2` | 22 | `0x70BC7180` |
| `PZ1x1_Plaza2` | `0x07BDDF1C` | `0x4A635AD3` | 22 | `0x9DE24D07` |
| `PZ1x1_Plaza3` | `0x07BDDF1C` | `0x4A635AD4` | 22 | `0xCD68BB2E` |
| `PZBaseball16x16x11_Backstop_1DBE` | `0x07BDDF1C` | `0x1DBE0000` | 24 | `0xCEBC4526` |
| `PZPark3x6x5_Lifeguardtower_1DDD` | `0x07BDDF1C` | `0x1DDD0000` | 26 | `0x6387BEB8` |
| `Pzskate1x1_skateboardpark1` | `0x07BDDF1C` | `0x6A636339` | 22 | `0x49B1163D` |
| `Pzsoc3x8x3_goalpost_1E17` | `0x07BDDF1C` | `0x1E170000` | 24 | `0x7D4F6A2A` |

### Rewards and landmarks (12)

| Maxis building exemplar | Group | Instance | Properties | CAM building |
| --- | --- | --- | ---: | --- |
| `RW112x128_MnrLgStadium` | `0x8A3858D8` | `0x03440000` | 25 | `0xA3B039BF` |
| `RW144x128_MjrLgStadium` | `0x8A3858D8` | `0x03280000` | 25 | `0xE227200C` |
| `RW24x30_PrivateSchool2_0379` | `0x8A3858D8` | `0x03790000` | 33 | `0x7234A17A` |
| `RW24x30_PrivateSchool3_037A` | `0x8A3858D8` | `0x037A0000` | 33 | `0x9267E7BE` |
| `RW24x30_PrivateSchool_0318` | `0x8A3858D8` | `0x03180000` | 33 | `0x4DFF21E0` |
| `RW30x44_MainCityLibrary_031B` | `0x8A3858D8` | `0x031B0000` | 34 | `0xE56B15D9` |
| `RW36x50_DiseaseCtr_033F` | `0x8A3858D8` | `0x033F0000` | 37 | `0xB2C16571` |
| `RW42x38_MajorArtMuseum_033C` | `0x8A3858D8` | `0x033C0000` | 36 | `0x6B4F4B2B` |
| `RW44x28_UnivAdminTower_033D` | `0x8A3858D8` | `0x033D0000` | 36 | `0xBAFDAF2C` |
| `RW44x50_OperaHouse_032B` | `0x8A3858D8` | `0x032B0000` | 30 | `0x12383A55` |
| `RW64x64_Casino_033A` | `0x8A3858D8` | `0x033A0000` | 32 | `0x6D0F1CD1` |
| `RW64x64_Prison_0338` | `0x8A3858D8` | `0x03380000` | 32 | `0x21483528` |

### Power and recycling (9)

| Maxis building exemplar | Group | Instance | Properties | CAM building |
| --- | --- | --- | ---: | --- |
| `Up26x8_WindPower_1F45` | `0xC8DBCCBA` | `0x1F450000` | 32 | `0x024059E9` |
| `Up44x32_Recycling Center_0368` | `0xC8DBCCBA` | `0x03680000` | 35 | `0x9BAAB398` |
| `Up64x64_CoalPowerPlant_1F4D` | `0xC8DBCCBA` | `0x1F4D0000` | 34 | `0xE0C896CC` |
| `Up64x64_NaturalGasPowerPlant_1F43` | `0xC8DBCCBA` | `0x1F430000` | 34 | `0xC9FBC2CD` |
| `Up64x64_OilPowerPlant_1F42` | `0xC8DBCCBA` | `0x1F420000` | 34 | `0x46DF0D2F` |
| `Up64x64_WastetoEnergy_1F47` | `0xC8DBCCBA` | `0x1F470000` | 34 | `0x97F38E39` |
| `Up64x80_NuclearPowerPlant_1F3F` | `0xC8DBCCBA` | `0x1F3F0000` | 39 | `0x055D65AE` |
| `Up80x80_HydrogenPowerPlant_1F46` | `0xC8DBCCBA` | `0x1F460000` | 35 | `0x78A0F71A` |
| `Up94x94_SolarPowerPlant_1F44` | `0xC8DBCCBA` | `0x1F440000` | 35 | `0xB031EC3E` |

### Water (4)

| Maxis building exemplar | Group | Instance | Properties | CAM building |
| --- | --- | --- | ---: | --- |
| `Uw14x14_WaterPumpingStation_1F49` | `0xC8DBCCBA` | `0x1F490000` | 34 | `0x45593173` |
| `Uw15x15_WaterTower_1F4A` | `0xC8DBCCBA` | `0x1F4A0000` | 29 | `0xFBAFF7CA` |
| `Uw32x14_LargeWaterPumpingStation_0387` | `0xC8DBCCBA` | `0x03870000` | 35 | `0x80903CE7` |
| `Uw32x18_WaterPurificationPlant1_1F4B` | `0xC8DBCCBA` | `0x1F4B0000` | 36 | `0x1083AE23` |

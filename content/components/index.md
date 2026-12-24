---
title: "Components"
description: "The components of the Colossus Addon Mod and where to find their documentation."
lead: "What each part of the Colossus Addon Mod does, and where its documentation is."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
draft: false
images: []
url: "components/"
---

| Component | What it does | Documentation |
| --- | --- | --- |
| **SC4 System Integration Module (SC4SIM)** | The DLL (`SC4SIM.dll`) and data package that add shared game systems any plugin can rely on: the Manufacturing (I-M) zone, mixed residential, commercial and industrial buildings, deathcare, the Afterlife, advisor reward creators, the extended Graphs window and Data Views panel, custom power poles, Advanced Water Management and engine bug fixes. | [Getting Started](/docs/getting-started/), [Feature Guides](/docs/feature-guides/sc4sim/), [Tech Specs](/docs/tech-specs/sc4sim/), [Reference](/docs/reference/) |
| **RCI Controllers** | The core of CAM: demand sources, growth stages, census and workforce drives, stage caps, desirability and simulator tuning. Three alternatives, install one: **CAM** (stages up to 15), **CAM-SPAM** (SPAM farming) and **CAM-Vanilla** (classic growth). | [Installing](/docs/getting-started/installing-the-rci-controllers/), [Feature Guides](/docs/feature-guides/rci-controllers/), [Tech Specs](/docs/tech-specs/rci-controllers/) |
| **NEON** | The power grid: load classes (base, intermediate, peak), transformers, distribution substations and transmission stations, power company buildings, rewards from the Utilities advisor, and real outages with `SC4NEON.dll`. Derived from AMPS by RobertaME. Optional download. | [Installing NEON](/docs/getting-started/installing-neon/), [Feature Guides](/docs/feature-guides/neon/), [Tech Specs](/docs/tech-specs/neon/) |
| **New_Properties.xml (CAM Version)** | The property definitions, occupant groups and lot generators for PIM-X and iLive Reader, with the balanced civic and utility model of CAM and SC4SIM. For lot makers. | [Tech Specs](/docs/tech-specs/new-properties/) |
| **Specialization Casino** | The casino reward chain after the Maxis Casino (The Sterling Spire, Galaxy, Treasure Island, Stardust) and the CSI Lab. Optional download. | [Casinos and rewards](/docs/feature-guides/sc4sim/casinos-and-rewards/) |
| **Ordinances** | Revises the 19 Maxis ordinances (costs and effects, based on the Ordinance Overhaul Mod by MasterDwaine) and adds new ones, starting with Paying Parking, an income ordinance. Required with every CAM controller; it also works with SPAM and the vanilla game. Needs the Custom Ordinance Exemplar Host DLL and the Resource Loading Hooks DLL. | [Installing](/docs/getting-started/installing-the-ordinances/), [Feature Guides](/docs/feature-guides/ordinances/), [Tech Specs](/docs/tech-specs/ordinances/) |
| **Universal Commercial CAP Fix** | Fixes the commercial demand created by Real Highway connections to the neighbours (1,000 → 50,000) and, in the Radical variant, gives railways, subways, elevated rail and monorail much more weight. Two variants, install one. Works with CAM, SPAM and the vanilla game; needs the Resource Loading Hooks DLL. | [Installing](/docs/getting-started/installing-the-universal-cap-fix/), [Feature Guides](/docs/feature-guides/universal-cap-fix/), [Tech Specs](/docs/tech-specs/universal-cap-fix/) |
| **Maxis Buildings Blocker** | Removes 67 Maxis civic, park, reward, power and water buildings from the build menus, and disables the Maxis Casino and Opera House lots, so only the CAM version of each building is left. Existing buildings are not affected. Needs SC4SIM 4.0.1 or later; no DLL. | [Installing](/docs/getting-started/installing-the-maxis-buildings-blocker/), [Feature Guides](/docs/feature-guides/maxis-buildings-blocker/), [Tech Specs](/docs/tech-specs/maxis-buildings-blocker/) |

{{< alert context="warning" >}}
**Controller review.** The CAM Controller, the CAM-SPAM Controller and the CAM-Vanilla Controller are going through a general review: each one is compared, byte by byte, with the decompiled code of SimCity 4 1.1.641. Until the review is complete, thresholds, costs, rewards and advisor messages of the controllers may change from one release to the next. Your cities stay compatible.
{{< /alert >}}

## Source code and support

| Topic | Where |
| --- | --- |
| SC4SIM source | [github.com/CAMTeam/SC4-System-Integration-Module](https://github.com/CAMTeam/SC4-System-Integration-Module) |
| RCI Controllers source | [github.com/CAMTeam/Colossus_Addon_Mod_RCI_Controllers](https://github.com/CAMTeam/Colossus_Addon_Mod_RCI_Controllers) |
| NEON source (SC4NEON.dll, NEON Lua) | [github.com/CAMTeam/SC4-Nex-gen-Energy-Operating-System](https://github.com/CAMTeam/SC4-Nex-gen-Energy-Operating-System) |
| New_Properties.xml (CAM Version) | [github.com/CAMTeam/New_Properties.xml](https://github.com/CAMTeam/New_Properties.xml) |
| Ordinances source | [github.com/CAMTeam/Colossus-Addon-Mod-Ordinances](https://github.com/CAMTeam/Colossus-Addon-Mod-Ordinances) |
| Universal Commercial CAP Fix source | [github.com/CAMTeam/Colossus-Addon-Mod-Universal-Commercial-CAP-Fix](https://github.com/CAMTeam/Colossus-Addon-Mod-Universal-Commercial-CAP-Fix) |
| Maxis Buildings Blocker source | [github.com/CAMTeam/Colossus-Addon-Mod-Maxis-Buildings-Blocker](https://github.com/CAMTeam/Colossus-Addon-Mod-Maxis-Buildings-Blocker) |
| Data View Extensions | [github.com/UlisseWolf/sc4-data-view-extensions](https://github.com/UlisseWolf/sc4-data-view-extensions) |
| General support | [Colossus Addon Mod development and support](https://community.simtropolis.com/forums/topic/763958-colossus-addon-mod-development-and-support/) (Simtropolis) |
| Casino specialization | [CAM Specialization Casino development and support](https://community.simtropolis.com/forums/topic/763957-cam-specialization-casino-development-and-support/) (Simtropolis) |
| Ordinances | [Colossus Addon Mod Ordinances development and support](https://community.simtropolis.com/forums/topic/763850-colossus-addon-mod-ordinances-development-and-support/) (Simtropolis) |

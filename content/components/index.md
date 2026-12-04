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
| **RCI Controller** | The CAM Controller, the CAM-SPAM Controller and the CAM-Vanilla Controller: growth stages, demand and the CAM stage occupant groups used by growable lots. | Coming soon. See [CAM stages](/docs/tech-specs/sc4sim/building-content-with-pim-x/#32-growth-stages-and-cam-stages) for what lot makers need today. |
| **NEON** | The power grid: load classes (base, intermediate, peak), transformers, distribution substations and transmission stations, power company buildings, rewards from the Utilities advisor, and real outages with `SC4NEON.dll`. Derived from AMPS by RobertaME. Optional download. | [Installing NEON](/docs/getting-started/installing-neon/), [Feature Guides](/docs/feature-guides/neon/), [Tech Specs](/docs/tech-specs/neon/) |
| **New_Properties.xml (CAM Version)** | The property definitions, occupant groups and lot generators for PIM-X and iLive Reader, with the balanced civic and utility model of CAM and SC4SIM. For lot makers. | [Tech Specs](/docs/tech-specs/new-properties/) |
| **Specialization Casino** | The casino reward chain after the Maxis Casino (The Sterling Spire, Galaxy, Treasure Island, Stardust) and the CSI Lab. Optional download. | [Casinos and rewards](/docs/feature-guides/sc4sim/casinos-and-rewards/) |
| **Ordinances** | New city ordinances for CAM. | Coming soon. |

{{< alert context="warning" >}}
**Controller review.** The CAM Controller, the CAM-SPAM Controller and the CAM-Vanilla Controller are going through a general review: each one is compared, byte by byte, with the decompiled code of SimCity 4 1.1.641. Until the review is complete, thresholds, costs, rewards and advisor messages of the controllers may change from one release to the next. Your cities stay compatible.
{{< /alert >}}

## Source code and support

| Topic | Where |
| --- | --- |
| SC4SIM source | [github.com/CAMTeam/SC4-System-Integration-Module](https://github.com/CAMTeam/SC4-System-Integration-Module) |
| NEON source (SC4NEON.dll, NEON Lua) | [github.com/CAMTeam/SC4-Nex-gen-Energy-Operating-System](https://github.com/CAMTeam/SC4-Nex-gen-Energy-Operating-System) |
| New_Properties.xml (CAM Version) | [github.com/CAMTeam/New_Properties.xml](https://github.com/CAMTeam/New_Properties.xml) |
| Data View Extensions | [github.com/UlisseWolf/sc4-data-view-extensions](https://github.com/UlisseWolf/sc4-data-view-extensions) |
| General support | [Colossus Addon Mod development and support](https://community.simtropolis.com/forums/topic/763958-colossus-addon-mod-development-and-support/) (Simtropolis) |
| Casino specialization | [CAM Specialization Casino development and support](https://community.simtropolis.com/forums/topic/763957-cam-specialization-casino-development-and-support/) (Simtropolis) |
| Ordinances | [Colossus Addon Mod Ordinances development and support](https://community.simtropolis.com/forums/topic/763850-colossus-addon-mod-ordinances-development-and-support/) (Simtropolis) |

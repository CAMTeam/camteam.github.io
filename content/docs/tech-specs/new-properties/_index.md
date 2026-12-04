---
title : "New_Properties.xml (CAM Version)"
description: "The CAM Version of New_Properties.xml: property definitions, occupant groups and lot generators for PIM-X and iLive Reader."
summary: "Property definitions and lot generators for PIM-X and iLive Reader, with the balanced civic and utility model of CAM and SC4SIM."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
draft: false
images: []
weight: 30
url: "docs/tech-specs/new-properties/"
---

`new_properties.xml` tells the SimCity 4 modding tools what every exemplar property means: its ID, name, type, allowed values and description. It also holds the **generators** that compute the statistics of new lots (residential, commercial, industrial, civic and utility buildings: capacity, costs, jobs, coverage, demand), the Transit-Enabled switches and station capacities, and the occupant groups.

The **CAM Version** is the edition of `new_properties.xml` maintained for the Colossus Addon Mod, at [github.com/CAMTeam/New_Properties.xml](https://github.com/CAMTeam/New_Properties.xml). It is a fork of the [NAM Team's New_Properties.xml](https://github.com/NAMTeam/New_Properties.xml), with faster updates, the properties of the newer DLL mods, the SC4SIM features, and a public services model rebuilt on the Maxis buildings and on real-world figures.

## Which version should I use?

The two files share the same patches, additional buildings and DLL properties. They differ in the public services model and in how quickly they are updated.

| | [NAM Team New_Properties.xml](https://github.com/NAMTeam/New_Properties.xml) | **CAM Version** |
| --- | --- | --- |
| Recommended for | Vanilla or hybrid vanilla games | CAM, CAM-SPAM, CAM-Vanilla and hybrid games |
| Public services (education, health, safety) | BSC Team values: half the Maxis capacities, so more buildings are needed | Capacities on the scale of real buildings; costs, coverage and jobs computed per resident served |
| Updates (new buildings and patches) | Later | First |
| SC4SIM features (deathcare, I-M zone, mixed use) | No | Yes |

{{< alert context="warning" >}}
**For SC4SIM content the CAM Version is required.** The CAM controllers are balanced on its model, and buildings made with another file are only partially compatible with SC4SIM (see [Building content with PIM-X](/docs/tech-specs/sc4sim/building-content-with-pim-x/)). Do not mix the two models in one release.
{{< /alert >}}

## Features

**Public services and utilities**

- Education, health and safety rebuilt with one rule for every family: monthly cost per resident served at the Maxis level, plop cost as months of upkeep, coverage radius from the residents served, jobs on the Maxis and real-world scale (see [Balance model](/docs/tech-specs/new-properties/balance-model/)).
- Education balanced for the CAM residential simulator (see [Education data](/docs/tech-specs/rci-controllers/education-data/)), with new buildings such as a kindergarten and a modular university.
- Utilities: new power plant types, electrical substations and batteries, power plant costs and staff by fuel, and the features Maxis removed brought back (fresh water pump, desalination plant, incinerator).
- Parks that cost what they give: monthly cost from their park effect, landmark effect and cap relief.

**Transport, farms and growables**

- Transit-Enabled (TE) buildings that follow the NAM-MTA specifications.
- Farm generators from SPAM and Colossus Farming, the BSC ones updated, and farms up to stage 10 (stages 4 and 5 need CAM or SPAM, stages 5 to 10 need CAM).
- The additional buildings and properties of the CAM expansions.

**Properties and occupant groups**

- Every occupant group of Maxis and the BSC Team, plus the recovered and new ones.
- The properties created by DLL mods, so the tools can read and write them and Lua scripts can use their IDs.

**SC4SIM integration**: deathcare, the Manufacturing zone and mixed-use growables (see [SC4SIM features](/docs/tech-specs/new-properties/sc4sim-features/)).

## What the file contains

| Item | Count |
| --- | --- |
| Property definitions | 1,462 |
| Generator categories | 547 |
| Families | 115 |
| Generator evaluations that succeed with PIM-X | all 992, except 4 placeholders not meant to be used |

License: GNU Lesser General Public License 2.1. You may use the files with any modding tool and distribute lots, exemplars and plugins made with them under any license: the license applies to the files, not to the content you create with them. A modified version of the files themselves must stay under the LGPL 2.1 and come with its changes.

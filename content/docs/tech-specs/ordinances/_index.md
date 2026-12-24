---
title : "Ordinances"
description: "Technical reference of Colossus Addon Mod - Ordinances: source, build, releases, ordinance data and data checks."
summary: "The readable source of the Ordinances package, how it is built and released, the exemplars and cohorts it contains and the known data issues."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
draft: false
images: []
weight: 40
url: "docs/tech-specs/ordinances/"
---

The source of the package is at [github.com/CAMTeam/Colossus-Addon-Mod-Ordinances](https://github.com/CAMTeam/Colossus-Addon-Mod-Ordinances): the content of each `.dat` file stored as plain text, so every change can be reviewed, compared and tracked with Git. License: GNU Lesser General Public License 2.1.

| `.dat` file | Entries | Content |
| --- | --- | --- |
| `CAM_Ordinance.dat` | 20 | 1 ordinance exemplar (Paying Parking) and 19 Exemplar Patch cohorts |
| `CAM_Maxis_Ordinance_Overhaul_Mod.dat` | 19 | 19 Maxis ordinance exemplars |
| `CAM Ordinance Locale/CAM_Ordinance_Locale_en.dat` | 40 | 40 LTEXT: name and description of each ordinance |
| `CAM Ordinance Locale/CAM_Ordinance_Locale_<code>.dat` (35 files) | 40 each | The same LTEXT in another language, at the Group ID offset of that language |

Version 4.0.0 ([changelog](https://github.com/CAMTeam/Colossus-Addon-Mod-Ordinances/blob/staging/CHANGELOG.md)). Requirements: SimCity 4 1.1.641, the [Custom Ordinance Exemplar Host DLL](https://community.simtropolis.com/files/file/36860-custom-ordinance-exemplar-host-dll/) and the [Resource Loading Hooks DLL](https://github.com/0xC0000054/sc4-resource-loading-hooks).

The pages of this section: [Source and build](/docs/tech-specs/ordinances/source-and-build/), [Ordinance data](/docs/tech-specs/ordinances/ordinance-data/) and [Data check](/docs/tech-specs/ordinances/data-check/).

The player-side description is in the [Ordinances feature guides](/docs/feature-guides/ordinances/).

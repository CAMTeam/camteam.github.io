---
title : "Universal CAP Fix"
description: "Technical reference of Colossus Addon Mod - Universal Commercial CAP Fix: source, build, releases and CAP data."
summary: "The readable source of the Universal Commercial CAP Fix, how it is built and released, and the Demand Simulator property it patches."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
draft: false
images: []
weight: 45
url: "docs/tech-specs/universal-cap-fix/"
---

The source of the package is at [github.com/CAMTeam/Colossus-Addon-Mod-Universal-Commercial-CAP-Fix](https://github.com/CAMTeam/Colossus-Addon-Mod-Universal-Commercial-CAP-Fix): the content of each `.dat` file stored as plain text, so every change can be reviewed, compared and tracked with Git. License: GNU Lesser General Public License 2.1.

| `.dat` file | Entries | Content |
| --- | --- | --- |
| `CAM/0 Universal Fixes/CAM_Universal_CAP_Fix_Vanilla.dat` | 1 | 1 Exemplar Patch cohort on the Demand Simulator |
| `CAM/0 Universal Fixes/CAM_Universal_CAP_Fix_Radical.dat` | 1 | 1 Exemplar Patch cohort on the Demand Simulator |

Version 2.1.0 ([changelog](https://github.com/CAMTeam/Colossus-Addon-Mod-Universal-Commercial-CAP-Fix/blob/staging/CHANGELOG.md)). Requirements: SimCity 4 1.1.641 and the [Resource Loading Hooks DLL](https://github.com/0xC0000054/sc4-resource-loading-hooks).

The pages of this section: [Source and build](/docs/tech-specs/universal-cap-fix/source-and-build/) and [CAP data](/docs/tech-specs/universal-cap-fix/cap-data/).

The player-side description is in the [Universal CAP Fix feature guide](/docs/feature-guides/universal-cap-fix/).

---
title : "RCI Controllers"
description: "Technical reference of the CAM RCI controllers: source format, build, exemplars and data checks."
summary: "The readable source of the CAM, CAM-SPAM and CAM-Vanilla controllers, how to build them, the exemplars they contain and the known data issues."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
draft: false
images: []
weight: 5
url: "docs/tech-specs/rci-controllers/"
---

The source of the three controllers is at [github.com/CAMTeam/Colossus_Addon_Mod_RCI_Controllers](https://github.com/CAMTeam/Colossus_Addon_Mod_RCI_Controllers): the content of each controller `.dat` file stored as plain text, so every change can be reviewed, compared and tracked with Git.

| Package | Version | `.dat` file | Entries |
| --- | --- | --- | --- |
| CAM Controller | 3.1.1 | `CAM_Controller.dat` | 204 |
| CAM-SPAM Controller | 3.1.0 | `CAM_SPAM Controller.dat` | 204 |
| CAM-Vanilla Controller | 3.1.1 | `CAM_Vanilla Controller.dat` | 204 |

Each package holds 203 exemplars and one LTEXT. License: GNU Lesser General Public License 2.1.

{{< alert context="warning" >}}
**Controller review.** The controllers are being compared byte by byte with the decompiled code of SimCity 4 1.1.641. Plugins must not depend on undocumented behaviour of the controllers, nor patch or override them; anything that disagrees with the game code is treated as a defect and will be corrected.
{{< /alert >}}

The pages of this section: [Source and build](/docs/tech-specs/rci-controllers/source-and-build/), [Controller data](/docs/tech-specs/rci-controllers/controller-data/), [Data check](/docs/tech-specs/rci-controllers/data-check/) and [Education data](/docs/tech-specs/rci-controllers/education-data/).

The player-side description of the three controllers is in the [RCI Controllers feature guides](/docs/feature-guides/rci-controllers/).

---
title : "New_Properties.xml Version History"
description: "Changes of New_Properties.xml (CAM Version)."
lead: "What changed in each version of New_Properties.xml (CAM Version)."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 6
draft: false
images: []
url: "docs/reference/new-properties-version-history"
toc: false
---

## 4 December 2026: education curves

- School Effectiveness vs. Average Age aligned with the CAM residential simulator: Elementary (age 40: 1.1), High School (0, 2.5, 5, 0.5 at ages 20 - 50: education ten years earlier), Library (15, 15, 15, 60, 60, 30, 15: slows the decay of older Sims instead of teaching), Museum (1, 1, 1, 1, 2, 3.5, 3.5).
- Museum EQ boost 40 -> 1: a custom museum no longer educates a whole city on its own.
- Private School EQ boost 8 -> 9 and effectiveness 5, 5, 5, 2.5 at ages 20 - 50 (elementary to junior college).
- Existing lots keep their old values until they are rebuilt in PIM-X; bulldoze and re-plop them in existing cities.

See [Education data](/docs/tech-specs/rci-controllers/education-data/).

## 19 November 2026: civic and utility balance (SC4SIM)

- Monthly costs anchored to the Maxis buildings (cost per resident served), plop costs as months of upkeep, power plant costs by fuel.
- Coverage radii on the Maxis scale, then from the residents served for schools and hospitals.
- Civic and utility jobs on the Maxis and real-world scale; power plant staff by technology; pump operators.
- School capacity caps; parks priced by their effects; plop costs of fire stations and the Disease Center fixed.
- Syntax errors fixed in the Fresh Water Pump plop cost, the Treatment Plant and Biomass bulldoze costs; Cemetery, Crematorium and Power Storage generators repaired.
- `tools/check_pimx.py` added.

Details and reasons for every change: [Balance model](/docs/tech-specs/new-properties/balance-model/#revision-history-19-november-2026).

## Earlier versions

Versions 1.0.0 and 1.0.1 are tagged in the repository: [github.com/CAMTeam/New_Properties.xml](https://github.com/CAMTeam/New_Properties.xml/tags).

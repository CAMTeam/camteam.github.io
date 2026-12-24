---
title : "SC4SIM"
description: "Modding Specification of the SC4 System Integration Module: technical reference for compatible plugins."
summary: "Exemplar properties, identifiers, Lua interfaces, data files and load-order rules that a plugin must respect to work with SC4SIM."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
draft: false
images: []
weight: 10
url: "docs/tech-specs/sc4sim/"
---

Exemplar properties, identifiers, Lua interfaces, data files and load-order rules that a plugin must respect to work with SC4SIM. Covers **SC4SIM.dll 1.13.2**, SimCity 4 Deluxe / Rush Hour 1.1.641 (Windows). Edition: December 2026. Author: Ulisse Wolf. Based on "CAM For Dummies (Quick guide for modders)", the SC4SIM source repository and documentation (branch `staging`), New_Properties.xml (CAM Version) and SC4DataViewExtensions 1.1.

{{< alert context="danger" >}}
**Important notice: general review of the CAM controllers.** The CAM Controller, the CAM-SPAM Controller and the CAM-Vanilla Controller will undergo a general review. Each controller will be compared byte by byte with the decompilation of the game (SimCity 4 1.1.641) to find every anomaly in the way it interacts with the game's simulation. Until the review is complete:

- values, thresholds, formulas and behaviours of the three controllers may change in any release;
- plugins must not depend on undocumented behaviour of the controllers, nor patch or override their Lua;
- anything a controller does that disagrees with the game code is treated as a defect and will be corrected, not preserved for compatibility.

The specifications in this document (properties, identifiers, Lua interfaces of SC4SIM) are not affected by the review.
{{< /alert >}}

## Introduction

The SC4 System Integration Module (SC4SIM) is the integration engine for SimCity 4 plugins. Its DLL, `SC4SIM.dll`, adds game systems that any plugin can rely on: mixed residential, commercial and industrial buildings, a Manufacturing (I-M) zone, deathcare, the Afterlife statistics, advisor reward creators, extended graphs and data views, custom power poles, Advanced Water Management and a set of engine bug fixes. The SIM package adds the data files (exemplars, Lua scripts, UI and locale files) that these systems need.

This specification is the reference for authors who want their plugins to work with SC4SIM. It defines the exemplar properties SC4SIM reads, the identifiers it owns, the Lua interfaces it exposes, the data files it overrides, and the rules a plugin must follow so that the systems keep working for every player. It does not replace the SC4SIM source documentation, which describes the reverse engineering behind each feature, but it collects everything a content creator needs in one place.

{{< alert context="info" >}}
**OpenSC4.** Here this name means only a byte-for-byte decompilation of SimCity 4 1.1.641: source code that builds a program identical to the original. SC4SIM patches game code at fixed addresses, so it can work there only if the whole program matches, not just the single functions. Reimplementations, which replace the game with their own code, are not supported. This is a long-term goal, and each decompilation will be evaluated on its own (see [Requirements and Support](/docs/getting-started/requirements-and-support/#supported-game-versions)). In every case the package still requires an installed copy of SimCity 4: some of its files, such as the original graph definitions and parts of the Graphs window interface, are derived from the game. Content that follows this specification, instead of copying or patching Maxis files, is the easiest to keep compatible.
{{< /alert >}}

### Audience and assumptions

- Plugin authors who make lots and buildings (with PIM-X or by hand), Lua scripts, UI files or DLLs.
- Knowledge of the DBPF format, exemplars and their properties, TGI keys and the usual tools (iLive Reader, SC4 Reader, PIM-X) is assumed.
- Every identifier is hexadecimal and written `0x....`. A resource key is written Type / Group / Instance. "LTEXT" means a localized text resource (type `0x2026960B`).

### Versions covered

| Component | Version | Remarks |
| --- | --- | --- |
| SimCity 4 Deluxe / Rush Hour | 1.1.641 (Windows) | Every hook checks the game version and the bytes it patches. On any other version the hooks stay off. |
| `SC4SIM.dll` | 1.13.2 | Included in the SC4SIM package. The version is written on the first line of `SC4SIM.log`. |
| `SC4DataViewExtensions.dll` | 1.1 or later | Dependency of the Data Views panel and of `CAM_DataView.dat` ([Data views](/docs/tech-specs/sc4sim/data-views/)). Buttons created at run time for data views of other plugins, and the zone desirability legends, need the version of pull request #1 (UlisseWolf/sc4-data-view-extensions). |
| [New_Properties.xml (CAM Version)](/docs/tech-specs/new-properties/) | current | Defines every SC4SIM property for Reader and PIM-X. |

### Normative language

**Must** and **must not** mark requirements: a plugin that ignores them breaks a system for the player. **Should** marks a recommendation that avoids a known problem. **May** marks an option.

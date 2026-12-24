---
title : "Installing the Ordinances"
linkTitle: "Ordinances"
description: "Install Colossus Addon Mod - Ordinances and the two DLLs it needs."
lead: "Colossus Addon Mod - Ordinances revises the Maxis ordinances and adds new ones, so that city policy has a real influence on growth. It is required with every CAM controller and also works with SPAM and the vanilla game."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 4
draft: false
images: []
url: "docs/getting-started/installing-the-ordinances"
toc: true
---

## What you get

| File | What it does |
| --- | --- |
| `CAM_Ordinance.dat` | The new CAM ordinance (Paying Parking) and the Exemplar Patch cohorts that apply the CAM values to the Maxis ordinances. |
| `CAM_Maxis_Ordinance_Overhaul_Mod.dat` | The 19 revised Maxis ordinances, based on the Ordinance Overhaul Mod by MasterDwaine. |
| `CAM Ordinance Locale/CAM_Ordinance_Locale_en.dat` | The English names and descriptions of the ordinances. |
| `CAM Ordinance Locale/CAM_Ordinance_Locale_<code>.dat` | The same texts in 35 other languages, new in 4.0.0. Install them all: the game shows its own language and falls back to English. Most are machine translations, and corrections are welcome. |

What each ordinance does is in the [Ordinances feature guides](/docs/feature-guides/ordinances/).

## What you need

- The digital release of **SimCity 4 Deluxe (version 1.1.641)** on Windows or Linux. From version 2.5 onward, CAM works only with this version; on other systems it may malfunction and no support is given.
- [Custom Ordinance Exemplar Host DLL](https://community.simtropolis.com/files/file/36860-custom-ordinance-exemplar-host-dll/): needed for the new ordinances.
- [Resource Loading Hooks DLL](https://github.com/0xC0000054/sc4-resource-loading-hooks) (`SC4ResourceLoadingHooks.dll`): needed for Exemplar Patch.

The package has no models or textures, so it cannot cause brown boxes. It works with any of the three [RCI controllers](/docs/getting-started/installing-the-rci-controllers/).

## Manual installation

{{< manual-install pkg="cam:ordinances" >}}

1. Install the two DLLs listed above.
2. Download `Colossus_Addon_Mod_-_Ordinances_V_<version>.zip` from the [releases on GitHub](https://github.com/CAMTeam/Colossus-Addon-Mod-Ordinances/releases/latest) or from [Simtropolis](https://community.simtropolis.com/files/file/36878-colossus-addon-mod-ordinances/).
3. Remove any previous version of the Ordinances from your Plugins. [SC4 Cleanitol](https://community.simtropolis.com/files/file/35790-sc4-cleanitol/) is highly recommended.
4. Extract the `a_CAM` folder of the archive into `Documents\SimCity 4\Plugins\140-ordinances` (or the same folder of your custom Plugins location).
5. Start the game and open the Budget window: the ordinances are listed among the expenses, and Paying Parking, an income ordinance, among the income.

{{< alert context="success" >}}
**Check a download.** Releases on GitHub are built and signed by a GitHub workflow. With the [GitHub CLI](https://cli.github.com/) you can check that a zip comes from the repository: see [Releases](/docs/tech-specs/ordinances/source-and-build/#releases).
{{< /alert >}}

## Uninstalling

Repeal Paying Parking first, then save, close the game and delete the files of the package. Without the package, the Maxis ordinances return to their original values.

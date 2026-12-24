---
title : "Installing the Maxis Buildings Blocker"
linkTitle: "Maxis Buildings Blocker"
description: "Install Colossus Addon Mod - Maxis Buildings Blocker, so that only the CAM version of each building is in the build menus."
lead: "The Maxis Buildings Blocker removes 67 Maxis buildings from the build menus, so you always plop the CAM version. Install it together with SC4SIM."
date: 2026-12-05T00:00:00+01:00
lastmod: 2026-12-05T00:00:00+01:00
weight: 5
draft: false
images: []
url: "docs/getting-started/installing-the-maxis-buildings-blocker"
toc: true
---

## What you get

| File | What it does |
| --- | --- |
| `900-overrides/CAM/1 Blocker/CAM_Maxis_Buildings_Blocker.dat` | Removes 67 Maxis civic, park, reward, power and water buildings from the build menus and disables the Maxis Casino and Opera House lots. |

The full list of blocked buildings, and the CAM building that replaces each one, is in the [Maxis Buildings Blocker feature guide](/docs/feature-guides/maxis-buildings-blocker/).

## What you need

- The digital release of **SimCity 4 Deluxe (version 1.1.641)** on Windows or Linux. From version 2.5 onward, CAM works only with this version; on other systems it may malfunction and no support is given.
- [SC4 System Integration Module (SC4SIM)](/docs/getting-started/installing-sc4sim/) **4.0.1 or later**: it provides the CAM copies of the blocked buildings.

No DLL is required.

{{< alert context="warning" >}}
**Install it only with SC4SIM.** Without SC4SIM the blocked buildings have no CAM copy, so you could not build a library, a fire station or a power plant at all.
{{< /alert >}}

## Manual installation

{{< manual-install pkg="cam:maxis-buildings-blocker" >}}

1. Install [SC4SIM](/docs/getting-started/installing-sc4sim/) 4.0.1 or later.
2. Download `Colossus_Addon_Mod_-_Maxis_Buildings_Blocker_V_4.0.0.zip` from the [releases on GitHub](https://github.com/CAMTeam/Colossus-Addon-Mod-Maxis-Buildings-Blocker/releases/latest).
3. Extract the `900-overrides` folder of the archive into `Documents\SimCity 4\Plugins` (or the same folder of your custom Plugins location).
4. Check that the file is at `Plugins\900-overrides\CAM\1 Blocker\CAM_Maxis_Buildings_Blocker.dat`.

The folder `900-overrides` loads after the Maxis files and after SC4SIM, so the blocker has the last word on the Maxis buildings.

### Updating from SC4SIM 4.0.1

SC4SIM 4.0.1 already had a `CAM_Maxis_Buildings_Blocker.dat` in the same folder, which left several Maxis buildings, the power plants among them, in the menus. The new file has the same name and path: extract the archive and let it replace the old file.

{{< alert context="success" >}}
**Check a download.** Releases on GitHub are built and signed by a GitHub workflow. With the [GitHub CLI](https://cli.github.com/) you can check that a zip comes from the repository: see [Releases](/docs/tech-specs/maxis-buildings-blocker/source-and-build/#releases).
{{< /alert >}}

## Your existing cities

Buildings already in your cities are not affected: existing Maxis buildings stay where they are and keep working. The blocker only changes what you can build from now on.

## Uninstalling

Close the game and delete the `Plugins\900-overrides\CAM\1 Blocker` folder. The Maxis buildings come back in the menus the next time you start the game.

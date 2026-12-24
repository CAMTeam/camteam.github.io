---
title : "Installing SC4SIM"
linkTitle: "SC4SIM"
description: "Install the SC4 System Integration Module, its required DLLs and dependencies."
lead: "What you need, the installation steps, and how to check that SC4SIM works."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 2
draft: false
images: []
url: "docs/getting-started/installing-sc4sim"
toc: true
---

## What you need

- The digital release of **SimCity 4 Deluxe (version 1.1.641)** on Microsoft Windows or Linux. Disc versions and macOS are not supported: the DLL checks the game code and stays off on any other version. See [Requirements and support](/docs/getting-started/requirements-and-support/) for the supported versions.
- The DLLs and dependencies listed in [Required DLLs](#required-dlls) and [Dependencies](#dependencies).

{{< alert context="warning" >}}
**Back up first.** SC4SIM changes many systems of the game. Copy your regions before you install or update it, and try it in a test region before you open the cities you care about.
{{< /alert >}}

## Manual installation

{{< manual-install pkg="cam:sc4-system-integration-module" >}}

1. Open your Plugins folder: `Documents\SimCity 4\Plugins` (or your custom location).
2. Copy the `a_CAM` folder, `SC4SIM.dll` and `SC4SIM.ini` from the ZIP. `SC4SIM.dll` and `SC4SIM.ini` must stay in the top level of Plugins, not in a sub-folder.
3. Install the [required DLLs](#required-dlls) and the [dependencies](#dependencies).
4. Start the game and open a city in a test region.
5. Close the game and open `SC4SIM.log`, next to the DLL: it lists every feature that was switched on. If the file does not exist, the DLL was not loaded (see [Troubleshooting](/docs/reference/troubleshooting/)).

### Updating from an older version

- Delete `AdvancedWaterManagement.dll`, `SC4RemovePhantomBudgetItems.dll` and `SC4SeaportDemandCapFix.dll`: SC4SIM already contains them.
- Remove the older version of the package. If you used the separate Experimental package, remove it too: there is now only one SC4SIM. The `~Documents` folder of the ZIP has a Cleanitol list for nos.17's SC4 Cleanitol.
- Compare your `SC4SIM.ini` with the new one: options missing from your file use their default.

### Optional: toll booths

The Maxis Renewal toll booths come in two versions, MHW and PS, with the same lot IDs: install only one. Copy its files from the `Optional - Toll Booths (choose one)` folder into `Plugins\a_CAM\2 CAM Building`. With PS, `zMHO PropOverride.dat` must load after the NAM.

### Optional: Specialization Casino

The casinos after the Maxis Casino and the CSI Lab come with the Specialization Casino package, a separate optional download (see [Casinos and rewards](/docs/feature-guides/sc4sim/casinos-and-rewards/)).

### Optional: NEON

NEON, the power grid component, is a separate optional download. Install it if you want power plants to work as a real grid with base, intermediate and peak load (see [NEON](/docs/feature-guides/sc4sim/power/#neon-optional-download)). SC4SIM finds it by itself.

## Required DLLs

| DLL | Why you need it |
| --- | --- |
| `SC4SIM.dll` (included) | The engine of everything in this documentation. |
| Transparent Texture Fix | Prevents the water bug. |
| Submenus DLL | The submenus of the build menus (Cemeteries, Crematoria, Casinos and so on). |
| Query Tool UI Extensions | The extended query windows and tool tips. |
| Lua Extensions DLL | Lua functions used by the advisor scripts. |
| Lua Sandbox DLL | Runs the scripts safely. |
| Custom Budget Departments | The Deathcare and Casino lines of the budget. |
| Resource Loading Hooks | Needed by the I-R exemplar patch. |
| Data View Extensions 1.1 or later | The Data Views panel with pages and the Deathcare map. Remove `z_DataView - TransientAura.dat` if you have it. The newest version also gives a button to the maps of other mods. |
| Legalize Gambling Ordinance Upgrade | The casino specialization (Maxis Casino and the optional Specialization Casino package). |

## Dependencies

These files make the buildings look right (no brown boxes, no missing textures). For a full installation:

- [Colossus Addon Mod - Maxis Buildings Blocker](/docs/getting-started/installing-the-maxis-buildings-blocker/) (only the updated version of each Maxis building in the menus).
- Universal Commercial CAP Fix, Maxis Prop Names and Query Fix, Scoty Zoning Mod, Save Warning, I-R Fix.
- BSC Common Dependencies Pack (SC4D LEX Legacy), CP's SCILT (one version only), PEG MTP Super Pack, SHK Parking Pack, NUTs Props Pack A v2, JENX-Porkie Expanded Porkie Props, Paeng Textures V104, the Maxis Parthenon and Stonehenge plugins, PEG Security Fencing Kit, Real RailWay Reskin 3rd Party Lot Support.
- BSC No Maxis (I-D, I-M and I-HT files), loaded after `a_CAM`, so that only the new industrial lots grow.

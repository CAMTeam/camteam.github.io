---
title : "Installing the Universal CAP Fix"
linkTitle: "Universal CAP Fix"
description: "Install Colossus Addon Mod - Universal Commercial CAP Fix and choose one of its two variants."
lead: "The Universal Commercial CAP Fix lets the Real Highway and mass transit connections to your neighbours raise commercial demand as they should. It works with CAM, SPAM and the vanilla game."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 6
draft: false
images: []
url: "docs/getting-started/installing-the-universal-cap-fix"
toc: true
---

## What you get

| File | What it does |
| --- | --- |
| `CAM/0 Universal Fixes/CAM_Universal_CAP_Fix_Vanilla.dat` | **Vanilla** variant: close to the original game, with the essential fix for the Real Highway. |
| `CAM/0 Universal Fixes/CAM_Universal_CAP_Fix_Radical.dat` | **Radical** variant: a less car-centric game, where railways, subways, elevated rail and monorail give much more commercial demand. |

Each file holds one Exemplar Patch cohort. What the two variants change is in the [Universal CAP Fix feature guide](/docs/feature-guides/universal-cap-fix/).

## What you need

- The digital release of **SimCity 4 Deluxe (version 1.1.641)** on Windows or Linux. From version 2.5 onward, CAM works only with this version; on other systems it may malfunction and no support is given.
- [Resource Loading Hooks DLL](https://community.simtropolis.com/files/file/36242-resource-loading-hooks-dll-for-simcity-4/) (`SC4ResourceLoadingHooks.dll`): needed for Exemplar Patch.

The package has no models or textures, so it cannot cause brown boxes. It works with any of the three [RCI controllers](/docs/getting-started/installing-the-rci-controllers/) and with non-CAM controllers.

## Manual installation

{{< manual-install pkg="cam:universal-commercial-cap-fix" >}}

1. Install the Resource Loading Hooks DLL.
2. Download `Colossus_Addon_Mod_-_Universal_Commercial_CAP_Fix.zip` from the [releases on GitHub](https://github.com/CAMTeam/Colossus-Addon-Mod-Universal-Commercial-CAP-Fix/releases/latest), or install it with [sc4pac](https://memo33.github.io/sc4pac/).
3. Extract the `CAM` folder of the archive into `Documents\SimCity 4\Plugins` (or the same folder of your custom Plugins location).
4. In `Plugins\CAM\0 Universal Fixes`, delete the variant you do **not** want: keep either `CAM_Universal_CAP_Fix_Vanilla.dat` or `CAM_Universal_CAP_Fix_Radical.dat`.

{{< alert context="warning" >}}
**One variant only.** Both files patch the same values: with both installed, only one of them is used and you cannot tell which.
{{< /alert >}}

### Updating from the hand-made archive

The Radical variant of the first, hand-made archive was called `CAM_Universal_CAP_Fix._Radical.dat`. Delete that file when you update, otherwise the old Radical values stay loaded next to the new files.

{{< alert context="success" >}}
**Check a download.** Releases on GitHub are built and signed by a GitHub workflow. With the [GitHub CLI](https://cli.github.com/) you can check that a zip comes from the repository: see [Releases](/docs/tech-specs/universal-cap-fix/source-and-build/#releases).
{{< /alert >}}

## Switching variant or uninstalling

You can switch variant or remove the fix at any time: close the game, replace or delete the `.dat` file and start the game again. The values are read when the game starts, and your cities are not changed. Without the fix, the values of your RCI controller apply again.

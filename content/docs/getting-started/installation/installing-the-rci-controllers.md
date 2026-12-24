---
title : "Installing the RCI Controllers"
linkTitle: "RCI Controllers"
description: "Choose and install one of the three CAM RCI controllers: CAM, CAM-SPAM or CAM-Vanilla."
lead: "The RCI controller is the core of the Colossus Addon Mod: it defines the demand sources, the growth stages, the census groups and the simulator tuning that drive how a city grows. Three controllers exist; you install only one."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 3
draft: false
images: []
url: "docs/getting-started/installing-the-rci-controllers"
toc: true
---

## Which controller?

| Controller | Version | File | Choose it if you want |
| --- | --- | --- | --- |
| [CAM Controller](/docs/feature-guides/rci-controllers/cam-growth-stages/) | 3.1.1 | `CAM_Controller.dat` | The full CAM simulation: residential and commercial up to stage 15, industry and farms up to stage 10, larger demand ranges, stricter growth. |
| [CAM-SPAM Controller](/docs/feature-guides/rci-controllers/cam-spam-controller/) | 3.1.1 | `CAM_SPAM Controller.dat` | The SimPeg Agricultural Mod (SPAM) farming, with the classic Maxis RCI simulation and the CAM fixes. |
| [CAM-Vanilla Controller](/docs/feature-guides/rci-controllers/cam-vanilla-controller/) | 3.1.1 | `CAM_Vanilla Controller.dat` | The classic Maxis growth, with the CAM fixes and without the farm changes. |

The full comparison is in [Choosing a controller](/docs/feature-guides/rci-controllers/#choosing-a-controller).

{{< alert context="warning" >}}
**Only one controller.** The three files define the same exemplars: install one and remove the others.
{{< /alert >}}

## What you need

- The digital release of **SimCity 4 Deluxe (version 1.1.641)** on Windows or Linux. From version 2.5 onward, CAM works only with this version; on other systems it may malfunction and no support is given. See [Requirements and support](/docs/getting-started/requirements-and-support/) for the supported versions.
- The [SC4 System Integration Module](/docs/getting-started/installing-sc4sim/): an essential dependency of CAM.
- [Colossus Addon Mod - Ordinances](/docs/getting-started/installing-the-ordinances/), which enhances and expands the ordinances: required with every CAM controller.
- Recommended: [Colossus Addon Mod - Universal Commercial CAP Fix](/docs/getting-started/installing-the-universal-cap-fix/), which lets Real Highway and mass transit connections create commercial demand.

The controllers need no DLL of their own.

## Manual installation

{{< manual-install pkg="cam:colossus-addon-mod" >}}

1. Download the released archive of the controller you chose, or build it from the [source](/docs/tech-specs/rci-controllers/source-and-build/).
2. Remove any previous CAM version from your Plugins. [SC4 Cleanitol](https://community.simtropolis.com/files/file/35790-sc4-cleanitol/) is highly recommended.
3. Copy the `a_CAM` folder into `Documents\SimCity 4\Plugins` (or your custom Plugins folder). The controller goes in `a_CAM\0 CAM Controller\`.
4. Start the game and open a city in a test region.

## Existing regions

The CAM Controller changes how lots develop. You can keep playing an existing region, with some care (from the CAM 1.0 and 2.1 manuals):

- Most existing stage 8 buildings are not CAMpatible and often hold more people than they should. They may not upgrade until the city is large enough to support stage 12 or 13 buildings.
- Demand problems your region already has will probably be harder to handle after installing CAM.
- Eternal commuters come from poorly placed neighbour connections, mostly in the corners of a city: commuters cross into the next city, find no jobs near the edge and go on, in a circle. CAM's higher stages make it worse.

For a new start, a fresh region is the safest choice.

## Uninstalling

Before removing CAM, run `IMZoneRevert` and rezone the developed Manufacturing lots (see [Removing SC4SIM from a city](/docs/reference/troubleshooting/#removing-sc4sim-from-a-city)). Then save, close the game and delete the `a_CAM` folder.

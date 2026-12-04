---
title : "Troubleshooting"
description: "What to do when SC4SIM does not work as expected, and how to remove it from a city."
lead: "The most common problems, how to remove SC4SIM from a city, and where to get help."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 3
draft: false
images: []
url: "docs/reference/troubleshooting"
toc: true
---

## Common problems

| Problem | What to do |
| --- | --- |
| No `SC4SIM.log` next to the DLL. | The DLL is not loaded: check that `SC4SIM.dll` is in the top level of Plugins and that you have the digital version 1.1.641. |
| Brown boxes or missing textures. | A dependency is missing: install the list of [Dependencies](/docs/getting-started/installing-sc4sim/#dependencies). |
| A feature stopped working after installing a mod. | The mod may bundle a DLL that SC4SIM replaces (for example `AdvancedWaterManagement.dll`). Remove it; the log names it. |
| A new graph is empty. | Wait for the start of the next game month. Graphs record from the month after you install. |
| A water pump shows 0% efficiency. | It is too far from the water: rebuild it closer (8 tiles for fresh water, 10 for sea water). `ScanPumps` lists them all. |
| Health keeps falling in one area. | Open the Deathcare map: the area is probably outside every cemetery and crematorium radius. |
| Funding sliders at 0% or 120%. | Type `FundingReset` (see [Phantom funding sliders](/docs/feature-guides/sc4sim/game-fixes/#phantom-funding-sliders)). |
| I-M buildings do not grow. | Make sure the zone is Manufacturing Industrial (burnt orange) and that the city has manufacturing demand and freight connections. |
| Data view arrows are grey squares. | Install Data View Extensions 1.1 and the current `CAM_DataView.dat`. |

## Removing SC4SIM from a city

1. Run `IMZoneRevert` and rezone the developed Manufacturing lots with the Dense Industrial tool.
2. Save the city, close the game and remove the package.
3. Cities keep working; the Afterlife totals and the new graph lines are no longer shown.

## Getting help

Post in the [Colossus Addon Mod support thread](https://community.simtropolis.com/forums/topic/763958-colossus-addon-mod-development-and-support/) on Simtropolis and attach `SC4SIM.log`, your plugin list and the steps to reproduce the problem.

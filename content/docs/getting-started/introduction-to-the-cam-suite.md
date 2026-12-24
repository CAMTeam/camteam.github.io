---
title : "Introduction to the CAM Suite"
description: "What the CAM Suite is, what each component does and what changes in your game."
lead: "The CAM Suite is the Colossus Addon Mod with all its components: they make SimCity 4 grow larger and run deeper, without changing what you love about it."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-24T00:00:00+01:00
weight: 1
draft: false
images: []
url: "docs/getting-started/introduction-to-the-cam-suite"
aliases: ["/docs/getting-started/introduction-to-sc4sim/"]
toc: true
---

You build, zone and balance your budget as always, but your city can grow further, has more to take care of and gives you more ways to see how it is doing.

## What is in the suite

| Component | In one line |
| --- | --- |
| **SC4SIM** | The base of the suite: new game systems, graphs and maps, and fixes for old bugs of the game. |
| **RCI Controllers** | How your city grows: demand, growth stages, jobs and education. You choose one of three. |
| **Ordinances** | The Maxis ordinances with new costs and effects, plus new ones. |
| **Maxis Buildings Blocker** | Only the CAM version of each building in the build menus. |
| **Universal CAP Fix** | Highways and mass transit to your neighbours raise commercial demand as they should. |
| **NEON** (optional) | A real power grid, with base, intermediate and peak load. |
| **Specialization Casino** (optional) | A chain of casino rewards after the Maxis Casino. |

SC4SIM also works on its own, for players who like an almost vanilla game. [Components](/components/) has the details and the source code of each part.

## What SC4SIM changes in your game

| Area | What you get |
| --- | --- |
| Zoning | A [Industrial Revolution Mod](/docs/feature-guides/sc4sim/industrial-revolution-mod/) with a Manufacturing (I-M) zone of its own, and [buildings that mix homes, shops and factories](/docs/feature-guides/sc4sim/mixed-buildings/). |
| Utilities | Fifteen [power plant](/docs/feature-guides/sc4sim/power/) types, each with its own line in the Power graph (a real power grid with the optional NEON download), fresh and salt [water pumps](/docs/feature-guides/sc4sim/water-and-garbage/), the Sewage Sanitizer, the incinerator, realistic power poles and power lines that follow your roads at any angle. |
| Health | [Deathcare](/docs/feature-guides/sc4sim/deathcare/): cemeteries and crematoria with a service radius and a capacity. Leave the dead uncollected and your neighbourhoods get sick. |
| Fun | [The Afterlife](/docs/feature-guides/sc4sim/deathcare/#the-afterlife) (who goes to Heaven and who to Hell, with news headlines) and the [casino specialization](/docs/feature-guides/sc4sim/casinos-and-rewards/) (the Maxis Casino, and a chain of casino rewards with the optional Specialization Casino download). |
| Information | A redesigned [Graphs window](/docs/feature-guides/sc4sim/graphs-and-data-views/) with 28 graphs on two pages and a Data Views panel with pages and new maps. Graphs and maps added by other mods get their own button automatically. |
| Fixes | [Long-standing bugs](/docs/feature-guides/sc4sim/game-fixes/) of the game fixed: high-tech industry with no $$$ jobs, funding sliders that drift to 0% or 120%, budget items of removed buildings, seaports losing industrial demand. |

## Where to go next

1. [Requirements and Support](/docs/getting-started/requirements-and-support/): check that your game is supported.
2. [Installation Order](/docs/getting-started/installation-order/): what to install, and in which order.
3. [Your First City with the CAM Suite](/docs/getting-started/your-first-city/): what you will notice in the game.

Then read the [Feature Guides](/docs/feature-guides/) when you meet a system in your city, and the [Reference](/docs/reference/) for cheats, settings and troubleshooting. Green boxes are gameplay tips; yellow boxes are things to know before you act.

{{< alert context="warning" >}}
**Controller review.** The CAM Controller, the CAM-SPAM Controller and the CAM-Vanilla Controller are going through a general review: each one is being compared, byte by byte, with the decompiled code of the game, to find anything that does not work the way the game expects. Until the review is complete, some values and behaviours of the controllers (thresholds, costs, rewards, advisor messages) may change from one release to the next. Your cities stay compatible; just expect some balancing to shift after an update.
{{< /alert >}}

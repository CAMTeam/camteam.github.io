---
title : "Introduction to SC4SIM"
description: "What the SC4 System Integration Module changes in your game."
lead: "The SC4 System Integration Module (SC4SIM) makes SimCity 4 deeper without changing what you love about it."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 1
draft: false
images: []
url: "docs/getting-started/introduction-to-sc4sim"
toc: true
---

You build, zone and balance your budget as always, but your city now has more to take care of and more ways to see how it is doing. SC4SIM works for players of big mod packs as well as for players who like an almost vanilla game.

{{< alert context="info" >}}
**OpenSC4.** SC4SIM is also designed as a building block for a future open reimplementation of SimCity 4, such as an OpenSC4. Such a project could not ship the original game files, which are copyrighted, so SC4SIM describes its systems with its own documented data, which an open engine could read in place of the Maxis files. This is a long-term goal: today SC4SIM still needs an installed copy of SimCity 4.
{{< /alert >}}

{{< alert context="warning" >}}
**Controller review.** The CAM Controller, the CAM-SPAM Controller and the CAM-Vanilla Controller are going through a general review: each one is being compared, byte by byte, with the decompiled code of the game, to find anything that does not work the way the game expects. Until the review is complete, some values and behaviours of the controllers (thresholds, costs, rewards, advisor messages) may change from one release to the next. Your cities stay compatible; just expect some balancing to shift after an update.
{{< /alert >}}

## What changes in your game

| Area | What you get |
| --- | --- |
| Zoning | A [Industrial Revolution Mod](/docs/feature-guides/sc4sim/industrial-revolution-mod/) with a Manufacturing (I-M) zone of its own, and [buildings that mix homes, shops and factories](/docs/feature-guides/sc4sim/mixed-buildings/). |
| Utilities | Fifteen [power plant](/docs/feature-guides/sc4sim/power/) types, each with its own line in the Power graph (a real power grid with the optional NEON download), fresh and salt [water pumps](/docs/feature-guides/sc4sim/water-and-garbage/), the Sewage Sanitizer, the incinerator, realistic power poles and power lines that follow your roads at any angle. |
| Health | [Deathcare](/docs/feature-guides/sc4sim/deathcare/): cemeteries and crematoria with a service radius and a capacity. Leave the dead uncollected and your neighbourhoods get sick. |
| Fun | [The Afterlife](/docs/feature-guides/sc4sim/deathcare/#the-afterlife) (who goes to Heaven and who to Hell, with news headlines) and the [casino specialization](/docs/feature-guides/sc4sim/casinos-and-rewards/) (the Maxis Casino, and a chain of casino rewards with the optional Specialization Casino download). |
| Information | A redesigned [Graphs window](/docs/feature-guides/sc4sim/graphs-and-data-views/) with 28 graphs on two pages and a Data Views panel with pages and new maps. Graphs and maps added by other mods get their own button automatically. |
| Fixes | [Long-standing bugs](/docs/feature-guides/sc4sim/game-fixes/) of the game fixed: high-tech industry with no $$$ jobs, funding sliders that drift to 0% or 120%, budget items of removed buildings, seaports losing industrial demand. |

## Reading this documentation

[Installing SC4SIM](/docs/getting-started/installing-sc4sim/) and [Your first city](/docs/getting-started/your-first-city-with-sc4sim/) get you started. The [Feature Guides](/docs/feature-guides/sc4sim/) describe the gameplay, one system at a time: read them when you meet the system in your city. The [Reference](/docs/reference/) section has the game fixes, cheats and settings, and troubleshooting. Green boxes are gameplay tips; yellow boxes are things to know before you act.

Version covered: **SC4SIM.dll 1.13.0**, SIM Experimental package 4062.1102, SimCity 4 Deluxe / Rush Hour 1.1.641 (digital release, Windows or Linux). Edition: November 2026. Author: Ulisse Wolf.

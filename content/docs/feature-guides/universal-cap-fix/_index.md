---
title : "Universal CAP Fix"
description: "How the Universal Commercial CAP Fix changes the commercial demand created by connections to your neighbours."
summary: "The Real Highway fix, the Vanilla and Radical variants and how to choose between them."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
draft: false
images: []
weight: 30
url: "docs/feature-guides/universal-cap-fix/"
toc: true
---

Commercial demand in SimCity 4 has a ceiling, the **commercial CAP**: however many residents you have, commercial zones stop growing when the CAP is reached. Connections to neighbour cities raise the CAP ("CAP relief"): each type of road, rail or transit line that crosses the city border adds its own amount.

**Colossus Addon Mod - Universal Commercial CAP Fix** is the zero-day patch for that table of values. It works with CAM, SPAM and the vanilla game, and with any RCI controller. Install it as described in [Installing the Universal CAP Fix](/docs/getting-started/installing-the-universal-cap-fix/).

## The Real Highway problem

The Real Highway (RHW) of the Network Addon Mod is built on the game's *Dirty Road* network, which Maxis left almost unused. Its CAP relief in the base game is only **1,000**, a hundredth of a Maxis highway: a city connected to its neighbours by RHW gets almost no commercial demand from them. Both variants raise it to **50,000**.

## The two variants

Install **one** of them.

- **Vanilla** keeps the game close to the original: the RHW fix, and the Maxis values for every other network.
- **Radical** makes the game less car-centric: railways, subways, elevated rail and monorail give much more CAP relief, close to a highway, while streets and one-way roads give some and water pipes and power lines take a little.

| Neighbour connection | Base game | Vanilla | Radical |
| --- | ---: | ---: | ---: |
| Road | 10,000 | 10,000 | 10,000 |
| Avenue | 20,000 | 20,000 | 20,000 |
| Street | 0 | 0 | 10,000 |
| One-way road | 0 | 0 | 10,000 |
| Real Highway (Dirty Road) | 1,000 | **50,000** | **50,000** |
| Elevated highway | 100,000 | 100,000 | 100,000 |
| Ground highway | 100,000 | 100,000 | 100,000 |
| Railroad | 10,000 | 10,000 | **60,000** |
| Subway | 20,000 | 20,000 | **80,000** |
| Elevated rail (light rail) | 20,000 | 20,000 | **80,000** |
| Monorail (high-speed rail) | 20,000 | 20,000 | **80,000** |
| Water pipe | 0 | 0 | -1,000 |
| Power line | 0 | 0 | -1,000 |

"Base game" is the value of the CAM-Vanilla and CAM-SPAM controllers, the same as Maxis. Values for railroad and mass transit are raised in the Radical variant of version 1.0.0.

{{< alert context="warning" >}}
**Values under review.** According to an analysis of the game code (SimCity 4 1.1.641), not yet confirmed in game, the simulation reads only some entries of the table: subway, elevated rail and monorail all use the subway value, the two highways use the elevated highway value, and the street, one-way road, water pipe and power line values seem to be ignored. See [CAP data](/docs/tech-specs/universal-cap-fix/cap-data/).
{{< /alert >}}

## Choosing a variant

| You want… | Install |
| --- | --- |
| The game as Maxis designed it, with RHW working | Vanilla |
| A city that grows on rail and mass transit, not only on highways | Radical |
| The same values as the CAM Controller for RHW | either: both give 50,000 |

{{< alert context="success" >}}
**Radical variant tip.** Connect your city to its neighbours by railway and by subway, elevated rail or monorail early on: in the Radical variant each of these connections raises the commercial CAP almost as much as a highway, without the traffic.
{{< /alert >}}

The fix changes only how much demand neighbour connections create. Your commercial zones still need customers, jobs and traffic access, as set by your [RCI controller](/docs/feature-guides/rci-controllers/).

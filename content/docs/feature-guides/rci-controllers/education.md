---
title : "Education"
description: "How Sims gain and lose education in the CAM controllers, and how to use schools, libraries and museums to choose the workforce your city gets."
lead: "Education decides which jobs your Sims want. In all three CAM controllers Sims gain education step by step from each kind of school, lose it slowly, and every generation goes back to school."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 7
draft: false
images: []
url: "docs/feature-guides/rci-controllers/education"
toc: true
---

## Why education matters

Each residential building has an **education quotient (EQ)** from 0 to 200, the average education of the Sims living there. The workforce drives of the controller split it into four bands, and each band looks for different jobs:

| Band | EQ | Roughly equivalent to | Jobs these Sims look for |
| --- | --- | --- | --- |
| EQ1 | 0 - 50 | no schooling | dirty industry (I-D), farms, CS$ services |
| EQ2 | 50 - 100 | elementary school | manufacturing (I-M), CS$$ services, some CO$$ |
| EQ3 | 100 - 150 | elementary and high school | manufacturing, high tech (I-HT), CO$$ offices |
| EQ4 | 150 - 200 | elementary, high school and college | high tech, CO$$ and CO$$$ offices |

The exact shares by wealth and band are in the workforce tables of each controller (see [Demand and workforce](/docs/feature-guides/rci-controllers/cam-demand-and-workforce/)). The point is simple: **the education you provide decides the industry and commerce your city can grow**. Highly educated Sims stop asking for dirty and manufacturing jobs; Sims without schools never fill high-tech plants and offices.

Industries already built rarely leave when demand turns: an educated city keeps its old factories, but no new ones grow.

## How a Sim's education changes

The residential simulator sets four things:

| Setting | Base game | CAM controllers |
| --- | --- | --- |
| Starting age and EQ of new residents | R$ 25 years, EQ 20; R$$ 30, EQ 40; R$$$ 35, EQ 60 | same |
| EQ decay (education forgotten without schools) | 0.2 a month: 24 points in ten years | **0.1 a month: 12 points in ten years** |
| Age of a household when its Sims reach life expectancy | reset to 40 | **reset to 25** |
| Education kept at that reset | 80% | 80% |

The last two lines need an explanation. SimCity 4 has no children who grow up: when the Sims of a building reach their life expectancy, the game "reincarnates" them, resetting their age and keeping part of their education.

- **In the base game** the new generation starts at age 40, too old for elementary school, so an elementary school only ever educates the first residents of a neighbourhood. After one generation the average age of a stable city moves from about 40 to about 60, and old neighbourhoods have empty schools.
- **In the CAM controllers** the new generation starts at age 25, the age of new R$ residents, so every generation passes through the schools again, in the same order: elementary, then high school, then college.

The decay is halved because at 0.2 a month a Sim with a college education would fall to elementary level within a 40-year career; at 0.1 a month it falls about one band.

## What each building does

Each school multiplies its **EQ boost** by its **effectiveness** at the age of the household. The product, shown below, is roughly the EQ gained over ten years in that age bracket. CAM lowers the boosts so that each level of school adds about 60 points, a little more than one band, instead of taking Sims almost to the top on its own.

| Building | Ages 20 | 30 | 40 | 50 | 60 | 70 | 80 | Radius | Students |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Elementary school, base game | 120 | 120 | 12 | 0 | 0 | 0 | 0 | 384 m | 500 |
| Elementary school, CAM | 42.5 | 42.5 | 9.4 | 0 | 0 | 0 | 0 | 384 m | 500 |
| High school, base game | 0 | 12 | 120 | 60 | 0 | 0 | 0 | 512 m | 750 |
| High school, CAM | 0 | 20 | 40 | 4 | 0 | 0 | 0 | 512 m | 750 |
| City college, base game | 0 | 12 | 36 | 120 | 60 | 12 | 0 | 5,800 m | 7,000 |
| City college, CAM | 0 | 4 | 12 | 40 | 20 | 4 | 0 | 5,800 m | 7,000 |
| Library, base game | 9 | 9 | 9 | 9 | 9 | 7.5 | 6 | 512 m | 30,000 |
| Library, CAM | 1.5 | 1.5 | 1.5 | 6 | 6 | 3 | 1.5 | 512 m | 30,000 |
| Museum, base game | 12 | 12 | 12 | 12 | 30 | 60 | 120 | 5,800 m | 900 |
| Museum, CAM | 1 | 1 | 1 | 1 | 2 | 3.5 | 3.5 | 5,800 m | 7,000 |
| Private school, base game | 150 | 150 | 150 | 75 | 0 | 0 | 0 | 512 m | 1,000 |
| Private school, CAM | 45 | 45 | 45 | 22.5 | 0 | 0 | 0 | | |

The large elementary school (680 m, 3,000 students) and the large high school (820 m, 4,500 students) have the same boost and effectiveness as the small ones. Custom schools made with [New_Properties.xml](/docs/tech-specs/new-properties/) get the same boosts and effectiveness; their radius and capacity grow with the size of the building.

- **Libraries** no longer teach: they slow the decay of adults, mostly between 50 and 60.
- **Museums** were the strongest building of the base game: with a library, a museum alone turned every Sim of the map into a genius by old age. CAM keeps their large radius but makes them a small help for older Sims.
- **Private schools** teach from elementary to junior college, a little better than public schools.
- The CAM library and museum have the **park and landmark effects** of a medium park and a medium plaza: they make nearby homes more attractive.

## Planning education

Each level of school sets the band your Sims reach:

| You build | Sims reach | And keep it |
| --- | --- | --- |
| nothing | EQ1 | always |
| elementary school | EQ2 | until decay sets in, after 40 |
| elementary and high school | EQ3 in about 20 years | for life, with a library and a museum |
| elementary, high school and college | EQ4 | for life, with a library and a museum |

So you choose your city's economy with your schools: elementary schools only for a dirty-industry and farming town, high schools for a manufacturing city, colleges for high tech and offices. A neighbourhood without a library or museum slips about one band towards the end of its Sims' lives.

{{< alert context="success" >}}
**Mix the ages.** A neighbourhood built all at once ages all at once: when its Sims reach life expectancy together, its EQ drops by a fifth in one go, and the new generation needs years of schooling to climb back. Zone a school's catchment area a little at a time, over several years, and the dips become small. Cities grown slowly usually have the right mix already; the Education graph shows you where the waves are.
{{< /alert >}}

{{< alert context="warning" >}}
**Schools already built.** A school keeps the values it had when it was plopped. After changing the education values of your game (a new controller, a new version of New_Properties.xml or rebuilt lots), bulldoze the schools, libraries and museums of existing cities and plop them again: buildings placed with other values can leave the funding sliders broken (see [Phantom funding sliders](/docs/feature-guides/sc4sim/game-fixes/#phantom-funding-sliders)).
{{< /alert >}}

The university, the main library, the major art museum and the opera house keep their base-game values.

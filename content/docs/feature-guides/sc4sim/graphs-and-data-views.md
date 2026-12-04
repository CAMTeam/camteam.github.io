---
title : "Graphs and Data Views"
description: "The redesigned Graphs window and the Data Views panel with pages and new maps."
lead: "28 graphs on two pages, and maps that the base game hides or does not have."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 10
draft: false
images: []
url: "docs/feature-guides/sc4sim/graphs-and-data-views"
toc: true
---

## The Graphs window

The Graphs window now has two pages (arrows in the bottom right corner) and is slightly wider, so long names fit. New graphs are marked "new"; Maxis graphs with more lines are marked "+".

| Page | Population, health, education | Government, economy, transport | Services, environment |
| --- | --- | --- | --- |
| 1 | Jobs & Pop. (+), RCI Demand, Population by Age, Life Expectancy (+), Education (+), Education by Age | Mayor Rating, Funds (+), City Income/Expenses (+), Res. Avg. Income, Commute Time, Traffic Volume | Crime (+), Power (+), Water (+), Garbage (+), Pollution (+) |
| 2 | Population R/C/I (new), Demand Forecast (new), Health (new), Afterlife (new) | Tax Rates (new), Mass Transit (new), Traffic Congestion (new) | Police & Jails (new), Fire Protection (new), Power Grid (new), Water Grid (new) |

**Graphs from other mods.** A mod that adds a graph does not need anything else: its button appears by itself in the Graphs window, on the page and in the column the mod chooses, and works like the Maxis buttons. If the mod adds more graphs than fit on page 2, a third page appears.

### Graphs worth watching

| Graph | What it tells you |
| --- | --- |
| Power | How much each type of plant produces, and the energy you buy from or sell to your neighbours. |
| Power Grid | Base, intermediate and peak load; with the optional NEON, also the load balance and free capacity of your grid. |
| Water / Water Grid | Water by source, wastewater treated and recycled; demand, surplus, burst pipes. |
| Demand Forecast | Where R, C and I demand is heading, before it shows in the RCI bars. |
| Funds / City Income | Loans, borrowing limit, tax income, neighbour deals and loan payments. |
| Tax Rates | All 12 tax rates over time: see the effect of every change you made. |
| Health | Coverage, average health, hospital occupancy; the best and worst neighbourhood in Life Expectancy. |
| Police & Jails | Crimes, arrests, police efficiency and jail occupancy. |
| Traffic Congestion | Congestion of every network and potholes. |
| Pollution | Air, water, garbage and radiation in one graph. |

## The Data Views panel

The Data Views panel also has pages. Page 1 keeps the Maxis layout; page 2 adds maps that the base game hides or does not have:

- **Moisture**: where farms grow best;
- **Residential, Commercial Service, Commercial Office and Industrial Desirability**: where each type wants to grow, before you zone. Each map now has a legend, from red (low desirability) to green (high), like the desirability maps of the Maxis Desirability button;
- **Park Aura, Landmark Aura, Transient Aura**: the effect of parks, landmarks and events;
- **Deathcare**: where the uncollected dead are.

The base game also hides a Crime and a Flammability map. They show the same information as the Crime and Fire Hazard buttons of page 1, without a legend (Flammability even shows nothing at all), so they have no button: use the page 1 buttons instead.

**Maps from other mods.** With the newest Data View Extensions, a mod that adds a map gets its button automatically on page 2 or later, without replacing the panel.

{{< alert context="success" >}}
**Tip.** Look at the desirability maps before zoning a new district: zone where the map is brightest for the type you want, and you will see buildings grow much faster.
{{< /alert >}}

Modders: see [Graphs window](/docs/tech-specs/sc4sim/graphs-window/) and [Data views](/docs/tech-specs/sc4sim/data-views/) in the Tech Specs.

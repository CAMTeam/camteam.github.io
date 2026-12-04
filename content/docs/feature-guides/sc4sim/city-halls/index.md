---
title : "City Halls"
description: "Four city halls, from a Village Hall available from day one to the Metropolis Hall, and the data panel that shows how your city is doing at a glance."
lead: "SimCity 4 shipped with three city halls, but only the first could ever be built. SC4SIM unlocks all of them, adds a Village Hall for new towns, and turns the query window of every hall into a data panel with the key figures of your city."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 9
draft: false
images: []
url: "docs/feature-guides/sc4sim/city-halls"
toc: true
---

## The four halls

Maxis made three city halls of growing size, but left the code that unlocks the second and third disabled, so the base game only ever offers the first. SC4SIM includes the City Halls package of ModPacc Zero, by CoriBoom and Cyclone Boom: the three Maxis halls, re-lotted so their props no longer spill onto the streets around them, and a new fourth one, the Village Hall.

| | Village Hall | Town Hall | City Hall | Metropolis Hall |
| --- | --- | --- | --- | --- |
| Available | always | 15,500 residents | 31,000 residents, mayor rating 45 | 62,000 residents, mayor rating 50 |
| Plop cost | §4,250 | §17,000 | §62,000 | §67,000 |
| Monthly cost | §60 | §150 | §280 | §550 |
| Jobs (R$ / R$$ / R$$$) | 0 / 1 / 0 | 2 / 13 / 1 | 4 / 31 / 2 | 10 / 68 / 5 |
| Landmark effect | +10 over 14 tiles | +30 over 18 tiles | +50 over 22 tiles | +70 over 26 tiles |
| Power / water | 0 MWh / 1 m³ | 10 MWh / 20 m³ | 25 MWh / 50 m³ | 37 MWh / 74 m³ |

All four are in the **Rewards** menu, grouped together. The landmark effect makes nearby land more attractive to offices and shops and has no effect on homes and industry.

{{< img-simple src="village-hall.jpg" caption="Village Hall: a small brick hall for a new town, available from the first day." >}}

{{< img-simple src="town-hall.jpg" caption="Town Hall, the first Maxis city hall, re-lotted." >}}

{{< img-simple src="city-hall.jpg" caption="City Hall, the second Maxis hall." >}}

{{< img-simple src="metropolis-hall.jpg" caption="Metropolis Hall, the third and largest." >}}

## Building them

Each hall depends only on population and mayor rating: you do not have to build the smaller halls first. A city that already meets the requirements of the Metropolis Hall can place it straight away, or place all four if you like. Each hall can be built once per city.

The halls also take pressure off your growth caps: offices and industry can grow further when a hall is in place.

| Cap relief | Village Hall | Town Hall | City Hall | Metropolis Hall |
| --- | --- | --- | --- | --- |
| CO$$ and CO$$$ | 375 each | 1,500 each | 2,500 each | 5,000 each |
| I-D | 125 | 500 | 500 | 500 |
| I-M | 125 | 500 | 500 | 1,000 |
| I-HT | 0 | 0 | 1,000 | 2,000 |

When a hall is not yet available, hovering over its icon in the Rewards menu shows what it needs.

{{< img-simple src="reward-menu.jpg" caption="The halls grouped in the Rewards menu, with the description of the Metropolis Hall." >}}

{{< alert context="success" >}}
**Moving an old Town Hall.** The base game unlocked the first hall at 12,500 residents and a mayor rating of 20. If your city has a Town Hall placed under those rules but fewer than 15,500 residents, you can still bulldoze it and place it somewhere else in the same session: the old requirements apply until you save and leave the city.
{{< /alert >}}

## The data panel

Querying any of the four halls opens a data panel with the key figures of the city, in four sections:

| Section | Figures |
| --- | --- |
| Summary | mayor rating, residential density (Sims per residential tile), workforce, share of Sims with jobs, neutral tax rate, share of the city zoned residential, commercial, industrial and agricultural |
| Utilities | power and water usage, power and water consumed and spare, landfill capacity used |
| Civic services | crimes per 100,000 Sims over the last year, education quotient, life expectancy, health rating, police and fire coverage, education achievement |
| Environmental | air, water, garbage and radiation pollution, number of parks, ecology rating, share of renewable power |

At the top are the date, the city name and the age of the city; at the bottom the monthly cost of the hall.

{{< img-simple src="panel.png" caption="The data panel of a Metropolis Hall." >}}

- **Colours.** Power and water usage, and the spare power and water, turn orange from 80% of capacity and red from 90%: time to build another plant or pump. A negative ecology rating is shown in red.
- **Tooltips.** Hover over a value to see what it means and related figures: the size of the city tile and its land and water, neighbour connections, recycling centres, incinerators and waste-to-energy plants, hospitals, a Geiger counter for radiation, and the power produced by each renewable source.
- **Number format.** Thousands separators and decimal points follow the language of the game: 1,234.56 in English, Japanese, Korean, Chinese and Thai; 1.234,56 in French, German, Italian, Spanish, Swedish, Dutch, Danish and Portuguese; 1 234,56 in Finnish, Polish and Norwegian. The labels are in English only.
- **Education achievement** is the average EQ of all age groups, as a share of the maximum EQ of 200.
- **Ecology rating** starts at 100 and loses points for pollution, overworked power plants, pumps shut down by pollution, roads, rail and airports; it gains points for funded parks and for farming population.

{{< alert context="warning" >}}
Right after a city loads, the panel needs one game day to collect its figures: values queried in the first moments can be wrong.
{{< /alert >}}

## Upgradeable City Halls

The Real Upgradeable City Halls mod by simmaster07 lets the Town Hall grow in place into a City Hall at 45,000 residents and into a Metropolis Hall at 95,000. It can be installed alongside SC4SIM; to use it, place only the Town Hall and accept its upgrade offers. Both mods will tell you when the next hall is available, at different thresholds (see below).

## Compared with the standalone City Halls package

The City Halls in SC4SIM are those of the ModPacc Zero package, version 1.1, with these differences:

| | Standalone package | SC4SIM |
| --- | --- | --- |
| Town Hall requirements | 15,500 residents and mayor rating 40 | 15,500 residents, no mayor rating |
| Upgradeable City Halls | version 1.2: thresholds raised to 45,000 and 95,000, one hall per city, its own messages hidden when the mod is installed | the check for the mod is present but not used: both mods show their messages, at their own thresholds |
| Fluff news remover, silent query | optional extra files | not included |

## Known issues

- **Town Hall in a city loaded with more than 15,500 residents.** The Town Hall requirement of 15,500 is set only while the city is below it. A city that already has more residents when you open it keeps the CAM constant of 50,000 residents and mayor rating 20, so the Town Hall appears only at 50,000.
- **Requirement texts.** The hover text of the City Hall and Metropolis Hall still lists "Town Hall placed" and "City Hall placed", although the previous hall is no longer needed. The Town Hall text shows "Mayor Rating: 0".
- **Landmark effect in the menu.** The descriptions give +12, +50, +70 and +90, over 10, 20, 32 and 52 tiles; the buildings actually have the values in the table above.

## Credits

City Halls package and data panel: CoriBoom (CorinaMarie and Cyclone Boom); lots of the four halls and the Village Hall by Cyclone Boom. Based on the All 3 City Halls reward fix by MrTruesage and the City Hall Fix by Andreas Roth; compatibility with Real Upgradeable City Halls (simmaster07) by memo.

Modders: see [Lua conventions](/docs/tech-specs/sc4sim/lua-conventions/) and [City Halls](/docs/tech-specs/sc4sim/advisors-rewards-and-advice/#85-city-halls) in the Tech Specs.

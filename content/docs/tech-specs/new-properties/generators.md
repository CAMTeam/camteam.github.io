---
title : "Generators"
description: "The generator categories of the CAM Version: growables, mixed use, civic and utility buildings, power plants, and the growth stage thresholds."
lead: "Every generator is a category of new_properties.xml. Dragging a model onto a category in PIM-X creates a building exemplar whose properties are computed from the category's formulas."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 2
draft: false
images: []
url: "docs/tech-specs/new-properties/generators"
toc: true
---

A category is also a filter: a building is listed under a category when it has the properties and occupant groups the category needs (its `FILTERS`). Formulas are inherited from the parent categories; the definition nearest to the category wins.

## Category tree

The main branches under **Building** (547 categories in all):

| Branch | Categories |
| --- | --- |
| **R-C-I** | Residential ($, $$, $$$, each also W2W); Commercial Service ($, $$, $$$, also W2W); Commercial Office ($$, $$$, also W2W); Industrial: agricultural, and dirty, manufacturing and high-tech industry, each as plain, Anchor, Mechanical and Out, and W2W; Mixed-Use (R-C-I) |
| **Ploppable / Education** | Elementary, High School, Private School, Library, College, Museum, Opera |
| **Ploppable / Park** | Stadium, Sports Court, Plaza with Statue, Open Plaza, Community Garden, Playground, Park, Beaches, Neutral Park, Watercrafts |
| **Ploppable / Hospital** | Medical Clinic, Hospital with Helicopter, Medical Center with Helicopter, Disease Center, Cemetery (SC4SIM Deathcare), Crematorium (SC4SIM Deathcare) |
| **Ploppable / Safety** | Fire Station; Police: Police Station, Jail |
| **Ploppable / Power** | Coal, Nuclear Fusion, Natural Gas, Electric Generator, Nuclear Fission, Oil, Biomass, Hydroelectric, Geothermal, Solar, Microwave, Wind, Tidal and Wave, Power Storage, Waste To Energy, High / Medium / Low Voltage Transformers, Auxiliary, Power Eye-Candy |
| **Ploppable / Garbage** | Incinerator; Recycle (10% to 100% reduction) |
| **Ploppable / Water** | Fresh Water Pump, Aquifer Water Tower, Aquifer Water Pump, Large Aquifer Pump, Desalination Plant, Treatment Plant, Sewage Sanitizer |
| **Ploppable / Transportation** | Bus Stop, Subway, Passenger and Freight Train Stations, Railyard, Elevated Rail and Monorail Stations, Garage, Toll Booth, Passenger and Car Ferry Terminals, Seaport (sizes 1 to 15), Waterfront, Airport (landing strips, municipal airport sizes 1 to 15, Spaceport, international airports), Air-Candy, Network Enabling Dummy |
| **Ploppable / Landmark** | Landmark EyeCandy; Landmark with Residents (R$, R$$, R$$$); Landmark with Jobs (CS, CO and every industrial type) |
| **Ploppable / Reward Menu** | Governmental Buildings (Mayor's House, Courthouse, City Hall, Bureaucracy, Convention Center, Statue, Space Port, Research Center, Lighthouse); Specialization: Gambling (Casino); Business Deals (Casino, Toxic Waste Dump, Army Base, Missile Range, UFO Base); Park and Recreation (Zoo, Farmer's Market, Cruise Ship Port, Tourist Trap); No Monthly Cost (Worship, Cemetery, Country Club, State Fair, Resort Hotel, Radio Station, TV Station, Movie Studio, Stock Exchange) |

The other top-level branches are Flora, Foundation, Prop (flora, tree, building-as-prop, invisible and ordinary props by wealth), Effect, Families and Lots (stages 1 to 15 by zone type, airport, seaport).

## The constants of the balance model

The shared constants are in the **Ploppable** category, so they can be tuned in one place:

| Constant | Value | Use |
| --- | --- | --- |
| `CostPerResident` | 0.125 | Monthly cost per resident served, anchored to the Maxis buildings. |
| `SvcDensity` | 5000 | Residents per km² of a typical SC4 district: schools and hospitals cover the circle that holds the residents they serve at this density. |
| `PaybackCivic` | 30 | Plop cost in months of monthly cost (police, education, health). |
| `PaybackPower` | 50 | Power plants without their own `PaybackFuel`. |
| `PaybackWater` | 12 | Water works. |
| `PaybackGarbage` | 25 | Garbage. |
| `PowerCostPerMW` | 1.0 × `CostPerResident` | Monthly cost per MW, multiplied by the `FuelFactor` of each plant. |

## Power plant generators

Each power category sets its own output formula, fuel factor, plop payback and staff:

| Category | FuelFactor | PaybackFuel (months) | Jobs | NEON groups | Load class |
| --- | --- | --- | --- | --- | --- |
| Coal | 0.6 | 60 | 1 per 125 MW | Coal `0x1946409F` | Base |
| Oil | 0.75 | 30 | 1 per 150 MW | Oil `0xD6B169D9` | Peak |
| Hydroelectric | 0.8 | 80 | 1 per 300 MW | Hydro `0x8765D979` | Base |
| Natural Gas | 0.9 | 20 | 1 per 300 MW | Natural Gas `0x5512235E` | Peak |
| Biomass | 0.9 | 40 | 1 per 125 MW | Biomass `0x36CA5093` | Base |
| Geothermal | 1.0 | 60 | 1 per 300 MW | Geothermal `0x1F221780` | Base |
| Waste To Energy | 1.0 | 40 | 1 per 100 MW | Waste to Energy `0xEC9175AA` | Base |
| Nuclear Fission | 1.1 | 80 | 1 per 100 MW | Fission `0xA945A10D` | Base |
| Electric Generator | 1.2 | 20 | 1 per 200 MW | Generators `0xB075C142` | none |
| Auxiliary | 1.2 | 20 | 1 per 200 MW | Auxiliary `0x7AB34F1B` | none |
| Nuclear Fusion | 1.25 | 80 | 1 per 250 MW | Fusion `0xB680D7E0` | Base |
| Tidal and Wave | 1.4 | 70 | 1 per 300 MW | Tidal `0xF0D606AC` | Intermediate |
| Solar | 1.5 | 60 | 1 per 250 MW | Solar `0x7134683C` | Intermediate |
| Wind | 1.5 | 60 | 1 per 300 MW | Wind `0xC78E0054` | Intermediate |
| Microwave | 1.6 | 60 | 1 per 300 MW | Microwave `0x0CED62DC` | Peak |

- Monthly cost = `FuelFactor` × `PowerCostPerMW` × output; plop cost = `PaybackFuel` months of it.
- Every plant gets **MWh Rating** = output and **KVA Rating** = output / 0.8 + output × 1.25, that is **2.5 × MWh**, the rule SC4NEON.dll checks (see [NEON power content](/docs/tech-specs/neon/power-content/#exemplar-rules)).
- Every plant gets its ExtendedPowerType (see [NEON power plants](/docs/tech-specs/sc4sim/building-content-with-pim-x/#38-neon-power-plants)) and its NEON submenu.
- Power Storage (`0x861A7248`) and the High, Medium and Low Voltage Transformers (`0xED378A8E`, `0x1B823F5A`, `0x215395E9`) have no output and no jobs; Power Eye-Candy uses group `0xB2718077`.
- Electric Generator and Auxiliary carry no load class group. SC4NEON.dll reports a missing load class on generating plants (see [Exemplar rules](/docs/tech-specs/neon/power-content/#exemplar-rules)).

## Growth stage thresholds

For growable buildings PIM-X computes the growth stage from the capacity per lot tile, with the `STAGEvsDENSITY` thresholds (`ComputeStagePurposeWealth`). The thresholds are identical to those of the NAM Team file. Each value is the capacity per tile at which the next stage starts:

| Type | Thresholds (stages 2, 3, ...) |
| --- | --- |
| R$ | 4.8, 6.8, 11.0, 23.0, 50.7, 94.7, 159, 249, 354, 463, 575, 692, 812, 937 |
| R$$ | 2.4, 3.4, 5.5, 11.5, 28.4, 62.8, 112, 176, 250, 327, 407, 489, 574, 662 |
| R$$$ | 1.2, 1.7, 2.8, 5.8, 16, 42, 79.5, 125, 177, 231, 288, 346, 406, 468 |
| CS$ | 16, 28, 40.6, 53.4, 67.3, 84.7, 107, 135, 169, 214, 269, 339, 427, 538 |
| CS$$ | 8, 14, 20.3, 26.7, 33.6, 42.4, 53.4, 67.3, 84.7, 107, 135, 169, 214, 269 |
| CS$$$ | 4, 7, 10.2, 13.3, 16.8, 21.2, 26.7, 33.6, 42.4, 53.4, 67.3, 84.7, 107, 135 |
| CO$$ | 4.8, 7.8, 12.6, 22.8, 54, 108, 170, 237, 311, 393, 490, 604, 741, 908 |
| CO$$$ | 4, 6.5, 10.5, 19, 46, 90, 142, 198, 259, 328, 408, 503, 618, 757 |
| I-D | 5, 8.1, 12.7, 19.2, 28.1, 39.6, 53.9, 70.9, 90 |
| I-M | 6.3, 10.2, 15.9, 24, 35.1, 49.5, 67.4, 88.6, 112.5 |
| I-HT | 7.5, 12.2, 19.1, 28.9, 42.1, 59.4, 80.9, 106, 135 |
| I-A (farms) | 16, 32, 60, 100, 135, 169, 214, 269, 328 jobs (the I-A capacity itself, not per tile) |

Residential and commercial lots reach stage 15, industry and farms stage 10. How CAM tags the high stages with its CAM stage occupant groups is described in [Growth stages and CAM stages](/docs/tech-specs/sc4sim/building-content-with-pim-x/#32-growth-stages-and-cam-stages).

---
title : "Balance Model"
description: "The civic and utility balance model of the CAM Version: rules, reference values, and every revision with its reasons."
lead: "The generators of police, education, health, water, garbage and power share a few rules, with their constants in the Ploppable category so they can be tuned in one place."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 4
draft: false
images: []
url: "docs/tech-specs/new-properties/balance-model"
toc: true
---

The comparison of this model with Maxis, the BSC Team model and real figures is in [Generation models](/docs/tech-specs/sc4sim/generation-models/); a player-oriented version is in [Why buildings cost what they cost](/docs/feature-guides/sc4sim/why-buildings-cost-what-they-cost/). This page is the technical reference of the formulas and of their history.

## Rules

| Rule | Formula | Anchor |
| --- | --- | --- |
| Monthly cost | cost per resident served (`CostPerResident` = 0.125 a month) × a factor per family; within a family it grows with capacity<sup>0.9</sup> | The Maxis buildings of `SimCity_1.dat`, on which the game's tax income is balanced |
| Power plants | cost per MW × a factor per fuel (coal 0.6 ... microwave 1.6) | On average the Maxis cost per MW, with a 1 to 2.7 range instead of 1 to 6 |
| Plop cost | months of monthly cost: `PaybackCivic` 30, `PaybackWater` 12, `PaybackGarbage` 25, power by fuel (`PaybackFuel` 20 for gas to 80 for nuclear and hydro) | Real construction costs measured in running costs; the SC4SIM starting funds |
| Coverage radius | schools and hospitals cover the circle holding the residents they serve, at 5,000 residents per km²; fire and police stations on the Maxis scale | Maxis radii (16 m per cell) |
| Jobs | schools one per 15 students, colleges one per 20, hospitals one per 60 patients; power plants by technology | The Maxis buildings and real staffing |
| Capacity caps | elementary 2,500 students, high school 4,500, private school 1,500 | Large real schools; the Maxis Large High School |

### Monthly cost per resident served

`CostPerResident` = 0.125 a month, anchored to the Maxis buildings of `SimCity_1.dat`: with it the K-12 schools cost what the Maxis schools cost per student (K-8 School 500 students for 400 a month, Larger Elementary 3,000 for 2,000, 9-12 School 750 for 750, Large High School 4,500 for 3,750). Each family is scaled to the cost per unit of its Maxis buildings:

| Family | Factor | Maxis reference |
| --- | --- | --- |
| Health | 3.5 | clinic 500 patients for 400, medical center 3,000 for 1,200 |
| K-12 | 5.0 per student (high school 1.2 and private school 1.8 times the elementary cost per student) | the Maxis schools above |
| Libraries | 0.035 | small library 30,000 for 250 (the SC4SIM Main City Library: 480,000 for 2,150) |
| Museums | 1.0 by capacity | the SC4SIM Science Museum, 2,800 visitors, costs 450 like the Maxis museum |
| Power | `PowerCostPerMW` = 1.0 × `CostPerResident` | see below |
| Water | 0.2 | an aquifer pump costs 0.026 per unit, Maxis pumps 0.016 - 0.021 |
| Recycling | 0.1 | |

Police already cost what the Maxis precincts cost (4-car 125, 36-car 250) and keep their formula; fire stations keep their monthly cost formula (2-engine 90, 4-engine 190, deluxe 240). Capacities stay the SIM ones, so one SIM building replaces several Maxis ones and costs about as much as they would together.

### Power plants

`FuelFactor` × `PowerCostPerMW` (0.125) × output: coal 0.6, oil 0.75, hydroelectric 0.8, natural gas and biomass 0.9, geothermal and waste to energy 1.0, nuclear fission 1.1, electric generator and auxiliary 1.2, nuclear fusion (hydrogen) 1.25, tidal 1.4, solar and wind 1.5, microwave 1.6. On average this is the Maxis cost per MW (coal 0.042, oil 0.086, gas 0.13, nuclear 0.19, solar 0.20); dirty power stays cheapest, but the range is 1 to 2.7 instead of 1 to 6. Water: desalination 2.5 and fresh water pumps 0.8 times the aquifer cost per unit.

### Plop cost

Months of monthly cost, because the SIM starting funds (1,000,000 / 750,000 / 500,000) are 10 to 25 times the Maxis ones: `PaybackCivic` 30 (close to the 35 months a real school costs to build, measured in its running costs), `PaybackFuel` 20 to 80 by fuel (see [Model revision 2](#model-revision-2)), `PaybackWater` 12 (water works serve very large populations: the 1,605,000-unit SC4SIM desalination plant costs 811,200 instead of 2.7 million), `PaybackGarbage` 25.

## Reference values

With the current formulas (plop costs with the `PaybackFuel` of Model revision 2):

| Building | Monthly / plop | Maxis |
| --- | --- | --- |
| Elementary school, 1,000 students | 800 / 24,000 | K-8 School, 500 students: 400 |
| Elementary school, 3,000 students | 2,050 | Larger Elementary: 2,000 |
| High school, 1,000 students | 937 / 28,150 | |
| High school, 4,500 students | 3,560 | Large High School: 3,750 |
| Clinic, 500 patients | 320 | Medical Clinic: 400 |
| Clinic, 2,600 patients | 1,390 / 41,700 | |
| Small library, 40,000 | 250 | |
| Science museum, 2,800 | 450 | Museum: 450 |
| Coal plant, 19,600 MW | 1,450 / 87,000 | Coal, 6,000 MW: 250 |
| Nuclear plant, 16,000 MW | 2,200 | Nuclear, 16,000 MW: 3,000 |
| Gas plant, 3,000 MW | 350 | Gas: 400 |
| Solar plant, 5,000 MW | 950 | Solar: 1,000 |
| Aquifer pump, 91,000 | 2,050 / 24,500 | |

## Revision history (19 November 2026)

### First anchor replaced

The first version anchored `CostPerResident` at 0.032 on an estimate of the tax income (0.20 per resident per month) and gave health 1.0, libraries 0.1 and power 2.0: monthly costs came out 4 to 12 times below the Maxis buildings per unit served (a 2,600-patient clinic cost 110 a month, a 1,000-student school 200). The anchor is now the Maxis buildings themselves, read from `SimCity_1.dat`.

### Verification with PIM-X

The formulas were recomputed with the PIM-X code itself (its category reader and its Rebuild Properties routine, `build_category_props_for_preset`), on every generator category and on the SC4SIM building exemplars with their lots. Fixed on the way:

- *Cemetery* and *Crematorium (SC4SIM Deathcare)* could not be rebuilt: the Hospital parent evaluates the hospital radius and patients before the category removes them, and they were not defined. They are now defined (0) and the plop cost is `PaybackCivic` months of the monthly cost (50 / 1,500 and 120 / 3,600 for a 4 x 4 lot).
- *Power Storage*: Power Consumed used `PopulationServed`, copied from the incinerator and not defined there; it now uses the default `BiasedBC` formula.
- *Stadium* inherited the new park cost, so the reward stadiums came out at half their monthly cost; the stadiums keep the former formulas, as Neutral Park and Watercrafts.
- Museums and the Main City Library came out at 4 and 2 times their former cost: factors 1.0 and 0.035.
- Water plop costs with `PaybackWater` 40 reached 2.7 million for the desalination plant: now 12.

### In-game test (SC4MCP)

A test city was built with the SC4SIM package installed and its budget read from the game through the [SC4MCP](https://github.com/UlisseWolf/SC4MCP) DLL. Every SC4SIM building costs in the game exactly what the package and these formulas give: K-8 School 675 + 225 a month (27,000 plop), clinic 680 + 120, water pumping station 775 (9,300), Maxis coal 550 (27,500). With 3,671 residents the city earned 0.44 per resident per month and spent more, because the starting services are sized for 6,000 to 30,000 residents; at full capacity they cost about 0.30 per resident. Two families still had the old plop formulas and were fixed:

- *Fire Station*: `10*int(8+0.065*Volume^0.7)` made a station cheaper to build than two months of upkeep (2-engine 180 for 90 a month). Plop is now `PaybackCivic` months: 2,700 / 5,700 / 7,200 for the 2-engine, 4-engine and deluxe stations.
- *Disease Center*: had no plop formula and took the Hospital one from volume (5,460, 45 months). Now `PaybackCivic` months: 3,600.

### Coverage radii

The radii were compared with the Maxis buildings of `SimCity_1.dat` (radii in metres, 16 m per cell; a large city is 4,096 m wide). Fire stations, police stations, hospitals and libraries covered 2 to 4 times the Maxis radius, and the largest ones a whole large map. They are now on the Maxis scale (installed SC4SIM buildings, before → after):

| Family | Formula | Values |
| --- | --- | --- |
| Fire Station | `16*int(0.5+5.6*Volume^0.2)` (was `64*int((160+3*sqrt(2*Volume))/16)`, 640 m minimum) | 2-engine 1,280 → 384 (Maxis 384), 4-engine 2,432 → 576 (Maxis 585), deluxe 3,008 → 640 (Maxis 685) |
| Police Station | `16*int(0.5+3.7*Volume^0.24)` (was `64*int((160+1.5*(2*Volume)^0.55)/16)`, 640 m minimum) | kiosk 768 → 224, 4-car 1,536 → 448, 36-car 2,624 → 640, deluxe 2,816 → 656 |
| Medical Clinic, Hospital and Medical Center with Helicopter (superseded by Model revision 2) | `16*int(1+2*Patients^0.4)` (coefficient 4 before; the medical center had a 2,400 m minimum) | 500 patients 400 (Maxis clinic 384); clinic 1,400 1,168 → 592; Large Medical Center 18,400 3,264 → 1,632 |
| Library | `16*int(0.5+1.45*Students^0.3)` (was `40*int(1+0.75*Students^0.4)`) | small library 40,000 2,080 → 560 (Maxis 30,000: 512); Main City Library 480,000 5,640 → 1,168 |

City-wide services stay city-wide, as in Maxis (museums, colleges and universities, opera, Disease Center).

### Civic jobs

Schools, colleges and hospitals offered far fewer jobs than the Maxis buildings and than real ones: the K-12 formula `int(ceil(Students/30)/4)` gave one job per 120 students (the Maxis 9-12 School has 100 jobs for 750 students), hospitals one per 120 residents served (Maxis clinic: one per 62), and the Disease Center inherited the hospital formula and offered 1,214 jobs. Monthly costs do not depend on jobs and are unchanged; the split between $, $$ and $$$ jobs is unchanged.

| Family | Formula | Installed SC4SIM buildings, before → after |
| --- | --- | --- |
| Elementary, High School, Private School | `CivicJobs = int(ceil(Students/15.))` | K-8 School 16 → 87, Larger Elementary 61 → 447, 9-12 School 47 → 340, Large High School 121 → 927, private schools 17 → 100 |
| College | `int(ceil(Students/20.))` | City College 190 → 1,116, University 570 → 3,396 |
| Hospital (parent of clinics and medical centers) | `int(ceil(Patients/60.))`, the Maxis clinic ratio | clinic 18 → 29, Large Medical Center 159 → 313 |
| Disease Center | `int(ceil(Patients/1500.))` | 1,214 → 103 |
| Fire Station | `Jobs1 = 5+int(Volume/600.)` (was `/1500.`) | 2-engine 5 → 7, 4-engine 15 → 27, deluxe 24 → 43 (Maxis 7 / 28 / 28) |

### Utility jobs

Power plant jobs follow the staff a real plant of each technology needs per MW (coal and nuclear the most; gas, hydro, solar and wind the fewest), instead of gas having the most jobs per MW and nuclear and fusion the fewest. Water treatment plants and sewage sanitizers: `int(Volume/600.)` (was `/150.`). Incinerators and recycling centers: one job per 750 residents served (was 1,500). Water pumps and towers keep no jobs, as in Maxis; Model revision 2 then gives pumps 3 to 10 operators.

| Installed SC4SIM building | Before | After | Maxis |
| --- | --- | --- | --- |
| Coal 7,500 MW | 60 | 60 | 48 (6,000 MW) |
| Oil 11,600 MW | 77 | 77 | 48 (7,000 MW) |
| Hydrogen 92,100 MW | 92 | 368 | 48 (50,000 MW) |
| Solar 8,000 MW | 52 | 33 | 32 (5,000 MW) |
| Waste to energy 8,500 MW | 84 | 84 | 48 (5,000 MW) |
| Water treatment plant | 114 | 28 | 16 |
| Recycling center 27,500 | 20 | 38 | 18 (25,000) |

The current staff per fuel is in the [power plant generators](/docs/tech-specs/new-properties/generators/#power-plant-generators) table.

### Model revision 2

Compared with real figures, the Maxis buildings and the BSC Team model:

1. **Plop cost of power plants by fuel.** A single `PaybackPower` of 50 made every plant cost 50 months of upkeep to build, while in reality capital is about two thirds of the cost of coal power, at least 60% of nuclear and about a quarter of gas. Each fuel category now sets `PaybackFuel`: nuclear fission, fusion and hydroelectric 80, tidal 70, coal, solar, wind, geothermal and microwave 60, biomass and waste to energy 40, oil 30, natural gas, electric generator and auxiliary 20. Monthly costs are unchanged. Installed plants: coal 27,500 → 33,000, gas 30,000 → 12,000, oil 55,000 → 33,000, nuclear 297,500 → 476,000, hydrogen 720,000 → 1,152,000, solar 75,000 → 90,000, wind 5,000 → 6,000, waste to energy 52,500 → 42,000.
2. **Coverage radius from the residents served.** Schools and hospitals cover the circle that holds the residents they serve at `SvcDensity` = 5,000 residents per km²: `Radius = 16*int(0.5+1000*sqrt(SvcResidents/(pi*SvcDensity))/16)`, with `SvcResidents` = 5 × students (students are 20% of the residents) or the patients. Installed: K-8 School 504 → 624 m, 9-12 School 848 → 1,200 m, private schools 600 → 672 m, clinic (1,400 patients) 592 → 304 m, Large Medical Center (18,400) 1,632 → 1,088 m. Fire and police stations have no capacity and keep the Maxis-anchored formulas.
3. **School capacity caps.** Elementary at most 2,500 students, high school 4,500 (the Maxis Large High School), private school 1,500. Larger Elementary 6,600 → 2,500 students (4,149 → 1,749 a month); 9-12 School 5,000 and Large High School 13,800 → 4,500 (3,562 a month each). Costs and jobs follow the capacity.
4. **Jobs.** Natural gas one job per 300 MW (was 200), nuclear fission one per 100 MW (was 125), so the gap between technologies is closer to reality (installed gas 26 → 16, nuclear 346 → 433). Fresh water and aquifer pumps get 3 to 10 operators (`PmpStaff`; installed pumping station 3, large pumping station 10); water towers keep none.
5. **Verification.** `tools/check_pimx.py` (see [Installation and use](/docs/tech-specs/new-properties/installation-and-use/#checking-the-file-and-your-buildings)): the installed package, rebuilt with this XML, reports 992 evaluations, the 4 placeholder failures and 0 differences. PIM-X expands the `eval` variables by plain text replacement; a comparison with a token-based expansion found no variable name that corrupts another.

Unchanged: capacities, radii and outputs other than those above, the College and Opera monthly costs, the Jail, the reward buildings (Farmers Market, Prison, Toxic Dump) and the SC4SIM deathcare buildings. Fixed on the way: syntax errors in the Fresh Water Pump plop cost, the Treatment Plant bulldoze cost and the Biomass bulldoze cost.

{{< alert context="warning" >}}
**Regenerate.** SC4SIM exemplars generated before 19 November 2026 must be regenerated with PIM-X to take the new values.
{{< /alert >}}

### Parks

A park now costs what it gives: monthly cost = park effect (magnitude × radius / 45) + landmark effect (magnitude × radius / 90) + cap relief per wealth / 2000, at least 5, in steps of 5; plop cost = `PaybackCivic` (30) months. The former formula (inherited from the BSC/NAM file) added a fixed 5 + int(50 + Worth/10), so every 1x1 park cost about 60 - 70 a month whatever its effect, and a large park cost less per cell than a small one. Neutral Park and Watercrafts keep the former formulas (about 64 a month, plop 0). Effects, radii and cap relief are unchanged.

| Park | Monthly, before → after |
| --- | --- |
| 1x1 park | 69 → 5 |
| 4x4 park | 144 → 35 |
| 4x4 playground | 144 → 60 |
| 4x4 community garden | 144 → 125 |
| 8x8 sports court | 704 → 275 |

SIM parks whose exemplars were tuned by hand (Greens 1 - 3: 5 / 20 / 45) come out at 5 / 10 / 20 when rebuilt with PIM-X, because their effects are recomputed from the lot size; the reward stadiums keep the former formulas.

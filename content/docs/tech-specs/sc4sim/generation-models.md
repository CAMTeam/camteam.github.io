---
title : "Generation Models"
description: "Generation algorithms of civic and utility buildings: the SC4SIM model and the BSC Team model."
lead: "Two editions of new_properties.xml are maintained. Both drive the same PIM-X generators, but they compute the statistics of civic and utility buildings with different algorithms."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 3
draft: false
images: []
url: "docs/tech-specs/sc4sim/generation-models"
toc: true
---

The two editions are the **SC4SIM model** of [New_Properties.xml (CAM Version)](/docs/tech-specs/new-properties/) ([github.com/CAMTeam/New_Properties.xml](https://github.com/CAMTeam/New_Properties.xml)) and the **BSC Team model** of [github.com/NAMTeam/New_Properties.xml](https://github.com/NAMTeam/New_Properties.xml). The comparison below was made on the two files, with the evaluation rules of the PIM-X source code. The original Maxis buildings are shown as a third reference.

The BSC Team model was imposed on the community through the old PIM-X: its building generators used the BSC formulas, and for years it was the only advanced lot generation tool, so every modder who used it produced BSC values whether they wanted to or not. The model was flawed from the start (schools for half the pupils of a real one, plop costs lower than one month of operation, the same cost share for every power plant), and the BSC Team never explained the reasons behind its values: whatever documentation existed was lost when their private server crashed. It became a flawed standard, copied into years of plugins.

A player-oriented version of this comparison is in [Why buildings cost what they cost](/docs/feature-guides/sc4sim/why-buildings-cost-what-they-cost/).

## Why the model was revised

The SC4SIM model replaces the BSC Team algorithms for civic and utility buildings because the BSC model does not reflect how real public services work. Its values were chosen to force the player to build more civic buildings, not to describe what a building of a given size delivers and costs. The revision corrects these points:

| Real-world principle | Maxis | BSC Team model | SC4SIM model |
| --- | --- | --- | --- |
| A public service costs in proportion to the population it serves: budgets are planned per resident. | One hand-made value per building; about 0.80 a month per student or patient for the small buildings. | Costs come from model volume and per-type constants, unrelated to the service delivered. Cost per student or patient varies widely from one building to another. | One anchor, a cost per resident served, for every service, with economies of scale (served population<sup>0.9</sup>). |
| Building a public facility costs many times its yearly operating budget. | Plop cost 0.75 to 3 months of operation (K-8 school: 300 to build, 400 a month). | Plop cost is often lower than one month of operation (an elementary school: 273 to build, 400 a month). | Plop cost is a number of months of operation (30 for education, health and safety), as an investment. |
| A school serves several hundred pupils; a fire station protects a district of a few thousand residents. | K-8 school 500 students, 9-12 school 750; fire radius 384-685 m. | Half the Maxis capacities; fire and police radius of a few hundred metres. | Capacities 4 times the BSC values, capped at 2,500 (elementary), 4,500 (high school) and 1,500 (private) students. Schools and hospitals cover the circle that holds the residents they serve; fire and police stations are on the Maxis scale. |
| Power plants differ in capital and fuel costs: some are capital intensive, others fuel intensive. | A value per plant, but nuclear is the cheapest to build (13 months of operation, coal 40). | A fixed fraction of the output per type. | A fuel factor per plant type on a common cost per MW, and a plop cost of PaybackFuel months: gas 20, oil 30, biomass 40, coal and renewables 60, nuclear and hydroelectric 80. |
| Water from desalination costs more than water from aquifers or fresh water. | No desalination plant. | Monthly water cost does not depend on the source. | A cost factor per source: fresh 0.8, aquifer 1.0, desalination 2.5. |
| A city budget must stay balanced: services take a large but sustainable share of tax income. | The reference: the game's tax income is balanced on these buildings. | No relation between service costs and the city's income. | Cost per unit served anchored to the Maxis buildings, on which the game's tax income is balanced. |

The goal is a simulation in which the player plans services by need and budget, as a real city does, rather than multiplying small buildings to compensate for undersized values.

## Real-world reference data

The principles above are not opinions. The table below compares published reference figures with the two models. Simoleons are not dollars, so the comparison uses ratios and orders of magnitude (students per school, months of operation needed to pay for construction, coverage distance, cost of one water source against another), which do not depend on the currency.

| Real-world figure | Published value | Maxis | BSC Team model | SC4SIM model |
| --- | --- | --- | --- | --- |
| Average enrollment of a US public school (2016-17) [1] | Elementary 483, secondary 708 (regular secondary 802) | K-8 500, 9-12 750: close to the average | Elementary 250, high school 250: about half the national average | Elementary 1,000 to 2,500, high school up to 4,500: large district schools |
| Size and cost of the median new school (2014) [2] | Elementary: 624 students, $16.3 M, $43,693 per pupil. High school: 1000 students, $45 M, $49,000 per pupil | K-8 plop cost 300 for 500 students: 0.6 per student | Elementary plop cost 273 for 250 students: about 1 per student | Elementary plop cost 24,000 for 1,000 students: 24 per student, a real investment |
| Yearly operating cost per pupil (2019-20) [3] | $14,789 current expenditure per pupil | Building a school costs 0.75 months of its operation | Building a school costs 0.7 months of its operation | Building a school costs 30 months of its operation |
| Construction cost / operating cost ratio (from [2] and [3]) | $43,693 / $14,789 = about 3 years (35 months) of operation | 0.75 months: 47 times too low | 0.7 months: 50 times too low | 30 months: close to the real 35 |
| Fire coverage standards [4][5] | NFPA 1710: first engine within 240 s of travel on 90% of incidents. ISO: one engine company every 1.5 miles (2.4 km) of travel distance, ladder 2.5 miles (4 km) | Fire radius 384-685 m | Fire radius 384 m: one sixth of the ISO engine distance | Fire radius 384-640 m (Maxis scale). SC4 districts are far denser than US suburbs: a station covers about as many residents as a real one (52,007 registered stations [11], about 6,400 residents each) |
| Capital vs fuel share of power cost (EIA, plants entering service 2017) [6] | Conventional coal: capital 65.8 of 99.6 $/MWh, fuel and variable O&M 28.6. Combined-cycle gas: capital 17.5 of 68.6 $/MWh, fuel and variable O&M 48.0 | Plop cost: coal 40, gas 22.5, nuclear 13 months of operation | One fixed fraction of the output for every type: capital and fuel are not distinguished | Fuel factor per type (0.6 coal ... 1.6) and plop cost of PaybackFuel months (gas 20, coal 60, nuclear 80): capital and fuel weigh differently |
| Nuclear and hydro capital intensity [7][8] | Capital is at least 60% of nuclear LCOE. Overnight capital: combined cycle $868/kW, new hydro $7,073/kW (8 times more) | Nuclear is the cheapest plant to build: the opposite | Same treatment for every plant | Capital-heavy plants cost more to build and less to run |
| Cost of desalinated water [9][10] | Texas: brackish groundwater $357-782 per acre-foot, seawater $800-1,400. California: seawater $1,600-3,000; Carlsbad about $2,000, about twice the water bought from the regional wholesaler | No desalination plant | Same monthly cost for every water source | Desalination 2.5 times an aquifer pump, fresh water 0.8 |

{{< alert context="info" >}}
**How to read the table.** The figures are US reference values, chosen because SimCity 4 represents a North American city and because the sources are public and verifiable. The SC4SIM model does not copy them one to one: it keeps their proportions. The BSC Team values, in the same comparison, are off by factors of 2 (school size), 6 (fire coverage) and 50 (construction against operating cost); the Maxis values match the school size but are 47 times too low on construction against operating cost and reverse the order of the power plants.
{{< /alert >}}

## The comparison in charts

Grey = published real value, green = Maxis, orange = BSC Team model, teal = SC4SIM model. Each bar is labelled, so the charts read without colour.

{{< bars title="Pupils per school" max="3000" caption="Real values: NCES 2016-17 [1]. The only figure where Maxis is closer than SC4SIM, by design." >}}
Real: average US elementary | 483 | real
Real: average US secondary | 708 | real
Maxis K-8 school | 500 | maxis
Maxis 9-12 school | 750 | maxis
BSC Team school | 250 | bsc
SC4SIM K-8 school | 1,200 | sim
SC4SIM elementary (cap) | 2,500 | sim
{{< /bars >}}

{{< bars title="Months of operation needed to build a school" max="40" caption="Real: $43,693 to build and $14,789 a year to run, per pupil [2][3]." >}}
Real (US, per pupil) | 35 | real
Maxis K-8 school | 0.75 | maxis
BSC Team elementary | 0.7 | bsc
SC4SIM (PaybackCivic) | 30 | sim
{{< /bars >}}

{{< bars title="Pupils per school worker" max="60" caption="Real: NCES, 8 pupils per staff member in public schools [12]. Maxis ranges from 7.5 to 45 from one school to another; SC4SIM uses one rule." >}}
Real: all staff | 8 | real
Real: teachers only | 16 | real
Maxis 9-12 school | 7.5 | maxis
Maxis K-8 school | 31 | maxis
Maxis Large High School | 45 | maxis
BSC Team | 30 | bsc
SC4SIM, every school | 15 | sim
{{< /bars >}}

{{< bars title="Months of operation needed to build a power plant" max="80" caption="Plop cost / monthly cost. Real capital share: coal about two thirds, nuclear at least 60%, gas about one quarter [6][7]. SC4SIM keeps the real order; Maxis makes nuclear the cheapest plant to build." >}}
Maxis coal | 40 | maxis
Maxis natural gas | 22.5 | maxis
Maxis nuclear | 13.3 | maxis
Maxis solar | 30 | maxis
BSC Team coal | 45 | bsc
SC4SIM coal | 60 | sim
SC4SIM natural gas | 20 | sim
SC4SIM nuclear | 80 | sim
SC4SIM solar | 60 | sim
{{< /bars >}}

{{< bars title="Staff per MW of a nuclear plant, divided by a gas plant" max="15" caption="Real: nuclear 0.58-0.94 staff per MWe [13], gas combined cycle about 27 people for 565 MW. Maxis: 48 jobs for every plant, so the 3,000 MW gas plant has 5 times the staff per MW of the 16,000 MW nuclear plant (ratio 0.19). SC4SIM: one job per 100 MW against one per 300 MW. The BSC model does not distinguish them." >}}
Real | 12 | real
Maxis | 0.19 | maxis
SC4SIM | 3 | sim
{{< /bars >}}

{{< bars title="Distance covered by a fire station (metres)" max="3000" caption="Real: 1.5 miles of travel distance [4][5]. SC4 districts are much denser than US suburbs: at the 5,000 residents per km² of SvcDensity a 384-640 m station covers about 2,300-6,400 residents, the 6,400 of a real one at most [11]." >}}
Real: ISO engine company | 2,414 | real
Maxis 2-engine station | 384 | maxis
Maxis 4-engine station | 585 | maxis
BSC Team station | 384 | bsc
SC4SIM 2-engine station | 384 | sim
SC4SIM 4-engine station | 576 | sim
{{< /bars >}}

{{< bars title="Monthly cost per person served" max="2" caption="Monthly cost / students or patients (see the worked examples below). SC4SIM costs what Maxis costs per person served, so the tax balance of the game is kept." >}}
School, Maxis K-8 | 0.80 | maxis
School, BSC Team | 1.60 | bsc
School, SC4SIM | 0.80 | sim
Clinic, Maxis | 0.80 | maxis
Clinic, BSC Team | 0.62 | bsc
Clinic, SC4SIM | 0.53 | sim
{{< /bars >}}

## Why the SC4SIM model is better

Both older models get something right: Maxis prices services well for the number of people they serve, BSC asks the player to plan services carefully. The SC4SIM model keeps those strengths and fixes what each one gets wrong.

### Compared with the BSC Team model

- **Real proportions instead of arbitrary ones.** BSC schools take half the pupils of a real school; SC4SIM buildings are sized on real schools, hospitals and plants.
- **Plop costs that mean something.** A BSC building costs less to build than one month of operation; an SC4SIM service costs PaybackCivic = 30 months, close to the 35 of a real school.
- **Every kind of power plant is different.** BSC gives all plants the same cost share; SC4SIM gives each technology its own fuel factor and PaybackFuel.
- **Costs tied to the city income.** BSC prices have no link with the taxes the game collects; SC4SIM costs are anchored to the Maxis buildings per person served (CostPerResident).
- **Explained and checkable.** BSC never explained its values; every SC4SIM value is a formula in `new_properties.xml` with its reason in a comment, and `tools/check_pimx.py` checks that the buildings match it.

### Compared with Maxis

- **Plop costs that mean something.** A Maxis school costs 300 to build and 400 a month: less than one month. SC4SIM services cost about 30 months, power plants 20 to 80 depending on the technology.
- **Power plants in the real order.** Maxis makes the nuclear plant the cheapest to build (13 months of operation, coal 40); in SC4SIM nuclear and hydroelectric cost the most (80 months), gas the least (20).
- **Consistent jobs.** The Maxis K-8 school has one worker for 31 pupils, the 9-12 school one for 7.5, the Large High School one for 45. Every SC4SIM school has one for 15 (real public schools: one staff member for 8 pupils [12]); power plants have the staff of their technology (nuclear one per 100 MW, gas one per 300 [13]).
- **Coverage that matches capacity.** Maxis radii are set by hand. An SC4SIM school or hospital covers the circle that holds the residents it serves at SvcDensity = 5,000 residents per km².
- **One rule for every building.** Maxis has one hand-made value per building; SC4SIM computes every building, from the Maxis lots to custom ones, with the same formulas.

{{< alert context="info" >}}
**Limit.** Where Maxis is still closer to reality: school size. A Maxis school takes 500 to 750 pupils, about the real average; SC4SIM schools are larger (up to 2,500 for an elementary school and 4,500 for a high school), so that a city needs fewer of them.
{{< /alert >}}

### Conclusion: the model that fits SimCity 4 best

Measured against the published figures of this section, the SC4SIM model is the closest of the three on almost every count, and it stays inside the economy the game was balanced for:

| Real figure | Real value | Maxis | BSC Team | SC4SIM |
| --- | --- | --- | --- | --- |
| Months of operation to build a school [2][3] | about 35 | 0.75 (2% of real) | under 1 (under 3%) | 30 (86%) |
| Pupils per school worker [12] | 8 all staff, 16 per teacher | 7.5 to 45: the 9-12 school matches the real 8, the others do not | 30 | about 15 in every school: the teacher ratio, with one consistent rule |
| Plant that costs the most to build, per month of operation [6][7] | nuclear and coal; gas the least | coal; nuclear the least | all the same | nuclear and hydro; gas the least |
| Staff per MW, nuclear against gas [13] | about 10 times more | gas has the most | not distinguished | 3 times more, same order |
| Residents protected by one fire station [11] | about 6,400 | about 2,300-7,400 | about 2,300 | about 2,300-6,400 (was 25,000 to 140,000) |
| Average school size [1] | 483-708 pupils | 500-750 | 250 | 1,000-4,500 |
| Cost per person served, against the game's taxes | - | the reference (school and clinic 0.80) | school twice (1.60), clinic lower (0.62) | close to Maxis (school 0.75, clinic 0.57) |

Of the six real figures, SC4SIM comes clearly closest on three (building costs, the order of power plants and the staff of nuclear against gas plants), ties on two (fire protection, where its radii are the Maxis ones, and school staff, where it follows the teacher ratio with one rule while Maxis is right for one school and wrong for the others), and is behind on one, the size of schools, a deliberate choice so that a city needs fewer, larger schools. Maxis comes closest on one, BSC on none. SC4SIM gets there without breaking the game: it costs about what the Maxis buildings cost per person served, so the taxes, demand and difficulty levels Maxis tuned still work. Maxis is balanced but not realistic, BSC is neither; the SC4SIM model is **realistic and balanced at the same time**, with every value written down as a formula anyone can check. It is the model the CAM controllers are balanced on, and the one to use for every new civic or utility lot.

{{< alert context="warning" >}}
**Limits of the comparison.** The real figures are US values. The BSC column is one model building (a 4 x 4 lot evaluated with the BSC file); other volumes give other BSC values. Residents per fire station assume the SvcDensity of the model, 5,000 residents per km²: a denser district puts more residents in the same radius.
{{< /alert >}}

### Sources

1. NCES, *Digest of Education Statistics 2018*, Table 216.45: average enrollment of public schools, 2016-17. <https://nces.ed.gov/programs/digest/d18/tables/dt18_216.45.asp>
2. School Planning & Management, *20th Annual School Construction Report* (via Spaces4Learning, 2015). <https://spaces4learning.com/Articles/2015/07/01/School-Costs.aspx>
3. NCES Fast Facts: expenditures per pupil, 2019-20. <https://nces.ed.gov/fastfacts/display.asp?id=66>
4. MTAS (University of Tennessee): Estimating the travel time of fire apparatus (ISO FSRS, NFPA 1710). <https://mtas.tennessee.edu/reference/estimating-travel-time-fire-apparatus>
5. IAFF: NFPA 1710 summary (turnout and travel time objectives). <https://www.iaff.org/wp-content/uploads/English_Version_-_NFPA_1710_standards_DFSR_Summary_2022_new.pdf>
6. US EIA, *Annual Energy Outlook 2012*: levelized cost of new generation resources. <https://webarchive.library.unt.edu/web/20120916050614/http:/www.eia.gov/forecasts/aeo/er/pdf/electricity_generation.pdf>
7. World Nuclear Association: Economics of Nuclear Power. <https://world-nuclear.org/information-library/economic-aspects/economics-of-nuclear-power>
8. US EIA, Capital Cost and Performance Characteristics, discussion slides (2023). <https://www.eia.gov/analysis/studies/powerplants/capitalcost/pdf/Capital_Cost_Study_Discussion_Slides.pdf>
9. Texas Comptroller: Desalination (Texas Water Development Board cost estimates), 2022. <https://comptroller.texas.gov/economy/economic-data/water/2022/desalination.php>
10. Maven's Notebook: Desalination (California Water Plan estimates, Carlsbad plant), 2020. <https://mavensnotebook.com/2020/10/17/desalination/>
11. US Fire Administration, National Fire Department Registry summary, 2023. <https://www.usfa.fema.gov/downloads/pdf/registry-summary-2023.pdf>
12. NCES, *Digest of Education Statistics 2016*: pupils per staff member in public schools. <https://nces.ed.gov/programs/digest/d16/ch_2.asp>
13. World Nuclear News: staffing levels at US nuclear plants (staff per MWe). <https://wnn.world-nuclear.org/articles/staffing-levels-steady-at-us-plants>

## How PIM-X evaluates a generator

- A category holds named formulas (`<eval name="..." value="..."/>`) and property formulas (`<PROPERTY ID="..." Eval="..."/>`). PIM-X walks from the category up to the root and replaces every formula name by its expression, the definition nearest to the category winning, then evaluates the result as a Python expression with the model's Volume, Height, Width, Depth and lot size.
- An expression that cannot be evaluated raises an error and the exemplar is not generated. A formula error in a category therefore breaks every building made with it.

## What the two models share

| Item | SC4SIM model | BSC Team model |
| --- | --- | --- |
| Property definitions | 1461 | 1450 |
| Generator categories | 547 | 513 |
| Growth stage thresholds (`STAGEvsDENSITY`) | identical | identical |
| Growable R, C and I generators | identical formulas | identical formulas |
| Additional generators | 32 Mixed-Use (R-C-I) generators for [mixed occupancy](/docs/tech-specs/sc4sim/mixed-occupancy/), Cemetery and Crematorium (SC4SIM Deathcare) | - |
| Categories with different formulas | 45: schools, libraries, museums, opera, hospitals and clinics, fire, police, jails, every power plant, water, garbage (incinerator, recycling) and parks | |

## Algorithm principles

| Aspect | SC4SIM model | BSC Team model |
| --- | --- | --- |
| Service capacity and coverage | Students and patients 4 times the BSC values (200 per step instead of 50), capped at 2,500 / 4,500 / 1,500 students. Radius of schools and hospitals = the circle that holds the residents served at SvcDensity = 5000 residents per km² (5 x students, or the patients). Fire and police radius anchored to the Maxis stations (384-685 m). Jail and station inmates 4 times. | Half the Maxis values: more civic buildings are needed for the same city. |
| Jobs | One job per 15 students (K-12; real public schools have 8 pupils per staff member [12]), 20 (college), 60 residents served (hospitals, the Maxis clinic ratio). Power plants by technology, one job per 100 MW (nuclear; real plants 0.6-0.9 staff per MW [13]) to 300 MW (gas, hydro, wind). Fire stations on the Maxis jobs; pumping stations 3-10 operators. | One job per 30 students or patients. |
| Monthly cost | One economic anchor for every service: CostPerResident = 0.125 simoleons per resident served per month, scaled by served population<sup>0.9</sup> and by a factor per building type. The anchor and the factors are read from the Maxis buildings of `SimCity_1.dat`: each family costs what its Maxis buildings cost per unit served. | Independent constants per building type, mostly from model volume or capacity. |
| Plop cost | Months of monthly cost: PaybackCivic = 30 (education, health, safety), PaybackFuel (power, 20 to 80 by fuel), PaybackWater = 12, PaybackGarbage = 25. Sized for the SIM starting funds (1,000,000 / 750,000 / 500,000). | Independent formulas from model volume (for example `6.5 x int(1 + 0.0062 x Volume^1.1)` for an elementary school). |
| Power plants | Monthly cost = FuelFactor x PowerCostPerMW (= CostPerResident, 0.125) x output; FuelFactor per type, from 0.6 (coal) to 1.6 (microwave). On average the Maxis cost per MW. | Fixed fraction of the output per type, divided by 4 or 10. |
| Water and garbage | Same anchor: water cost scaled by output<sup>0.9</sup> with a factor per source (fresh 0.8, aquifer 1.0, desalination 2.5); garbage cost per resident served. | Fixed fractions of the output. |
| Parks | Monthly cost from the park and landmark effects and the cap relief the park gives (minimum 5). | Cost from a fixed monthly value plus the building worth. |

## Worked examples

The same model evaluated with both files (lot 4 x 4; capacity overrides at 0). Monthly cost is the sum of the budget items. Values are those the formulas produce.

| Building (model volume) | Quantity | SC4SIM | BSC | Monthly SC4SIM | Monthly BSC | Plop SC4SIM | Plop BSC |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Elementary school (3,000) | students | 1,000 | 250 | 800 | 400 | 24,000 | 273 |
| High school (6,000) | students | 1,000 | 250 | 937 | 375 | 28,150 | 1,307 |
| Medical clinic (3,000) | patients | 2,600 | 650 | 1,390 | 400 | 41,700 | 760 |
| Library (3,000) | patrons | 60,000 | 30,000 | 350 | 350 | 10,500 | 350 |
| Fire station (3,000) | radius (m) | 448 | 384 | 110 | 110 | 3,300 | 250 |
| Police station (3,000) | radius (m) | 400 | 336 | 90 | 70 | 2,700 | 140 |
| Coal plant (300,000) | MW | 19,600 | 19,600 | 1,450 | 188 | 87,000 | 8,500 |
| Gas plant (300,000) | MW | 18,100 | - | 2,050 | - | 41,000 | - |
| Aquifer water pump (3,000) | water | 91,000 | 91,000 | 2,050 | 150 | 24,500 | 635 |

**Cost per unit of service is what the player sees.** An SC4SIM elementary school costs 0.80 simoleons per student per month, as the Maxis K-8 school, against 1.60 for the BSC school; a clinic 0.53 per patient against 0.62 (Maxis 0.40 - 0.80). In the SC4SIM model each service costs in proportion to what it delivers. Its plop cost is paid back like an investment, which matches the larger starting funds of the SIM. In the BSC model the plop cost of a school is lower than one month of its operation.

## Anchoring to the Maxis buildings

The monthly costs are calibrated on the Maxis buildings of `SimCity_1.dat`, because the tax income of the game is balanced on them. The SC4SIM formulas, evaluated at the capacity of each Maxis building, give:

| Maxis building | Capacity | Maxis monthly | SC4SIM formula at the same capacity |
| --- | --- | --- | --- |
| K-8 School | 500 students | 400 | 450 |
| Larger Elementary School | 3,000 students | 2,000 | 2,050 |
| 9-12 Large School | 750 students | 750 | 700 |
| Large High School | 4,500 students | 3,750 | 3,560 |
| Urgent Care Clinic | 500 patients | 400 | 320 |
| Large Medical Center (helicopter) | 3,000 patients | 1,200 | 1,740 |
| Small Library | 30,000 | 250 | 200 |
| Coal / Natural Gas / Nuclear / Solar | 6,000 / 3,000 / 16,000 / 5,000 MW | 250 / 400 / 3,000 / 1,000 | 450 / 350 / 2,200 / 950 |
| Water Pumping Station | 20,000 | 350 | 525 |

Museums are costed by capacity at the level of the SC4SIM Science Museum (2,800 visitors for 450 a month, the cost of the Maxis museum). The SC4SIM buildings keep their larger capacities, so one of them replaces several Maxis buildings and costs about as much as they would together. Police stations already cost what the Maxis precincts cost (4-car 125, 36-car 250 a month) and fire stations keep the BSC values, close to Maxis (125 and 250).

{{< alert context="warning" >}}
**Revision.** The first version of the model anchored the cost on an estimate of the tax income per resident and came out 4 to 12 times below the Maxis cost per unit served (a 2,600-patient clinic cost 110 a month). It was replaced by the Maxis anchor on 19 November 2026; SC4SIM exemplars generated before that date must be regenerated.
{{< /alert >}}

**Verification with PIM-X.** Every value in this section was recomputed with the PIM-X code itself (its category reader and its Rebuild Properties routine, run on `new_properties.xml` and on the SC4SIM building exemplars with their lots). All 992 generator evaluations succeed except four placeholders that are not meant to be used (Network Enabling Dummy, Stoplight, RR Crossing, Effect). PIM-X expands the eval variables by plain text replacement; a check that compares it with a token-based expansion found no variable name that corrupts another. The same check is in the repository as `tools/check_pimx.py`: it evaluates every category and compares an installed SC4SIM package with the XML (capacity, plop and monthly cost, jobs, radii); the package rebuilt on 19 November 2026 reports no difference.

## Formula defects of the BSC Team model

Four BSC formulas are not valid expressions. PIM-X stops with an error when it evaluates them, so these generators cannot produce a building with the BSC file:

| Generator | Formula | Defect |
| --- | --- | --- |
| Biomass (power) | `BCost = (10*int(0.110*PowerOutput/10.))2` | Missing operator before the final 2 (the other plants divide by 2). |
| Fresh Water Pump | `Plop Cost = (50*int(0.07*WaterOutput/50.0)))/10` | One closing parenthesis too many. |
| Treatment Plant | `Bulldoze Cost = 10*int(1+0.06*WaterOutput/10))` | One closing parenthesis too many. |
| Medical Center with Helicopter | `Jobs2 = 2+int((ceil(Patients/37.5.))*3./5.)` | Invalid number `37.5.`. |

The SC4SIM file has none of them: every formula of its generators parses.

## Consequences for modders

- The CAM, CAM-SPAM and CAM-Vanilla controllers are balanced on the SC4SIM model. A civic or utility building made with the BSC file serves a quarter of the residents of its SC4SIM equivalent at a higher cost per resident. In an SC4SIM city it looks underpowered and expensive.
- Growable R, C and I buildings are generated identically by both files.
- Do not mix the two models in one release. Buildings made with the BSC file fall under the [partial compatibility rule](/docs/tech-specs/sc4sim/building-content-with-pim-x/): regenerate them with the SC4SIM file.
- For a plain vanilla or vanilla-like project, the BSC Team README itself recommends its file; for SC4SIM projects it recommends the CAM Version.

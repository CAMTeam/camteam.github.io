---
title : "Why Buildings Cost What They Cost"
description: "The SC4SIM model of capacities and costs, compared with Maxis, the BSC Team model and real cities."
lead: "Every civic and utility building has a capacity, a coverage, a monthly cost and a building cost. Those numbers are not chosen one by one: they come from a set of formulas, a \"model\", used when the building is made."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 10
draft: false
images: []
url: "docs/feature-guides/sc4sim/why-buildings-cost-what-they-cost"
toc: true
---

Besides the original Maxis buildings, shown as a reference, two models exist. The **BSC Team model** was imposed on the community through the old PIM-X: its building generators used the BSC formulas, and for years it was the only advanced tool for making lots, so every modder who used it produced BSC values whether they wanted to or not. The model was flawed from the start (schools for half the pupils of a real one, buildings that cost less to build than one month of their running costs, every kind of power plant with the same share of costs), and the BSC Team never explained the reasons behind its values: whatever documentation existed was lost when their private server crashed. It became a flawed standard, copied into years of plugins. The **SC4SIM model** is the one used by the buildings of SC4SIM. This page explains how they differ, what you will notice in your city, and how both compare with real cities.

{{< alert context="info" >}}
**Good to know.** The model belongs to the building, not to your game. The SC4SIM buildings use the SC4SIM model; a building made by another author with the BSC files keeps the BSC values, even in a city running SC4SIM.
{{< /alert >}}

## Why SC4SIM changed the model

The BSC values were chosen to make you build many small civic buildings: half the capacity of the Maxis buildings, fire and police stations that cover a few blocks, schools that cost less to build than to run for one month. That makes the game harder, but not more realistic. The SC4SIM model starts from how real public services work: you plan them by need and by budget.

| In a real city... | Maxis | BSC Team model | SC4SIM model |
| --- | --- | --- | --- |
| A school serves a whole neighbourhood: several hundred pupils. | 500 students (K-8), 750 (9-12): close to real schools. | 250 students per school. | 1,000 students and more per school (at most 2,500 for an elementary school). |
| Building a school costs about three years of its running costs. | Less than one month (K-8: 300 to build, 400 a month). | Less than one month of running it. | Two and a half years of running it: a real investment. |
| A fire station protects a district of a few thousand residents (about 6,400 per station in the US). | A radius of 384 to 685 m. | A radius of a few hundred metres. | A radius of 400 to 650 m, on the Maxis scale: in a dense SC4 district it covers about as many residents as a real station. |
| Coal and nuclear plants are expensive to build and cheap to run; gas plants the opposite. | Each plant has its own costs, but nuclear is the cheapest to build (13 months of running costs, coal 40). | Every plant costs the same share of its output. | Each type has its own balance: gas 20 months of running costs to build, coal 60, nuclear and hydroelectric 80. |
| Desalinated water costs much more than groundwater. | No desalination plant: pumps only. | Every water source costs the same. | Desalination costs 2.5 times an aquifer pump; fresh water a little less. |
| Services take a large but sustainable part of the city budget. | The reference: the game's taxes are balanced on these buildings. | No link between costs and your income. | Each service costs what the Maxis buildings cost for the same number of people. |

## Compared with real figures

Simoleons are not dollars, so the comparison uses proportions: how many pupils a school takes, how many months of running costs a new building is worth, how far a fire station reaches.

| Real figure (United States) | Real value | Maxis | BSC Team | SC4SIM |
| --- | --- | --- | --- | --- |
| Average public school [1] | Elementary 483 pupils, secondary 708 | 500 (K-8), 750 (9-12): close to the real average | 250: half the real average | 1,000 and more: a large district school |
| Cost to build a school, in months of its running costs [2][3] | About 35 months ($43,693 to build and $14,789 a year to run, per pupil) | 0.75 months (K-8) | Less than 1 month: about 50 times too low | 30 months: close to the real value |
| Distance covered by a fire engine company [4][5] | 1.5 miles (2.4 km); first engine within 4 minutes of travel | 384-685 m | 384 m: one sixth | 384-640 m, on the Maxis scale; SC4 districts are much denser than US suburbs, so a station covers about as many residents as a real one |
| Share of building cost in the price of power [6][7][8] | Coal about two thirds; gas about one quarter; nuclear at least 60% | Coal 40, gas 22, nuclear 13 months to build: nuclear the cheapest | Not distinguished | Gas 20, coal 60, nuclear 80 months to build: the real order |
| Cost of desalinated water [9][10] | Seawater $800-3,000 per acre-foot; the Carlsbad plant about twice the regional wholesale water | No desalination plant | Same as any water | 2.5 times an aquifer pump |

{{< bars title="Pupils per school" max="1000" caption="Real values: NCES, school year 2016-17 [1]. Grey = real reference, green = Maxis, orange = BSC Team, teal = SC4SIM." >}}
Real: average US elementary | 483 | real
Real: average US secondary | 708 | real
Maxis K-8 school | 500 | maxis
Maxis 9-12 school | 750 | maxis
BSC Team school | 250 | bsc
SC4SIM school | 1,000 | sim
{{< /bars >}}

{{< bars title="Cost to build a school, in months of its running costs" max="40" caption="Real value: $43,693 to build and $14,789 a year to run, per pupil [2][3]. The Maxis school (300 to build, 400 a month) and the BSC school are built for less than one month of their running costs." >}}
Real (US, per pupil) | 35 | real
Maxis K-8 school | 0.75 | maxis
BSC Team elementary school | 0.7 | bsc
SC4SIM elementary school | 30 | sim
{{< /bars >}}

{{< bars title="Distance covered by a fire station (metres)" max="3000" caption="Real value: 1.5 miles of travel distance for an engine company (ISO), about 4 minutes of travel (NFPA 1710) [4][5]. In metres SC4 stations look small, but an SC4 district holds many more residents per square kilometre." >}}
Real: ISO engine company | 2,414 | real
Maxis 2-engine station | 384 | maxis
Maxis 4-engine station | 585 | maxis
BSC Team fire station | 384 | bsc
SC4SIM fire station (4 engines) | 576 | sim
{{< /bars >}}

{{< bars title="Share of building costs in the price of power (%)" max="100" caption="Real values: EIA levelized costs (capital 65.8 of 99.6 $/MWh for coal, 17.5 of 68.6 for gas) and World Nuclear Association [6][7]. The BSC model gives every plant the same share; SC4SIM gives each type its own." >}}
Real: coal plant | 66 | real
Real: nuclear plant (at least) | 60 | real
Real: gas combined cycle | 26 | real
{{< /bars >}}

{{< bars title="Cost to build a power plant, in months of its running costs" max="80" caption="Plop cost divided by monthly cost. Maxis: coal 10,000 / 250, gas 9,000 / 400, nuclear 40,000 / 3,000, solar 30,000 / 1,000. In reality capital weighs most in nuclear and coal and least in gas (chart above): SC4SIM follows that order, Maxis makes nuclear the cheapest plant to build." >}}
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

## What you will notice in your city

| Building | Maxis | BSC Team (4 x 4 lot) | SC4SIM (same model) |
| --- | --- | --- | --- |
| Elementary school | K-8: 500 students, 400 a month, 300 to build | 250 students, 400 a month, 273 to build | 1,000 students, 800 a month, 24,000 to build |
| High school | 9-12: 750 students, 750 a month, 1,050 to build | 250 students, 375 a month, 1,307 to build | 1,000 students, 937 a month, 28,150 to build |
| Medical clinic | 500 patients, 400 a month, 400 to build | 650 patients, 400 a month, 760 to build | 2,600 patients, 1,390 a month, 41,700 to build |
| Fire station | 2 engines: radius 384 m, 125 a month, 250 to build | radius 384 m, 110 a month | radius 448 m, 110 a month, 3,300 to build |
| Police station | 4 cars: 125 a month, 250 to build | radius 336 m, 70 a month, 140 to build | radius 400 m, 90 a month, 2,700 to build |
| Coal power plant | 6,000 MW, 250 a month, 10,000 to build | 188 a month, 8,500 to build | 19,600 MW, 1,450 a month, 87,000 to build |

The Maxis column shows the Maxis building of the same kind, with its own size; the BSC and SC4SIM columns show the same model evaluated with each set of formulas.

{{< bars title="Monthly cost per person served (simoleons)" max="2" caption="Monthly cost divided by students or patients, from the table above. Maxis: K-8 school 400 for 500 students, clinic 400 for 500 patients." >}}
Elementary school, Maxis K-8 | 0.80 | maxis
Elementary school, BSC Team | 1.60 | bsc
Elementary school, SC4SIM | 0.80 | sim
Medical clinic, Maxis | 0.80 | maxis
Medical clinic, BSC Team | 0.62 | bsc
Medical clinic, SC4SIM | 0.53 | sim
{{< /bars >}}

- **Fewer, bigger schools and clinics.** One SC4SIM school does the work of four BSC schools (up to 2,500 students for an elementary school and 4,500 for a high school). A school or hospital covers the area that holds the residents it can serve, so a full one is also a well placed one.
- **Safety on the Maxis scale.** Fire and police stations cover a few hundred metres, as in Maxis: plan one for every district.
- **Public services are employers.** A school has one worker for every 15 pupils, a hospital one for every 60 residents it serves, a power plant the staff its technology needs (a nuclear plant many, a gas plant few): together they are a real share of the jobs of your city.
- **Maxis prices per person.** An SC4SIM elementary school costs 0.80 simoleons a month per student, the same as the Maxis K-8 school and half the BSC school (1.60); a clinic 0.53 per patient against 0.62. A big SC4SIM building costs about as much as the several Maxis buildings it replaces, so your budget behaves as the game expects.
- **Expensive to build.** New services are investments: you save up for them, as a real council does. The SC4SIM starting funds are larger to match.
- **Utilities with real trade-offs.** A coal plant is a big expense up front; desalination keeps you supplied but costs more every month.

{{< alert context="success" >}}
**Tip.** Plan a new district like a city planner: one school, one clinic, one fire and one police station placed at the centre, and a budget that can pay for them. Check the Health and Education graphs after a few months to see whether you need more.
{{< /alert >}}

## Why the SC4SIM model is better

Both older models get something right: Maxis prices services well for the number of people they serve, BSC asks you to plan your services carefully. SC4SIM keeps those strengths and fixes what each one gets wrong.

### Compared with the BSC Team model

- **Real proportions instead of arbitrary ones.** BSC schools take half the pupils of a real school; SC4SIM buildings are sized on real schools, hospitals and plants.
- **Building costs that mean something.** A BSC building costs less to build than one month of running it; an SC4SIM service costs about 30 months, close to the 35 of a real school.
- **Every kind of power plant is different.** BSC gives all plants the same share of costs; SC4SIM gives each technology its own balance between building and running costs.
- **Costs tied to your income.** BSC prices have no link with the taxes the game collects; SC4SIM services cost what the Maxis buildings cost per person served, the level the taxes are balanced for.
- **Explained and checkable.** BSC never explained its values; every SC4SIM value comes from a formula written in `New_Properties.xml`, with its reason next to it, and a script checks that the buildings match it.

### Compared with Maxis

- **Building costs that mean something.** A Maxis school costs 300 to build and 400 a month: less than one month. SC4SIM services cost about 30 months, power plants 20 to 80 depending on the technology.
- **Power plants in the real order.** Maxis makes the nuclear plant the cheapest to build (13 months of running costs, coal 40). In SC4SIM nuclear and hydroelectric cost the most to build (80 months), gas the least (20).
- **Consistent jobs.** The Maxis K-8 school has one worker for 31 pupils, the 9-12 school one for 7.5 and the Large High School one for 45. Every SC4SIM school has one for 15 (real public schools: one staff member for 8 pupils [11]); power plants have the staff their technology needs (nuclear one per 100 MW, gas one per 300 [12]).
- **Coverage that matches capacity.** Maxis radii are set by hand. An SC4SIM school or hospital covers the area that holds the residents it can serve, so it is never full while covering empty land, nor idle while people nearby go without.
- **One rule for every building.** Maxis has one hand-made value per building; SC4SIM computes every building, from the Maxis ones to custom lots, with the same formulas, so a new lot fits the game without guesswork.

{{< alert context="info" >}}
**Where Maxis is still closer to reality: school size.** A Maxis school takes 500 to 750 pupils, about the real average; SC4SIM schools are bigger (up to 2,500 for an elementary school and 4,500 for a high school), so that a city needs fewer of them.
{{< /alert >}}

| | Maxis | BSC Team | SC4SIM |
| --- | --- | --- | --- |
| Cost per person served | Balanced with the taxes | School twice Maxis, clinic lower | Close to Maxis |
| Building cost (months of running costs) | 0.75 to 3 | Less than 1 | 30 (services), 20 to 80 (power) |
| Power plants | Nuclear cheapest to build | All the same | Real order by technology |
| Jobs | Inconsistent (1 per 7.5 to 45 pupils) | 1 per 30 pupils or patients | 1 per 15 pupils, staff by technology |
| Coverage | Set by hand | Set by hand | From the residents served |
| School size | 500-750, real | 250, too small | 1,000-4,500, large |
| Documented | No | No (lost) | Yes, formula by formula |

### Conclusion: the model that fits SimCity 4 best

Measured against the real figures quoted on this page, SC4SIM is the closest of the three models on almost every count, and it stays inside the economy the game was balanced for:

| Real figure | Real value | Maxis | BSC Team | SC4SIM |
| --- | --- | --- | --- | --- |
| Months of running costs to build a school [2][3] | about 35 | 0.75 (2% of real) | under 1 (under 3%) | 30 (86%) |
| Pupils per school worker [11] | 8 all staff, 16 per teacher | 7.5 to 45: the 9-12 school matches the real 8, the others do not | 30 | about 15 in every school: the teacher ratio, with one consistent rule |
| Plant that costs the most to build, per month of running costs [6][7] | nuclear and coal; gas the least | coal; nuclear the least | all the same | nuclear and hydro; gas the least |
| Staff per MW, nuclear against gas [12] | about 10 times more | gas has the most | not distinguished | 3 times more, same order |
| Residents protected by one fire station (US: 52,007 stations for 332 million people) | about 6,400 | about 2,300-7,400 | about 2,300 | about 2,300-6,400 (was 25,000 to 140,000) |
| Average school size [1] | 483-708 pupils | 500-750 | 250 | 1,000-4,500 |
| Cost per person served, against the game's taxes | - | the reference (school and clinic 0.80) | school twice (1.60), clinic lower (0.62) | close to Maxis (school 0.75, clinic 0.57) |

Of the six real figures, SC4SIM comes clearly closest on three (building costs, the order of power plants and the staff of nuclear against gas plants), ties on two (fire protection, where its radii are the Maxis ones, and school staff, where it follows the teacher ratio with one rule while Maxis is right for one school and wrong for the others), and is behind on one, the size of schools, a deliberate choice so that a city needs fewer, larger schools. Maxis comes closest on one, BSC on none. SC4SIM gets there without breaking the game: it costs about what the Maxis buildings cost per person served, so the taxes, demand and difficulty levels Maxis tuned still work. Maxis is balanced but not realistic, BSC is neither; the SC4SIM model is **realistic and balanced at the same time**, with every value written down as a formula anyone can check. That is why it is the model SC4SIM builds on, and the one we recommend for every new civic or utility lot.

{{< alert context="warning" >}}
**Limits of the comparison.** The real figures are US values; the BSC column is one model building (a 4 x 4 lot evaluated with the BSC formulas), and other sizes give other BSC values; residents per fire station assume 5,000 residents per square kilometre, the density the SC4SIM model uses, and a denser district puts more people in the same radius.
{{< /alert >}}

## Sources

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
11. NCES, *Digest of Education Statistics 2016*: pupils per staff member in public schools. <https://nces.ed.gov/programs/digest/d16/ch_2.asp>
12. World Nuclear News: staffing levels at US nuclear plants (staff per MWe). <https://wnn.world-nuclear.org/articles/staffing-levels-steady-at-us-plants>

Modders: the formulas are in [Generation algorithms: SC4SIM model and BSC Team model](/docs/tech-specs/sc4sim/generation-models/) in the Tech Specs.

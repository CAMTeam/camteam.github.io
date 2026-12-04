---
title : "Ordinances"
description: "What the ordinances of Colossus Addon Mod - Ordinances cost and what they do."
summary: "The new and revised ordinances of CAM: costs, effects and how to choose them."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
draft: false
images: []
weight: 25
url: "docs/feature-guides/ordinances/"
---

Ordinances are city policies you enact from the Budget window. Each one has a cost when you enact it, a cost when you repeal it, and a monthly cost made of a fixed part plus a part that grows with your city. In return it changes pollution, crime, health, education, demand or travel habits across the whole city.

**Colossus Addon Mod - Ordinances** revises the 19 Maxis ordinances and adds a new one, so that ordinances have a more influential role in the growth of the city: some promote development, others earn money at the expense of influence. Install it as described in [Installing the Ordinances](/docs/getting-started/installing-the-ordinances/).

## How to read the effects

- **Multipliers** (pollution, garbage, crime, flammability, power and water consumption, demand): `x0.8` means 20% less, `x1.05` means 5% more.
- **Percentages** (health and education): `100` leaves the value unchanged, `115` raises it by 15%, `90` lowers it by 10%.
- **Mayor rating** is added to your rating for as long as the ordinance is in force.
- **Travel strategy** shifts the share of residents (R$, R$$, R$$$) choosing mass transit, the car or the fastest route, in percentage points.

{{< alert context="warning" >}}
**Version 3.3.1.** These pages describe version 3.3.1, whose in-game descriptions show the values the game uses. In version 3.3.0 the descriptions showed enactment and repeal costs of 10 or 20 simoleons and a few wrong effects, Youth Curfew multiplied flammability by 110 and repealing Clean Air paid the city 350 simoleons: see the [Data check](/docs/tech-specs/ordinances/data-check/).
{{< /alert >}}

## All ordinances

| Ordinance | Group | Enactment cost | Monthly cost | Effects |
| --- | --- | --- | --- | --- |
| [Paying Parking](/docs/feature-guides/ordinances/paying-parking/) | New | 150 | earns 0 + 0.015 per resident | Traffic air pollution +5%, Mayor rating -10, more mass transit |
| [Clean Air and Water Act](/docs/feature-guides/ordinances/revised-maxis-ordinances/#clean-air-and-water-act) | Environment | 500 | 200 + 0.008 per resident | Air pollution -20%, Traffic air pollution -40%, Water pollution -50%, I-D -15%, I-HT +5%, fewer car trips |
| [Automobile Emission Reduction Act](/docs/feature-guides/ordinances/revised-maxis-ordinances/#automobile-emission-reduction-act) | Environment | 200 | 50 + 0.004 per resident | Air pollution -5%, Traffic air pollution -10%, Health quotient (HQ) boost +2%, Mayor rating +2 |
| [Nuclear Free Zone](/docs/feature-guides/ordinances/revised-maxis-ordinances/#nuclear-free-zone) | Environment | 0 | 50 + 0.001 per resident | I-HT -10%, I-R +5%, Mayor rating +5 |
| [Landfill Gas Recovery Program](/docs/feature-guides/ordinances/revised-maxis-ordinances/#landfill-gas-recovery-program) | Environment | 200 | 20 + 0.001 per resident | Air pollution -5% |
| [Tire Recycling Program](/docs/feature-guides/ordinances/revised-maxis-ordinances/#tire-recycling-program) | Environment | 250 | 20 + 0.001 per resident | Water pollution -5%, Garbage -5% |
| [Paper Waste Reduction Program](/docs/feature-guides/ordinances/revised-maxis-ordinances/#paper-waste-reduction-program) | Environment | 250 | 20 + 0.0035 per resident | Garbage -15%, Co$$ -1%, Co$$$ -1% |
| [Trash Presort Requirement](/docs/feature-guides/ordinances/revised-maxis-ordinances/#trash-presort-requirement) | Environment | 150 | 150 + 0.003 per simoleon of Recycling funding | Water pollution -10%, Garbage -15% |
| [Carpool Incentive Program](/docs/feature-guides/ordinances/revised-maxis-ordinances/#carpool-incentive-program) | Transportation | 800 | 50 + 0.005 per resident | Air pollution -2%, Traffic air pollution -10%, more mass transit |
| [Commuter Shuttle Service](/docs/feature-guides/ordinances/revised-maxis-ordinances/#commuter-shuttle-service) | Transportation | 800 | 50 + 0.005 per resident | Air pollution -2%, Traffic air pollution -10%, more mass transit |
| [Power Conservation Act](/docs/feature-guides/ordinances/revised-maxis-ordinances/#power-conservation-act) | Utilities | 1,000 | 0 + 0.005 per resident | Power consumption -25%, I-D -2%, I-HT +2%, I-M -2%, Mayor rating -2 |
| [Water Conservation Program](/docs/feature-guides/ordinances/revised-maxis-ordinances/#water-conservation-program) | Utilities | 1,000 | 50 + 0.005 per resident | Water consumption -25%, I-D -2%, I-HT +2%, I-M -2%, I-R -5%, Mayor rating -2 |
| [Free Clinic Program](/docs/feature-guides/ordinances/revised-maxis-ordinances/#free-clinic-program) | Health, education and safety | 150 | 150 + 0.005 per simoleon of Medical Clinics funding | Health quotient (HQ) boost +15%, HQ decay rate +100%, Health capacity +15%, Health coverage radius +15% |
| [Community CPR Training Program](/docs/feature-guides/ordinances/revised-maxis-ordinances/#community-cpr-training-program) | Health, education and safety | 10 | 50 + 0.005 per resident | Health quotient (HQ) boost +50%, Education quotient (EQ) boost +10% |
| [Pro-Reading Campaign](/docs/feature-guides/ordinances/revised-maxis-ordinances/#pro-reading-campaign) | Health, education and safety | 150 | 150 + 0.005 per simoleon of Libraries funding | Education quotient (EQ) boost +15%, EQ decay rate +100%, School capacity +15%, School coverage radius +15% |
| [Smoke Detector Program](/docs/feature-guides/ordinances/revised-maxis-ordinances/#smoke-detector-program) | Health, education and safety | 150 | 0 + 0.002 per resident | Flammability -50%, Health quotient (HQ) boost +2%, I-M +2% |
| [Neighborhood Watch Program](/docs/feature-guides/ordinances/revised-maxis-ordinances/#neighborhood-watch-program) | Health, education and safety | 150 | 100 + 0.001 per resident | Crime -20% |
| [Junior Sports Programs](/docs/feature-guides/ordinances/revised-maxis-ordinances/#junior-sports-programs) | Health, education and safety | 200 | 100 + 0.003 per simoleon of Parks funding | Crime -15%, Education quotient (EQ) boost +3% |
| [Youth Curfew Act](/docs/feature-guides/ordinances/revised-maxis-ordinances/#youth-curfew-act) | Health, education and safety | 1,000 | 250 + 0.004 per resident | Crime -65%, Flammability +10%, Health capacity -10%, Education quotient (EQ) boost -10%, Mayor rating -20 |
| [Tourism Promotion Program](/docs/feature-guides/ordinances/revised-maxis-ordinances/#tourism-promotion-program) | Economy | 200 | 250 + 0.01 per simoleon of Landmarks funding | Cs$ +5%, Cs$$ +5%, Cs$$$ +5% |

The pages of this section:

- [Paying Parking](/docs/feature-guides/ordinances/paying-parking/), the new income ordinance.
- [Revised Maxis ordinances](/docs/feature-guides/ordinances/revised-maxis-ordinances/), the 19 ordinances of the base game, group by group.
- [Choosing ordinances](/docs/feature-guides/ordinances/choosing-ordinances/): which ordinance helps with which problem, and what it costs you.

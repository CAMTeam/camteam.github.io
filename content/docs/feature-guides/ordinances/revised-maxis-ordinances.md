---
title : "Revised Maxis Ordinances"
description: "The 19 ordinances of the base game as CAM revises them: costs and effects, group by group."
lead: "CAM keeps the 19 ordinances of the base game, with new costs and new or stronger effects. The values below are those the game uses."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 2
draft: false
images: []
url: "docs/feature-guides/ordinances/revised-maxis-ordinances"
toc: true
---

Monthly costs are a fixed part plus a part per resident, or per simoleon of funding of a department. For example, the Clean Air and Water Act costs 200 + 0.008 per resident: 600 simoleons a month at 50,000 residents.

## Environment

### Clean Air and Water Act

| | |
| --- | --- |
| Enactment cost | 500 |
| Repeal cost | refunds 350 ([to check](/docs/tech-specs/ordinances/data-check/)) |
| Monthly cost | 200 + 0.008 per resident |
| Air pollution | -20% (x0.8) |
| Traffic air pollution | -40% (x0.6) |
| Water pollution | -50% (x0.5) |
| Demand I-D (dirty industry) | -15% (x0.85) |
| Demand I-HT (high tech) | +5% (x1.05) |
| Travel strategy | R$: car -5; R$$: car -5; R$$$: car -5 |

### Automobile Emission Reduction Act

| | |
| --- | --- |
| Enactment cost | 200 |
| Repeal cost | 100 |
| Monthly cost | 50 + 0.004 per resident |
| Air pollution | -5% (x0.95) |
| Traffic air pollution | -10% (x0.9) |
| Health quotient (HQ) boost | +2% (102) |
| Mayor rating | +2 |

### Nuclear Free Zone

| | |
| --- | --- |
| Enactment cost | 0 |
| Repeal cost | 100 |
| Monthly cost | 50 + 0.001 per resident |
| Demand I-HT (high tech) | -10% (x0.9) |
| Demand I-R (farms) | +5% (x1.05) |
| Mayor rating | +5 |
| Condition (in-game description) | no nuclear power plants can be built |

### Landfill Gas Recovery Program

| | |
| --- | --- |
| Enactment cost | 200 |
| Repeal cost | 50 |
| Monthly cost | 20 + 0.001 per resident |
| Air pollution | -5% (x0.95) |
| Condition (in-game description) | a landfill and a gas power plant |

### Tire Recycling Program

| | |
| --- | --- |
| Enactment cost | 250 |
| Repeal cost | 100 |
| Monthly cost | 20 + 0.001 per resident |
| Water pollution | -5% (x0.95) |
| Garbage | -5% (x0.95) |

### Paper Waste Reduction Program

| | |
| --- | --- |
| Enactment cost | 250 |
| Repeal cost | 50 |
| Monthly cost | 20 + 0.0035 per resident |
| Garbage | -15% (x0.85) |
| Demand Co$$ (offices) | -1% (x0.99) |
| Demand Co$$$ (offices) | -1% (x0.99) |

### Trash Presort Requirement

| | |
| --- | --- |
| Enactment cost | 150 |
| Repeal cost | 50 |
| Monthly cost | 150 + 0.003 per simoleon of Recycling funding |
| Water pollution | -10% (x0.9) |
| Garbage | -15% (x0.85) |
| Condition (in-game description) | a recycling center |

## Transportation

### Carpool Incentive Program

| | |
| --- | --- |
| Enactment cost | 800 |
| Repeal cost | 100 |
| Monthly cost | 50 + 0.005 per resident |
| Air pollution | -2% (x0.98) |
| Traffic air pollution | -10% (x0.9) |
| Travel strategy | R$: mass transit +15, car -15; R$$: mass transit +15, car -15; R$$$: mass transit +25, car -25 |

### Commuter Shuttle Service

| | |
| --- | --- |
| Enactment cost | 800 |
| Repeal cost | 100 |
| Monthly cost | 50 + 0.005 per resident |
| Air pollution | -2% (x0.98) |
| Traffic air pollution | -10% (x0.9) |
| Travel strategy | R$: mass transit +15, fastest route -15; R$$: mass transit +25, fastest route -25; R$$$: mass transit +15, fastest route -15 |

## Utilities

### Power Conservation Act

| | |
| --- | --- |
| Enactment cost | 1,000 |
| Repeal cost | 150 |
| Monthly cost | 0 + 0.005 per resident |
| Power consumption | -25% (x0.75) |
| Demand I-D (dirty industry) | -2% (x0.98) |
| Demand I-HT (high tech) | +2% (x1.02) |
| Demand I-M (manufacturing) | -2% (x0.98) |
| Mayor rating | -2 |

### Water Conservation Program

| | |
| --- | --- |
| Enactment cost | 1,000 |
| Repeal cost | 150 |
| Monthly cost | 50 + 0.005 per resident |
| Water consumption | -25% (x0.75) |
| Demand I-D (dirty industry) | -2% (x0.98) |
| Demand I-HT (high tech) | +2% (x1.02) |
| Demand I-M (manufacturing) | -2% (x0.98) |
| Demand I-R (farms) | -5% (x0.95) |
| Mayor rating | -2 |

## Health, education and safety

### Free Clinic Program

| | |
| --- | --- |
| Enactment cost | 150 |
| Repeal cost | 50 |
| Monthly cost | 150 + 0.005 per simoleon of Medical Clinics funding |
| Health quotient (HQ) boost | +15% (115) |
| HQ decay rate | +100% (200) |
| Health capacity | +15% (115) |
| Health coverage radius | +15% (115) |

### Community CPR Training Program

| | |
| --- | --- |
| Enactment cost | 10 |
| Repeal cost | 10 |
| Monthly cost | 50 + 0.005 per resident |
| Health quotient (HQ) boost | +50% (150) |
| Education quotient (EQ) boost | +10% (110) |

### Pro-Reading Campaign

| | |
| --- | --- |
| Enactment cost | 150 |
| Repeal cost | 50 |
| Monthly cost | 150 + 0.005 per simoleon of Libraries funding |
| Education quotient (EQ) boost | +15% (115) |
| EQ decay rate | +100% (200) |
| School capacity | +15% (115) |
| School coverage radius | +15% (115) |

### Smoke Detector Program

| | |
| --- | --- |
| Enactment cost | 150 |
| Repeal cost | 25 |
| Monthly cost | 0 + 0.002 per resident |
| Flammability | -50% (x0.5) |
| Health quotient (HQ) boost | +2% (102) |
| Demand I-M (manufacturing) | +2% (x1.02) |

### Neighborhood Watch Program

| | |
| --- | --- |
| Enactment cost | 150 |
| Repeal cost | 0 |
| Monthly cost | 100 + 0.001 per resident |
| Crime | -20% (x0.8) |
| Condition (in-game description) | a police station |

### Junior Sports Programs

| | |
| --- | --- |
| Enactment cost | 200 |
| Repeal cost | 50 |
| Monthly cost | 100 + 0.003 per simoleon of Parks funding |
| Crime | -15% (x0.85) |
| Education quotient (EQ) boost | +3% (103) |
| Condition (in-game description) | a park |

### Youth Curfew Act

| | |
| --- | --- |
| Enactment cost | 1,000 |
| Repeal cost | 150 |
| Monthly cost | 250 + 0.004 per resident |
| Crime | -65% (x0.35) |
| Flammability | x110 (probable error, see [Data check](/docs/tech-specs/ordinances/data-check/)) |
| Health capacity | -10% (90) |
| Education quotient (EQ) boost | -10% (90) |
| Mayor rating | -20 |

## Economy

### Tourism Promotion Program

| | |
| --- | --- |
| Enactment cost | 200 |
| Repeal cost | 50 |
| Monthly cost | 250 + 0.01 per simoleon of Landmarks funding |
| Demand Cs$ (services) | +5% (x1.05) |
| Demand Cs$$ (services) | +5% (x1.05) |
| Demand Cs$$$ (services) | +5% (x1.05) |

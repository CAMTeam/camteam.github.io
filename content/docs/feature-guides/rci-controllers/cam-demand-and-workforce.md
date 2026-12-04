---
title : "CAM: Demand and Workforce"
description: "Demand ranges, census drives and workforce drives of the CAM Controller."
lead: "Who works where: how the CAM Controller spreads the jobs of each commercial and industrial type over the three wealth levels, and which jobs each kind of Sim is willing to take."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 2
draft: false
images: []
url: "docs/feature-guides/rci-controllers/cam-demand-and-workforce"
toc: true
---

## Demand ranges

The demand of each RCI type in Rush Hour ranged from -6,000 to +6,000. CAM 1.0 extended most ranges to +24,000, so buildings with much higher capacities could grow. The CAM Controller goes further: **-10,000 to +54,000** for every residential, commercial and industrial type. It also raises the number of buildings that can be under construction at the same time, so very demanding buildings can still develop.

| Demand source | Range |
| --- | --- |
| R$, R$$, R$$$, CS$, CS$$, CS$$$, CO$$, CO$$$, I-R, I-D, I-M, I-HT | -10,000 to +54,000 each |
| Residential (total) | -30,000 to +162,000 |
| Commercial services | -30,000 to +162,000 |
| Commercial office | -20,000 to +108,000 |
| Commercial (total) | -50,000 to +270,000 |
| Industrial (total) | -40,000 to +216,000 |
| Jobs | -18,000 to +72,000 |

Farms will never reach a capacity of 54,000, but giving every developer the same range keeps the balance between them and does no harm.

## Census drives: which wealth works where

A commercial or industrial building's exemplar gives only its total number of jobs. The census drives decide how those jobs are shared among low ($), medium ($$) and high ($$$) wealth workers.

| Worker | CO$$$ | CO$$ | CS$$$ | CS$$ | CS$ | I-HT | I-M | I-D | I-R |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R$$$ | 25% | 20% | 18% | 5% | 2% | 25% | 8% | 2% | 2% |
| R$$ | 55% | 50% | 30% | 27% | 4% | 60% | 50% | 18% | 23% |
| R$ | 20% | 30% | 52% | 68% | 94% | 15% | 42% | 80% | 75% |

Compared with Rush Hour, CAM moves some R$$ jobs out, for more balanced cities, and fixes two flaws of the original tables:

- **High-tech industry.** I-HT employed 10% R$ and 10% R$$$; because of a game bug the R$$$ share came out as 0%. SC4SIM now fixes that bug in the engine for every building (see [High-tech industry with no $$$ jobs](/docs/feature-guides/sc4sim/game-fixes/#high-tech-industry-with-no--jobs)).
- **Farms.** I-R had census drives for only 20% of its jobs; CAM raises them to 100%, so farms become a full part of industry.

Rush Hour, for comparison:

| Worker | CO$$$ | CO$$ | CS$$$ | CS$$ | CS$ | I-HT | I-M | I-D | I-R |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R$$$ | 15% | 10% | 8% | 5% | 0% | 10% | 5% | 0% | 0% |
| R$$ | 65% | 50% | 30% | 27% | 0% | 80% | 45% | 0% | 0% |
| R$ | 20% | 40% | 62% | 68% | 100% | 10% | 50% | 100% | 20% |

## Workforce drives: which jobs Sims accept

The workforce drives say which occupations each kind of Sim accepts, by wealth and education quotient (EQ). The totals exceed 100%: a Sim may accept more than one type of job, and staying at 100% made cities stagnate. Farms are counted apart, and education no longer keeps Sims away from them; highly educated R$$$ Sims still refuse to work on farms.

| Wealth | EQ | CO$$$ | CO$$ | CS$$$ | CS$$ | CS$ | I-HT | I-M | I-D | I-R |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R$$$ | 150 - 200 | 65% | - | 30% | - | - | 30% | - | - | - |
| | 100 - 150 | 55% | 20% | 25% | 5% | - | 20% | - | - | 15% |
| | 50 - 100 | 40% | 50% | 20% | 10% | - | - | 5% | - | 45% |
| | 0 - 50 | 20% | 55% | 5% | 20% | 5% | - | 10% | 10% | 65% |
| R$$ | 150 - 200 | 35% | 10% | 5% | 25% | - | 50% | - | - | 60% |
| | 100 - 150 | 25% | 20% | - | 30% | - | 25% | 25% | - | 75% |
| | 50 - 100 | 10% | 35% | - | 25% | 5% | - | 40% | 10% | 90% |
| | 0 - 50 | - | 25% | - | 20% | 10% | - | 45% | 25% | 115% |
| R$ | 150 - 200 | 15% | 65% | - | 15% | 15% | 15% | - | - | 95% |
| | 100 - 150 | - | 20% | - | 10% | 20% | - | 45% | 30% | 105% |
| | 50 - 100 | - | - | - | 5% | 25% | - | 35% | 60% | 131% |
| | 0 - 50 | - | - | - | - | 30% | - | - | 95% | 166% |

Every value on this page matches the CAM 2.1 manual and the current controller.

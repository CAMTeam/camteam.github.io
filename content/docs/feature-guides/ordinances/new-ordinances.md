---
title : "New Ordinances"
description: "The ordinances added by CAM to the base game: what they cost and what they do."
lead: "Besides revising the Maxis ordinances, CAM adds new ones. Some promote urban development, others earn you money at the expense of influence. More new ordinances will be added in future versions."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 1
draft: false
images: []
url: "docs/feature-guides/ordinances/new-ordinances"
toc: true
aliases: ["/docs/feature-guides/ordinances/paying-parking/"]
---

The new ordinances need the [Custom Ordinance Exemplar Host DLL](https://community.simtropolis.com/files/file/36860-custom-ordinance-exemplar-host-dll/): without it, they do not appear in the game.

| Ordinance | Type | Enactment cost | Monthly | Main effects |
| --- | --- | --- | --- | --- |
| [Paying Parking](#paying-parking) | Income | 150 | earns 0.015 per resident | Mayor rating -10, more mass transit, traffic air pollution +5% |

## Paying Parking

| | |
| --- | --- |
| Enactment cost | 150 |
| Repeal cost | 0 |
| Monthly income | 0 + 0.015 per resident |
| Traffic air pollution | +5% (x1.05) |
| Mayor rating | -10 |
| Travel strategy | R$: mass transit +5, car -5; R$$: mass transit +5, car -5; R$$$: mass transit +5, car -5 |

Paying Parking installs parking meters across the city. It is an **income ordinance**: instead of costing money every month, it earns money, at the price of a lower mayor rating.

- **Income.** The ordinance earns 0.015 simoleons a month per resident: 150 a month at 10,000 residents, 750 at 50,000, 1,500 at 100,000. It appears in the income part of the budget.
- **Mayor rating.** Residents do not like paying to park: the rating drops by 10 points for as long as the ordinance is in force.
- **Travel.** Residents of every wealth level are 5 points more likely to choose mass transit and 5 points less likely to take the car.
- **Traffic pollution.** Air pollution from traffic rises by 5%.

{{< alert context="success" >}}
**When to use it.** Paying Parking pays off in a large city with a good mass transit network, where the extra riders have somewhere to go and the income is high. In a small city the income is low and the rating loss weighs more.
{{< /alert >}}

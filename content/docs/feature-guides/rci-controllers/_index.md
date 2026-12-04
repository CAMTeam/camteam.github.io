---
title : "RCI Controllers"
description: "How the three CAM RCI controllers drive growth: CAM, CAM-SPAM and CAM-Vanilla."
summary: "Growth stages, demand, workforce, stage caps and desirability of the CAM, CAM-SPAM and CAM-Vanilla controllers."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
draft: false
images: []
weight: 5
url: "docs/feature-guides/rci-controllers/"
---

The RCI controller is the core of the Colossus Addon Mod. It holds the demand sources, the developer settings of every residential, commercial and industrial type (growth stages, caps, desirability), the census and workforce drives, and the tuning of the main simulators. Install [only one](/docs/getting-started/installing-the-rci-controllers/).

{{< alert context="warning" >}}
**Controller review.** The three controllers are going through a general review: each one is compared, byte by byte, with the decompiled code of SimCity 4 1.1.641. Until the review is complete, thresholds, costs, rewards and advisor messages may change from one release to the next. Your cities stay compatible.
{{< /alert >}}

## Choosing a controller

| | CAM | CAM-SPAM | CAM-Vanilla |
| --- | --- | --- | --- |
| Residential and commercial stages | 1 - 15 | 1 - 8 | 1 - 8 |
| Industrial stages (I-D, I-M, I-HT) | 1 - 10 | 1 - 3 | 1 - 3 |
| Farm stages (I-R) | 1 - 10 | 1 - 5 (SPAM parcel classes AG-1 to AG-5) | 1 - 3 |
| Demand range of each RCI type | -10,000 to +54,000 | -6,000 to +6,000 | -6,000 to +6,000 |
| Census drives (which wealth works where) | CAM 2.1 tables | Rush Hour tables; farms 50 / 45 / 5% | Rush Hour tables |
| Stage caps and desirability thresholds | CAM | Maxis, farms with SPAM values | Maxis |
| Shared simulators (crime, fire, police, land value, parks, utilities, zone manager) | CAM | same as CAM | same as CAM |
| Residential simulator (education, health) | ERM, 80% of education kept, CAM 2.1 workforce curve | ERM, 80% of education kept | ERM, 80% of education kept |

The pages of this section:

- **CAM Controller:** [Growth stages](/docs/feature-guides/rci-controllers/cam-growth-stages/), [Demand and workforce](/docs/feature-guides/rci-controllers/cam-demand-and-workforce/), [Stage caps and desirability](/docs/feature-guides/rci-controllers/cam-stage-caps-and-desirability/), [CAMeLots and compatibility](/docs/feature-guides/rci-controllers/camelots-and-compatibility/).
- [CAM-SPAM Controller](/docs/feature-guides/rci-controllers/cam-spam-controller/).
- [CAM-Vanilla Controller](/docs/feature-guides/rci-controllers/cam-vanilla-controller/).
- **All controllers:** [Education](/docs/feature-guides/rci-controllers/education/), how Sims gain and lose education and how schools shape the workforce.

The CAM Controller pages are based on the CAM 2.1 manual by InvisiChem (January 2016), whose tables describe the **Extended (InvisiChem)** play style, the one the CAM Controller uses. Every value was checked against the current controller (`CAM_Controller.dat` 3.1.1): where the manual and the controller differ, the pages give the controller's value and say so.

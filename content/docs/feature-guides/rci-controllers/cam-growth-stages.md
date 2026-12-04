---
title : "CAM: Growth Stages"
description: "How the CAM Controller extends the growth stages, and the regional capacity each stage needs."
lead: "Development of growable lots in SimCity 4 is based on the Growth Stage of each lot. The Colossus Addon Mod extends the stages, so cities progress from small stores, single houses and small farms to office towers, high rises and large factories less rapidly and much more realistically."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 1
draft: false
images: []
url: "docs/feature-guides/rci-controllers/cam-growth-stages"
toc: true
---

## Stages in the base game and in CAM

| Type | SimCity 4 (Deluxe / Rush Hour) | CAM Controller |
| --- | --- | --- |
| Residential | 1 - 8 | 1 - 15 (9 - 15 are new) |
| Commercial | 1 - 8 | 1 - 15 (9 - 15 are new) |
| Industrial | 1 - 3 | 1 - 10 (4 - 10 are new) |
| Agriculture | 1 - 3 | 1 - 10 (7 in CAM 1.0) |

The extended stages also give you control through zoning density. For a rural town, zone only light density, with some medium in larger areas. Skyscrapers and other large buildings become possible in well developed regions: high density zoning lets them grow when the region is ready.

Each higher stage must have a denser population than any lower one, otherwise lots do not upgrade. This rule applies to all growable lots except farms, which do not upgrade. For every lot in the game to develop as intended, all of them must follow the same stage rules (see [CAMeLots and compatibility](/docs/feature-guides/rci-controllers/camelots-and-compatibility/)).

## Stage versus size

The stage that can appear depends on the **total regional capacity** of the type: residential on the regional residential capacity, commercial on the regional commercial capacity (CO + CS), industry on the regional industrial capacity (I-R + I-D + I-M + I-HT, farms included). The tables give the capacity that must be passed before buildings of each stage can appear. Above it, a share of new buildings takes that stage, and the share grows with the region.

These are the thresholds of the **Extended (InvisiChem)** play style, the one in the CAM Controller.

### Residential

| Stage | R$ | R$$ | R$$$ |
| --- | --- | --- | --- |
| 1 | - | - | - |
| 2 | 2,000 | 3,000 | 4,000 |
| 3 | 3,410 | 5,114 | 6,818 |
| 4 | 7,464 | 11,192 | 14,920 |
| 5 | 16,010 | 24,006 | 32,002 |
| 6 | 33,660 | 50,468 | 67,280 |
| 7 | 69,358 | 103,992 | 138,636 |
| 8 | 140,074 | 210,024 | 279,988 |
| 9 | 277,268 | 415,734 | 554,222 |
| 10 | 537,926 | 806,564 | 1,075,244 |
| 11 | 827,484 | 1,240,724 | 1,654,030 |
| 12 | 1,261,592 | 1,891,626 | 2,521,758 |
| 13 | 1,906,348 | 2,858,374 | 3,810,542 |
| 14 | 2,855,020 | 4,280,812 | 5,706,818 |
| 15 | 4,237,794 | 6,354,140 | 8,470,806 |

### Commercial

| Stage | CO$$ | CO$$$ | CS$ | CS$$ | CS$$$ |
| --- | --- | --- | --- | --- | --- |
| 1 | - | - | - | - | - |
| 2 | 600 | 800 | 400 | 600 | 800 |
| 3 | 1,022 | 1,364 | 680 | 1,022 | 1,364 |
| 4 | 2,236 | 2,984 | 1,488 | 2,236 | 2,984 |
| 5 | 4,798 | 6,398 | 3,194 | 4,798 | 6,398 |
| 6 | 10,088 | 13,450 | 6,714 | 10,088 | 13,450 |
| 7 | 20,788 | 27,714 | 13,834 | 20,788 | 27,714 |
| 8 | 41,986 | 55,972 | 27,940 | 41,986 | 55,972 |
| 9 | 83,110 | 110,792 | 55,306 | 83,110 | 110,792 |
| 10 | 161,242 | 214,946 | 107,298 | 161,242 | 214,946 |
| 11 | 248,036 | 330,648 | 165,056 | 248,036 | 330,648 |
| 12 | 378,158 | 504,110 | 251,646 | 378,158 | 504,110 |
| 13 | 571,422 | 761,744 | 380,254 | 571,422 | 761,744 |
| 14 | 855,784 | 1,140,818 | 569,482 | 855,784 | 1,140,818 |
| 15 | 1,270,266 | 1,693,352 | 845,300 | 1,270,266 | 1,693,352 |

{{< alert context="info" >}}
**Correction to the CAM 2.1 manual.** The manual's CO$$ column gives 7,274 for stage 6 and then shifts the values by one stage up to stage 13 (stage 7 = 10,088, stage 8 = 20,788 ... stage 13 = 378,158). The controller uses the values above, the same as CS$$.
{{< /alert >}}

### Industrial

| Stage | I-R (farms) | I-D | I-M | I-HT |
| --- | --- | --- | --- | --- |
| 1 | - | - | - | - |
| 2 | 400 | 400 | 600 | 800 |
| 3 | 1,148 | 1,148 | 1,726 | 2,304 |
| 4 | 3,194 | 3,194 | 4,798 | 6,398 |
| 5 | 8,562 | 8,562 | 12,866 | 17,154 |
| 6 | 22,154 | 22,154 | 33,290 | 44,380 |
| 7 | 55,306 | 55,306 | 83,110 | 110,792 |
| 8 | 133,228 | 133,228 | 200,208 | 266,890 |
| 9 | 309,682 | 309,682 | 465,372 | 620,372 |
| 10 | 694,592 | 694,592 | 1,043,792 | 1,391,446 |

## Farming in CAM

Many believe CAM exists to grow unlimited skyscraper cities. CAM can make immensely large regions possible, but it makes them harder to reach: a region must first develop smaller, supporting cities. That is where farming matters.

Maxis provided three farm stages and few farm lots: Pedriana's Plants was the only stage 3 farm, which is why it appeared everywhere. CAM does not stop any lot from growing, only changes when it grows. Farms use the same stage table as dirty industry, with tighter stage caps, for a better spread of the available lots. Changes that date from CAM 1.0 and 2.1:

- education no longer destroys farm demand;
- farms are much more tolerant of pollution and traffic;
- farms count in the industry totals, and industrial connections give them cap relief;
- farm fields pollute and give jobs according to their type, and can be queried.

| Farm stage | Regional industrial capacity | What they are |
| --- | --- | --- |
| 4 | 3,194 | Larger farms. Water and fire capped, so you have some control over where they grow. |
| 5 | 8,562 | Really large farming industries. Water and fire capped. |
| 6 | 22,154 | Woodland preserves: fewer jobs, but recreation for your citizens. They need a park within 20 tiles. |
| 7 | 55,306 | Historical landmarks, acting like ploppable landmarks with desirability effects and cap relief. Capped by every stage cap. |
| 8 | 133,228 | The modern era of mega farms: high production, multi-tiered processing buildings, few fields. Capped by every stage cap. |
| 9, 10 | 309,682 and 694,592 | Futuristic farms: huge greenhouses, high-rise grain silos, no fields. Capped by every stage cap. |

Stages 8 to 10 were a concept in CAM 2.1. The farm lots for the high stages, and how to make them, are described in [Growth stages and CAM stages](/docs/tech-specs/sc4sim/building-content-with-pim-x/#32-growth-stages-and-cam-stages).

{{< alert context="info" >}}
**Correction to the CAM 2.1 manual.** The manual gives 133,328 for stage 8 farms in the text; its own table and the controller use 133,228.
{{< /alert >}}

---
title : "Data Check"
description: "The CAM Controller checked against the CAM 2.1 manual, and the anomalies found in the controller data."
lead: "Every table of the CAM 2.1 manual (Extended play style) was compared with the CAM Controller 3.1.1. The tables match, except for three errors of the manual. The check also found four anomalies in the controller data."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 3
draft: false
images: []
url: "docs/tech-specs/rci-controllers/data-check"
toc: true
---

Checked on 4 December 2026, on the text sources of `CAM_Controller.dat` 3.1.1 (repository branch `staging`).

## What matches

| Manual table | Result |
| --- | --- |
| Growth stages (R, C 1 - 15; I 1 - 10) | matches |
| Residential stage thresholds (R$, R$$, R$$$) | matches |
| Commercial stage thresholds (CS$, CS$$, CS$$$, CO$$$) | matches |
| Industrial stage thresholds (I-R, I-D, I-M, I-HT) | matches |
| Demand ranges (-10,000 to +54,000) | matches |
| Census drives (CAM 2.1) | matches, all 27 values |
| Workforce drives (CAM 2.1) | matches, all 12 rows |
| Stage caps | matches, except the farm park cap |
| Desirability thresholds | matches, all 24 values |

## Errors of the manual

| Manual | Controller | Page updated |
| --- | --- | --- |
| CO$$ thresholds: stage 6 = 7,274, then values shifted one stage up to stage 13 (stage 7 = 10,088 ... stage 13 = 378,158) | 10,088, 20,788, 41,986, 83,110, 161,242, 248,036, 378,158, 571,422 for stages 6 to 13 (the CS$$ values) | [Growth stages](/docs/feature-guides/rci-controllers/cam-growth-stages/#commercial) |
| Farm (I-R) park cap 6 | 5 | [Stage caps](/docs/feature-guides/rci-controllers/cam-stage-caps-and-desirability/#stage-caps) |
| Stage 8 farms from 133,328 (text) | 133,228, as in the manual's own table | [Farming in CAM](/docs/feature-guides/rci-controllers/cam-growth-stages/#farming-in-cam) |

The manual writes "-" for caps that never apply; the controller stores 16 (above the highest stage). They mean the same.

## Anomalies in the controller data

These values look like typing errors. They are reported here so they can be checked in the review of the controllers.

| Exemplar | Property | Value | Probable intent |
| --- | --- | --- | --- |
| Regional Cs$ (`0xC7BB4816` / `0x00013110`) | Minimum / Maximum Value | −6,000 / **−10,000**: the maximum is below the minimum | −10,000 / 54,000, as every other regional type (CAM-Vanilla: ±6,000) |
| Regional Industrial (`0x00014000`) and Total Industrial (`0x00024000`) | Maximum Value | **2,160,000** | 216,000, as Industrial (`0x00004000`): four types × 54,000 |
| Residential $ developer (`0x67CD5FA1` / `0x00001010`) | Stage 2 vs. Size, last point | capacity **909,170** after 7,536,464: the curve goes backwards | 9,090,170, as the last point of the other R$ curves |
| Residential $$ developer (`0x67CD5FA1` / `0x00001020`) | Stage 1 vs. Size | capacity **101,478** between 806,564 and 1,240,724 | 1,014,780 |

Also to check:

- Demand Simulator, Commercial Cap Relief for Connections: the first value is 100,000 in CAM and 10,000 in CAM-Vanilla and CAM-SPAM.
- The LTEXT of the CAM and CAM-Vanilla controllers reads "v3.1.0", while the repository lists them as 3.1.1.

## How the check was made

Each developer's stage threshold is the second capacity of its `Stage N vs. Size` curve, the first where the share is above 0. Caps, desirability, demand ranges and drives were read directly from their properties and compared value by value with the manual's tables; the workforce education bands were matched EQ1 = 0 - 50 to EQ4 = 150 - 200, which is the only order that makes all 12 rows match. A curve whose capacities do not increase was reported as an anomaly.

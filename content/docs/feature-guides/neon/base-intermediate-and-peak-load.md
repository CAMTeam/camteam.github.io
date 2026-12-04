---
title : "Base, Intermediate and Peak Load"
description: "The three load classes of NEON, how the grid balances them, and the limits by difficulty."
lead: "Every NEON power plant belongs to one load class: base, intermediate or peak. Each month NEON decides how much of each class your city can use."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 2
draft: false
images: []
url: "docs/feature-guides/neon/base-intermediate-and-peak-load"
toc: true
amps: true
---

## The three load classes

| Class | Plants | Character |
| --- | --- | --- |
| **Base load** | Coal, biomass (wood), nuclear fission and fusion, geothermal, waste to energy, hydroelectric | Cheap because they run constantly and predictably, but they cannot cover more than part of the city's demand. |
| **Intermediate** | Solar, wind, tidal and wave | Clean and renewable but unpredictable: only part of the power can come from them. |
| **Peak** | Oil, natural gas, microwave | Can meet any need, but are expensive. A minimum share of your power must come from them. |

The class is set in each plant's exemplar. Unlike AMPS, which counted fusion and the newer fission plants as peak, NEON counts all nuclear plants as base load. Plants without NEON support are counted apart and do not change your load balance: their power is shared among the three classes in proportion (all peak, if every plant in the city is unsupported).

## How the grid balances them

Each month NEON fills your demand in this order:

1. **Peak minimum.** At least the peak share of demand, **plus all the power you export**, must come from peak plants. Imported power counts as peak.
2. **Intermediate**, up to its maximum share (and never so much that the peak minimum is left without room).
3. **Base**, up to its maximum share of what is left.
4. **Peak** covers the rest.

Power above a class's maximum is produced but not used: you pay for it and it does nothing. Batteries turn unused intermediate or base power into peak power (see [Power storage](/docs/feature-guides/neon/how-the-grid-works/#power-storage)).

## Limits by difficulty

The shares depend on the difficulty level and on the [power company buildings](/docs/feature-guides/neon/power-company-buildings/) in your city:

| Difficulty | Power company buildings | Intermediate (max) | Base (max) | Peak (min) |
| --- | --- | --- | --- | --- |
| Easy | any | 40% | 60% | 20% |
| Medium | no Maintenance Facility | 30% | 50% | 30% |
| Medium | Maintenance Facility | 40% | 60% | 20% |
| Hard | neither Maintenance Facility nor Research Facility | 20% | 40% | 40% |
| Hard | one of the two | 30% | 50% | 30% |
| Hard | both | 40% | 60% | 20% |

{{< alert context="success" >}}
**Tip.** On Medium and Hard, the Maintenance Facility (and on Hard the Research Facility) is the quickest way to run a cheaper grid: it lets more of your power come from base and intermediate plants.
{{< /alert >}}

{{< alert context="success" >}}
**Tip.** Watch the Power Grid graph of SC4SIM: it shows base, intermediate and peak load, the load balance and the free capacity of your grid. If the peak line is too thin, add a gas or oil plant, or batteries.
{{< /alert >}}

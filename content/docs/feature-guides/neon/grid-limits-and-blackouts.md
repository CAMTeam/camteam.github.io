---
title : "Grid Limits and Blackouts"
description: "How SC4NEON.dll cuts the power your grid cannot deliver, and how to set it in SC4NEON.ini."
lead: "With SC4NEON.dll the grid is not only a set of numbers: the power NEON says it cannot deliver really does not reach your buildings, and blocks of the city stay dark."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 5
draft: false
images: []
url: "docs/feature-guides/neon/grid-limits-and-blackouts"
toc: true
---

## What limits delivery

Two limits, each of which can be turned on or off:

| Limit | What it is |
| --- | --- |
| **Load balance** | The base, intermediate and peak power the grid can use this month (see [Base, intermediate and peak load](/docs/feature-guides/neon/base-intermediate-and-peak-load/)). Imports count as peak. |
| **Infrastructure** | What the chain can carry: large plants and imports → transmission stations → distribution substations → transformers. Small plants join at the distribution substations; generators deliver directly. Each step carries `kVA / 2.5` MWh a month. |

The power that cannot be delivered is the demand minus the smaller of the active limits. That shortfall becomes a blackout: the game powers fewer blocks, and the blocks left without power are the outages. The Utilities advisor warns you the first time it happens.

## New cities can still grow

The cut is phased in with the residential population: nothing below 3,000 residents, the full cut from 15,000. In between it grows step by step, so a young city has time to unlock transformers, substations and peak plants.

## SC4NEON.ini

`SC4NEON.ini` is created next to the DLL on the first start. Close the game before you edit it, and use a plain text editor (see [Editing SC4SIM.ini](/docs/reference/sc4sim-ini/) for the general rules).

```ini
[Enforcement]
; 1 = undeliverable power really causes outages
Enabled=1
; limit by the Base / Intermediate / Peak shares the grid can serve
LoadBalance=1
; limit by transmission -> distribution -> transformer capacity (MWh = kVA / 2.5)
Infrastructure=1
; enforcement ramps from 0 at StartPopulation to full at FullPopulation residents
StartPopulation=3000
FullPopulation=15000
```

| Setting | Default | What it does |
| --- | --- | --- |
| `Enabled` | `1` | `0` keeps NEON's grid as information only: no outages. |
| `LoadBalance` | `1` | `0` ignores the load balance when cutting power. |
| `Infrastructure` | `1` | `0` ignores the capacity of the chain when cutting power. |
| `StartPopulation` | `3000` | Residents at which the cut starts. |
| `FullPopulation` | `15000` | Residents at which the cut is complete. |

{{< alert context="info" >}}
**Safe by design.** The DLL changes no game instruction: it adjusts the one value the game uses to share out the power it produces. It does nothing on a version other than 1.1.641, and restores the original value when the city closes. `SC4NEON.log` writes a line every time the cut changes.
{{< /alert >}}

{{< alert context="success" >}}
**Tip.** If parts of your city go dark, check the Power Grid graph: a thin peak line means a load-balance cut (add peak plants or batteries); free capacity at zero means an infrastructure cut (add transformers, substations or stations).
{{< /alert >}}

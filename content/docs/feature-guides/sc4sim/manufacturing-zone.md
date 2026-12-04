---
title : "The Manufacturing Zone"
description: "A zone of its own for manufacturing industry (I-M)."
lead: "In the base game, factories (manufacturing, I-M), dirty industry (I-D) and high-tech industry (I-HT) all grow in the same industrial zones, and you cannot choose which one you get. SC4SIM gives manufacturing a zone of its own."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 1
draft: false
images: []
url: "docs/feature-guides/sc4sim/manufacturing-zone"
toc: true
---

## How it works

- Zone it from the industrial zone menu (**Manufacturing Industrial**, burnt-orange colour, with its own cursor). It has the lot sizes and costs of medium industry.
- Only manufacturing grows there. Dirty and high-tech industry never grow in the I-M zone, and manufacturing no longer grows in your other industrial zones.
- Manufacturing needs the same things as before: freight connections, workers and low enough taxes.

## Converting an existing city

| Cheat | What it does |
| --- | --- |
| `IMZoneConvert` | Turns every empty dense industrial cell into I-M zone. Buildings are not touched. |
| `IMZone` | Toggles a brush: while it is on, the Dense Industrial zone tool paints I-M zone. Type it again to stop. |
| `IMZoneRevert` | Turns every empty I-M cell back into dense industry. |

{{< alert context="success" >}}
**Tip.** Put manufacturing between your dirty industry and your residential areas: it pollutes less than dirty industry and gives medium-wealth jobs. Keep high-tech industry in medium-density zones with good education.
{{< /alert >}}

{{< alert context="warning" >}}
**Before removing SC4SIM.** The I-M zone borrows the slot of the Spaceport zone. A city saved with I-M zones and opened without SC4SIM shows those cells as Spaceport. Before you remove SC4SIM, run `IMZoneRevert` and rezone the developed I-M lots with the Dense Industrial tool.
{{< /alert >}}

Modders: see [Manufacturing (I-M) zone](/docs/tech-specs/sc4sim/manufacturing-zone/) in the Tech Specs.

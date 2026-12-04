---
title : "Industrial Revolution Mod"
description: "Re-lotted Maxis industry and a zone for each kind of industry: dirty industry in medium density, high tech in high density, manufacturing in a zone of its own."
lead: "In the base game, dirty industry, manufacturing and high tech all grow mixed together in the same industrial zones, on bare, repetitive lots. SC4SIM includes the Industrial Revolution Mod (IRM): every Maxis industrial building on a new lot, and a zone for each kind of industry, so you decide where smokestacks go and where clean facilities grow."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 1
draft: false
images: []
url: "docs/feature-guides/sc4sim/industrial-revolution-mod"
aliases: ["/docs/feature-guides/sc4sim/manufacturing-zone/"]
toc: true
---

## Why

The Maxis industrial lots have three problems:

- they look plain and repeat often, so industrial areas look cluttered and unrealistic;
- old and modern buildings, heavy and high-tech industry all mix at random;
- you have no real control: a dirty factory can grow in the middle of a high-tech park and its pollution makes the clean facilities around it decay.

The Industrial Revolution Mod, by T Wrecks, fixes both the look and the control. SC4SIM includes it, adapted to CAM, together with a zone for manufacturing that the original mod could not have.

## New lots

All the Maxis industrial buildings stand on new, larger lots, with custom textures, props and night lighting: old brick factories with chimneys, warehouses with loading yards, modern plants with landscaped car parks. The buildings are the same; what changes is everything around them.

{{< img-simple src="irm-dirty-industry.jpg" caption="Dirty industry: a Maxis brick factory before (top) and after (bottom)." >}}

{{< img-simple src="irm-manufacturing.jpg" caption="Manufacturing: a Maxis factory before and after." >}}

{{< img-simple src="irm-high-tech.jpg" caption="High tech: a Maxis high-tech plant before and after." >}}

Because the lots are larger, industry takes a little more land than in the base game.

## A zone for each industry

| Industry | Grows in | Why |
| --- | --- | --- |
| Dirty industry (I-D) | **medium-density** industrial zones | The cheaper zone: a young city with little education can grow large factories and employ many Sims without paying for dense zoning. |
| High tech (I-HT) | **high-density** industrial zones | The expensive zone for the demanding, clean industry that arrives later, when your Sims are educated and the city can afford it. |
| Manufacturing (I-M) | the **Manufacturing Industrial** zone | A zone of its own, added by SC4SIM. |

Dirty industry never grows in dense zones and high tech never grows in medium zones, so a dirty factory can no longer appear in the middle of a high-tech area and make it decay.

The base game has no free zone type, so the original mod had to spread manufacturing over both densities by its look: old brick factories in medium zones next to dirty industry, modern plants in dense zones next to high tech. SC4SIM adds the zone that was missing, so you also choose where manufacturing goes.

## The Manufacturing zone

- Zone it from the industrial zone menu (**Manufacturing Industrial**, burnt-orange colour, with its own cursor). It has the lot sizes and costs of medium industry.
- Only manufacturing grows there. Dirty and high-tech industry never grow in the Manufacturing zone, and manufacturing no longer grows in your other industrial zones.
- Manufacturing needs the same things as before: freight connections, workers and low enough taxes.

### Converting an existing city

| Cheat | What it does |
| --- | --- |
| `IMZoneConvert` | Turns every empty dense industrial cell into Manufacturing zone. Buildings are not touched. |
| `IMZone` | Toggles a brush: while it is on, the Dense Industrial zone tool paints Manufacturing zone. Type it again to stop. |
| `IMZoneRevert` | Turns every empty Manufacturing cell back into dense industry. |

{{< alert context="success" >}}
**Laying out industry.** Start with dirty industry in medium zones, away from homes. Put manufacturing between dirty industry and your residential areas: it pollutes less than dirty industry, tolerates it as a neighbour, and gives medium-wealth jobs. Keep high tech in dense zones near good schools and away from dirty industry; it grows well next to offices.
{{< /alert >}}

## Existing cities

The new lots are larger than the Maxis ones. In a city that already has industrial areas, the old buildings keep their lots until they are replaced, and new growth may spill over adjacent tiles; the cleanest way is to bulldoze an industrial area and let it grow again. If a few tiles refuse to disappear after bulldozing, zone over them and de-zone them. Back up your region before you try.

{{< alert context="warning" >}}
**Before removing SC4SIM.** The Manufacturing zone borrows the slot of the Spaceport zone. A city saved with Manufacturing zones and opened without SC4SIM shows those cells as Spaceport. Before you remove SC4SIM, run `IMZoneRevert` and rezone the developed Manufacturing lots with the Dense Industrial tool.
{{< /alert >}}

## Credits

Industrial Revolution Mod: T Wrecks, with Shadowstrike and memo. Manufacturing zone: SC4SIM.

Modders: see [Manufacturing (I-M) zone](/docs/tech-specs/sc4sim/manufacturing-zone/) in the Tech Specs.

---
title : "CAM-SPAM Controller"
description: "The SimPeg Agricultural Mod (SPAM) farming with the classic RCI simulation and the CAM fixes."
lead: "The CAM-SPAM Controller is an updated version of SPAM, the SimPeg Agricultural Mod: it fixes agricultural demand without changing the rest of the RCI simulation, and keeps the CAM enhancements."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 5
draft: false
images: []
url: "docs/feature-guides/rci-controllers/cam-spam-controller"
toc: true
---

## What SPAM is

The **SimPeg Agricultural Mod (SPAM)** by PEG Productions is a complete replacement of the game's farming system. In the base game farming was never really finished: it was meant for starter cities, and as a city develops the game kills all demand for farms. SPAM changes that, both in how farms look (an MTP-style replacement of the default farm lots) and in how they play: you can keep farming in a city that also grows towers.

The CAM-SPAM Controller carries the **simulation** part of SPAM. The farm lots, crops and textures come from the SPAM packages, which need the PEG MTP Super Pack.

## What changes for farms

| | CAM-SPAM | CAM-Vanilla (Maxis) |
| --- | --- | --- |
| Farm stages | 5: the SPAM parcel classes AG-1 to AG-5 (private, family or partnership, co-op, corporate, processing) | 3 |
| Regional industrial capacity for each stage | AG-2 300, AG-3 1,114, AG-4 3,181, AG-5 5,376 | stage 2 300, stage 3 2,447 |
| Desirability (decline / growth) | 18 / 18 | 50 / 50 |
| Highest stage without power / water | 2 / 3 | 0 / 3 |
| Census drives of farm jobs | R$ 50%, R$$ 45%, R$$$ 5% | R$ 20% |
| Pollution, traffic and land value effects on farms | softened | Maxis |

- **Demand that does not die.** Food demand never sleeps: the low desirability thresholds and the new census drives keep a respectable desire for farms in cities of every wealth and education level, wherever you zone them.
- **Jobs.** Farms give jobs to all three wealth levels, about as many per tile as other light industry.
- **Pollution.** Farms tolerate every pollution type except radiation.
- **No power, no water.** The smaller parcel classes develop without external services, for start-up cities and remote farming areas. In the controller, farms up to stage 2 grow without power and up to stage 3 without water. The SPAM readme says AG-1 to AG-3 need neither.
- **Industry.** The farm demand source of the controller has no range of its own: regional farm capacity counts with all four industrial types, and farm jobs also relieve the dirty, manufacturing and high-tech industry caps.

Everything else (residential, commercial and the other industries) is the same as in the [CAM-Vanilla Controller](/docs/feature-guides/rci-controllers/cam-vanilla-controller/): classic stages, Rush Hour demand ranges and census drives, and the CAM simulator fixes.

## Lots and zoning (SPAM lots)

These features belong to the SPAM lots, not to the controller:

- **Variable Shaped Lots (VSL).** Farm zones can be as small as a single tile and of any shape: diagonal, L-shaped, with a hole for a pond. Farm lots develop on zones of 17 tiles or more; once they have grown, you can bulldoze crop tiles and reshape the zone. A zone of exactly 16 tiles develops as a crop-only lot, with no buildings.
- **Crops.** A wider choice of default crops, most of them seasonal.
- **Lot orientation.** Most large lots have road access on all four sides.
- **Employment.** Each crop tile has workers; a crop query shows them.

## Playing a SPAM city

SPAM changes a large part of the game's mechanics, and most players are not used to cities that stay agricultural. Expect to relearn:

- Do not install SPAM on a developed city and expect a transformation: develop an agricultural area slowly.
- To experiment on a developed city, keep a copy and do not save until you are satisfied that nothing undesired happens.
- To learn the mod, start a fresh city, or a fresh region: development depends a lot on the neighbours, their size and their connections.
- Zone agriculture as you please and go easy on residential and commercial; watch demand and capacity, which behave differently from what you are used to.
- Think of farm zoning as low-density dirty and manufacturing industry that wants to be looked after, not replaced by parking lots and towers.

## Compatibility

- Remove other farm mods: job doublers, Pedriana's Plants blockers and I-R job multipliers are no longer needed and can interfere with the SPAM lots.
- Custom farm lots with modified stages (CAM farm lots above stage 5, for example) do not grow with this controller.
- Game-default farms already in your cities keep working; bulldoze them when you want SPAM farms in their place.

The SPAM add-ons (SPAM Irrigation Canals, SPAM Access Roads and the SPAM Traffic Mod) integrate with it visually.

Based on the SPAM documentation by PEG Productions (SimPeg). The controller values on this page are those of `CAM_SPAM Controller.dat` 3.1.0.

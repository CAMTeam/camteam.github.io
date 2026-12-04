---
title : "How the Grid Works"
description: "Power plants, transmission, distribution, transformers, power storage and kVA ratings."
lead: "A NEON grid has four parts: power plants, transmission stations, distribution substations and transformers. Power storage is the newest addition."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 1
draft: false
images: []
url: "docs/feature-guides/neon/how-the-grid-works"
toc: true
amps: true
---

## The parts of the grid

| Part | What it does |
| --- | --- |
| **Power plants** | Produce the power. NEON sorts them by size (see below). |
| **Transmission stations** | Take the power of large plants and raise the voltage for the transmission lines. |
| **Transmission lines** | The power lines you draw in SimCity 4: very high voltage over long distances. |
| **Distribution substations** | Lower the voltage of the transmission lines for distribution around the city. |
| **Distribution lines** | The neighbourhood poles of real cities; in SimCity 4 they are buried cables you do not see. |
| **Transformers** | Lower the voltage to household level, for homes and businesses. |
| **Power storage** | Batteries that store power when there is too much and give it back when it is needed. |

### Plant sizes

| Size | Rating | What it needs |
| --- | --- | --- |
| Generators | below 1 MW | Nothing: they feed their power directly. They are your power while you build the grid. |
| Small power plants | 1 to 8 MW | Transformers and distribution substations. |
| Large power plants | 8 MW and more | Transformers, distribution substations and transmission stations. |

The power of each part flows down the chain: large plants and imported power go through the **transmission stations**, then the **distribution substations** (where small plants also join), then the **transformers**. Each step can carry only as much as its rating allows.

## kVA ratings

NEON measures what grid equipment can carry in **kVA** (kilovolt-amperes), the unit the power industry uses. 1 MVA is 1,000 kVA. Transformers, substations, transmission stations and power plants all have a kVA rating, written in their description.

- **Ratings add up.** Ten 25 kVA transformers carry 250 kVA together; two substations add their ratings in the same way.
- **In the real world** kVA is about 125% of the rating in kW, with the usual power factor of 0.8.
- **In the game** a lot carries `kVA / 2.5` MWh a month: a plant that produces 10,000 MWh needs 25,000 kVA of equipment downstream.

To build anything larger than a generator you first need enough unused transformer capacity, and so on up the chain: each reward of a substation, station or plant checks that the part below it still has room (see [Power plants and unlocks](/docs/feature-guides/neon/power-plants-and-unlocks/)).

## Grid equipment and your neighbours

People do not like living next to large electrical equipment (the hum is irritating) and strong fields disturb sensitive machines. As in AMPS:

- transformers above 50 kVA, every substation and every transmission station lower residential and high-tech industrial desirability around them, the opposite of a park;
- industrial transformers, substations above 2 MVA and transmission stations also lower commercial desirability, the opposite of a plaza.

Parks or plazas around the electrical lot cancel these effects.

## Power storage

Intermediate plants (solar, wind) are clean but unpredictable. Batteries take intermediate power first, then base power, and give it back as **peak** power: a way to cover the peak share without more gas or oil plants. Storage lots unlock with high-tech industry and enough intermediate plus base generation (see [Power plants and unlocks](/docs/feature-guides/neon/power-plants-and-unlocks/#storage-and-solar-equipment)).

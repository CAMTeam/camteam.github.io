---
title : "Power"
description: "Fifteen power plant types, the optional NEON grid, and the new power poles."
lead: "SC4SIM recognises fifteen types of power plant, from coal and nuclear to geothermal, tidal and biomass. Each type has its own line in the Power graph, so you always know where your electricity comes from."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 3
draft: false
images: []
url: "docs/feature-guides/sc4sim/power"
toc: true
---

## Power plants

- Plants differ in cost: coal and nuclear are expensive to build and cheaper to run; gas and oil are cheaper to build and cost more in fuel. Choose by what your budget can carry.
- The **Power Grid** graph (Graphs window, page 2) splits your production into base, intermediate and peak load, so you can see how balanced your mix is.

## NEON (optional download)

NEON is an optional component, downloaded separately. SC4SIM works without it: power then behaves as in the base game. With NEON installed, power works as a real grid: instead of building one big plant and forgetting about it, you build a mix of plants, as a real power company does. Every plant belongs to a load class:

| Load class | Plants | Role in your grid |
| --- | --- | --- |
| Base load | Coal, biomass, nuclear fission and fusion, geothermal, waste to energy, hydroelectric | Runs all the time. Cover at most about 60% of your demand with it. |
| Intermediate | Solar, wind, tidal and wave | Follows the daily demand: up to about 40%. |
| Peak | Oil, natural gas, microwave | Covers the peaks: at least about 20% of demand, plus everything you sell to your neighbours. |

- Larger plants (8 MW and more) need transmission substations to feed the grid; small plants do not.
- SC4SIM detects NEON by itself, with nothing to configure, and adds NEON's load balance and free grid capacity to the Power Grid graph.
- The [NEON guides](/docs/feature-guides/neon/) explain the grid in full: substations, power companies, load balancing and grid rewards.

{{< alert context="success" >}}
**Tip.** With NEON, watch the Power Grid graph: if the peak line is missing or too thin, add a gas or oil plant.
{{< /alert >}}

## Power poles and power lines

- **Pole styles.** With the power line tool active, press **Tab** to switch to the next style and **Shift+Tab** to go back. SC4SIM ships two: **P3Wood** (wooden H-frame poles) and **P3Steel** (steel towers for long transmission lines), with models by Metarvo. The style applies to the poles you place from then on; existing lines keep their poles. The active style is written in `SC4SIM.log`.
- **Lines at any angle.** Drag a power line along a gentle slope (like fractional-angle roads) and the poles follow it, with matching angled models in the P3Wood style. Hold **Shift** while dragging to force a normal straight or diagonal line.
- **Across zones and farms.** Power lines can cross empty zoned land and farm fields. The cell under each pole is dezoned when you finish the drag; a farm loses that field and grows new ones around the pole. Lots with a building still block the line.
- **`keepwires` cheat** (type it again to turn it off): existing power lines are no longer cut or rerouted when you zone over them or a building grows under them. A building may then overlap a pole or a cable.

Modders: see [NEON power plants](/docs/tech-specs/sc4sim/building-content-with-pim-x/#38-neon-power-plants) and [Power poles](/docs/tech-specs/sc4sim/power-poles/) in the Tech Specs.

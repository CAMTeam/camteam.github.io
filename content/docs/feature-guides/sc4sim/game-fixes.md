---
title : "Game Fixes"
description: "Bugs that Maxis shipped with the game, fixed by SC4SIM inside the game engine."
lead: "SC4SIM fixes several bugs that Maxis shipped with the game. The fixes work inside the game engine: no building has to be replaced and no data mod is needed."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 12
draft: false
images: []
url: "docs/feature-guides/sc4sim/game-fixes"
toc: true
---

The fixes are applied only to SimCity 4 1.1.641, after the DLL has checked the game code, and they are removed when you close the game. Your save files do not change format: a city still opens without SC4SIM. Each fix can be switched off in `[GameFixes]` of `SC4SIM.ini`, and `SC4SIM.log` says which ones are active.

## Phantom funding sliders

### The symptom

You install or update a mod that changes the monthly cost of schools, hospitals, police or fire stations or power plants. From then on, every month, the funding slider of a whole department moves by itself in the same direction, until it reaches 0% or 120%. You put it back, and next month it moves again. Schools close, hospitals strike, or you pay 20% more than you need. This is the "phantom slider" bug.

### Why it happens

For every type of building the game remembers a total cost, built up from the cost each building had on the day it was plopped. Every month it compares that total with what the buildings cost now. When a mod changes the cost, the two figures no longer agree, and the game "corrects" the gap by moving the slider of the whole department, again and again. Until now the only remedies were to bulldoze every building of that type, or to remove the mod.

### What SC4SIM does

- When a city opens, and before every monthly budget calculation, SC4SIM recomputes each department's total from the buildings' current costs. The two figures agree again, and the slider stays where you put it.
- A mod's new cost applies at once to the buildings already in your city. Installing or removing a cost mod no longer needs any bulldozing.
- Budget lines whose buildings are all gone go back to 0.

### Restoring a city affected by the bug

The fix stops the sliders from moving, but it does not move back the sliders the bug has already pushed. Repair an affected city once:

1. Install SC4SIM and open the city. `SC4SIM.log` reports how many budget lines were corrected: `FundingSliderFix: city opened, N line item(s) corrected in M department(s)`.
2. Open the cheat box (**Ctrl+X**) and type `FundingReset`. Every department and every building goes back to 100%. To choose another level, type the percentage: `FundingReset 90`.
3. If you prefer, set the sliders again by hand in the budget window: from now on they stay where you leave them.
4. If the city still lists buildings whose plugin you removed, clean them up with `RemovePhantomBudgetItems` (see [Phantom budget items](#phantom-budget-items)).
5. Let the city run for two or three months and check the budget window: the sliders no longer move.
6. Save the city.

{{< alert context="success" >}}
**Tip.** To repair every affected city automatically, set `FundingSliderResetStuck=true` in `[GameFixes]`: when a city opens, departments stuck at 0% or 120% go back to 100%. It is off by default because it would also undo a 0% or 120% you set on purpose.
{{< /alert >}}

{{< alert context="warning" >}}
**Old remedies.** You no longer need to bulldoze the buildings plopped after the mod, or every building of a type, to fix the sliders. Do not do it: you would only lose the buildings.
{{< /alert >}}

## High-tech industry with no $$$ jobs

In the base game, high-tech industry, the Medical Clinic, the solar power plant and the nuclear power plant never fill some of their jobs: high-tech industry, the clinic and the solar plant get no $$$ workers, the nuclear plant no $$ workers. The game only writes the $$ and $$$ jobs when they differ by more than 10% from the $ jobs, so the missing jobs stay at zero. Data mods that change the job mix only hid the problem on large lots.

SC4SIM makes the game check each wealth level on its own, so every building offers all its jobs. Existing buildings catch up by themselves when the game refreshes them; you do not need to do anything.

## Phantom budget items

When you remove a plugin, its buildings can stay in the budget window as entries that cost money and cannot be clicked away. Type `RemovePhantomBudgetItems` followed by the category to clean them up:

| Command | Effect |
| --- | --- |
| `RemovePhantomBudgetItems Education` | removes the entries of uninstalled buildings |
| `RemovePhantomBudgetItems Health all` | empties the whole category |

The categories are Fire, Police, Jail, Power, Education and Health. Use `all` only when every building of that category has already been demolished. The cheat changes only the budget list: it does not touch lots or buildings. SC4SIM also corrects the funding of the remaining buildings at once.

## Upgradeable seaports losing industrial demand

Staged seaports, such as the BSC Functional Seaports, raise the industrial demand cap more at every stage. Because of a bug, at every upgrade the game removed the old stage's relief using the new stage's values: after a few upgrades a port added nothing, or even reduced your industrial demand, and demolishing it took away more than it ever gave.

With SC4SIM each stage takes away exactly what it gave, so a port's relief grows with its stages. The new stage gives its relief at once, without waiting for the next monthly update. Relief already lost in a saved city does not come back: the fix stops further losses. Maxis seaports have no stages and are not affected.

## Seaport demand cap

The game swapped two numbers: each seaport freight trip gave 2 points of industrial relief and 20 of commercial relief, instead of the other way round. SC4SIM puts them back in the right place, so a busy seaport really helps your industry grow. The effect builds up over a few months.

Some plugins correct the same bug with data, such as `Demand Simulator Update for Seaports.dat` of the Functional Seaports. The two corrections together would cancel out, so SC4SIM checks for this when the first city opens: if a plugin already swaps the two numbers, it leaves the game code as it is. You can keep or remove the plugin.

This fix comes from Nicholas Hayes's Seaport Demand Cap Fix, included in SC4SIM with his consent.

## Other improvements

| Problem | With SC4SIM |
| --- | --- |
| Nothing tells you that a fresh water pump built too far from the water produces nothing. | The query shows its real efficiency, you get a monthly warning and `ScanPumps` finds them (see [Water and garbage](/docs/feature-guides/sc4sim/water-and-garbage/)). |
| Underfunding and strike notices are easy to miss. | The Fixed Underfunded Notices pop up with the priority you choose (see [Underfunded and strike notices](/docs/feature-guides/sc4sim/underfunded-and-strike-notices/)). |
| Power lines cannot cross empty zones and farms; zoning under a line cuts it. | Lines cross empty zones and fields, and `keepwires` keeps them in place (see [Power poles and power lines](/docs/feature-guides/sc4sim/power/#power-poles-and-power-lines)). |

Modders: see [Engine fixes and configuration](/docs/tech-specs/sc4sim/engine-fixes-and-configuration/) in the Tech Specs.

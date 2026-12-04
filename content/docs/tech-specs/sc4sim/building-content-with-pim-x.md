---
title : "Building Content with PIM-X"
description: "The SC4SIM generators of PIM-X: growth and CAM stages, submenus, styles, casinos, incinerator, water and NEON power plants."
lead: "SC4SIM content is made with PIM-X (SC4PIM-X). This page is based on the guide \"CAM For Dummies (Quick guide for modders)\" and checked against the PIM-X source code and the generator definitions of New_Properties.xml (CAM Version)."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 2
draft: false
images: []
url: "docs/tech-specs/sc4sim/building-content-with-pim-x"
toc: true
---

The PIM-X source code is at [github.com/caspervg/SC4PIM-X](https://github.com/caspervg/SC4PIM-X), the Python 3 continuation of wouanagaine's tool.

{{< alert context="info" >}}
**Prerequisite.** This page assumes that the reader already knows how to use PIM-X: creating building and prop exemplars from models, making growable and ploppable lots, using the lot editor, editing properties and managing plugin folders. These operations are taken for granted and are not explained here. Only what is specific to SC4SIM is described.
{{< /alert >}}

{{< alert context="warning" >}}
**Partial compatibility.** Buildings that were not generated with the `new_properties.xml` of the CAM Version are considered partially compatible. SC4SIM does not guarantee that they work with the systems described in this specification. Fixing them (regenerating them, or adding the missing properties and occupant groups exactly as the generators do) is the responsibility of their author.
{{< /alert >}}

## 3.1 PIM-X and the SC4SIM generators

PIM-X has no SC4SIM logic of its own for most building types: every generator is a category of `new_properties.xml`. Dragging a model onto a category creates a building exemplar whose properties are filled from the category's formulas (model volume, lot size, wealth). The category also acts as a filter: a building is listed under a category when it has the occupant groups the category needs.

- **Must:** use the `new_properties.xml` of [New_Properties.xml (CAM Version)](/docs/tech-specs/new-properties/) ([installation](/docs/tech-specs/new-properties/installation-and-use/)). PIM-X reads a user copy from `%APPDATA%\sc4pimx\new_properties.xml` before the copy bundled in its assets folder. The bundled copy lacks the SC4SIM generators (Deathcare, Incinerator, Specialization: Gambling and others) and the SC4SIM properties.
- Restart PIM-X after replacing the file, and regenerate buildings made with an older file: a generator's formulas and properties are applied only when the exemplar is created.
- Edit generated values only where this specification says so. Every other value is part of the SC4SIM balance.

## 3.2 Growth stages and CAM stages

For growable buildings PIM-X computes the growth stage from the capacity per lot tile, with the `STAGEvsDENSITY` thresholds of `new_properties.xml` (`ComputeStagePurposeWealth`). For agriculture the threshold applies to the I-A capacity itself, not per tile. With the CAM file the farm thresholds are 16, 32, 60, 100, 135, 169, 214, 269 and 328 jobs, which give stages 1 to 10: a farm with at least 214, 269 or 328 I-A jobs is stage 8, 9 or 10.

CAM tags growable buildings with CAM stage occupant groups. In PIM-X, right-click a growable building and choose **CAM Stage**: PIM-X reads the growth stage of the lots that use the building and offers the matching groups, adding the CAMeLot group of the type.

| Type | CAMeLot group | Stage groups | Stages |
| --- | --- | --- | --- |
| R$, R$$, R$$$ | `0xB5C00BA8`, `0xB5C00BB0`, `0xB5C00BB8` | base + 1 ... base + 7 | 9 - 15 |
| CS$, CS$$, CS$$$ | `0xB5C00AA8`, `0xB5C00AB0`, `0xB5C00AB8` | base + 1 ... base + 7 | 9 - 15 |
| CO$$, CO$$$ | `0xB5C00AC0`, `0xB5C00AC8` | base + 1 ... base + 7 | 9 - 15 |
| I-D, I-M, I-HT | `0xB5C00EA8`, `0xB5C00EB0`, `0xB5C00EB8` | base + 1 ... base + 7 | 4 - 10 |
| I-A (farms) | none | `0xB5C00C21` (Farm Stage 1) ... `0xB5C00C2A` (Farm Stage 10) | 1 - 10 |

### Farm stages 8, 9 and 10

- **Stage 8 - the great plains.** Few large grain farms and grain elevators with many grain fields; also vegetable oil production and large tomato plants. No special highlight: farming at this level is a dry business.
- **Stages 9 and 10 - science fiction and dystopian.** Only a few farm lots, which may also act as I-HT. Farming matters when a region starts and less as it develops. These lots are meant for the few remaining farm zones: they should not be large (about 12x12 tiles), and the building that hosts most of the workers should rise above the fields.

Make sure the I-A capacity reaches the threshold of the stage, run CAM Stage, and, for stages 9 and 10, add the I-HT jobs by hand. I-A and I-HT are both industrial types: in one building they share one capacity, as in the base game. They are not independent classes in the sense of [mixed occupancy](/docs/tech-specs/sc4sim/mixed-occupancy/). Study the Colossus Farming files before making such lots.

## 3.3 Submenus

Buildings appear in submenus of the Submenus DLL through **Building Submenus** (`0xAA1DD399`, a list of submenu button IDs). Many SC4SIM generators set it already: for example every power plant generator puts the plant in its NEON submenu. PIM-X edits it with these tools:

- **Building Submenus picker:** the curated submenus of `new_properties.xml` (grouped by root toolbar) plus the submenu buttons found in the loaded plugins;
- **New Submenu:** creates a new submenu button exemplar (name, description, parent menu, icon, button ID, order);
- **Submenu Tree:** the whole submenu hierarchy, with the actions of each node;
- **Submenu patch:** assigns submenus through a patch cohort instead of editing the exemplar.

Deathcare buildings use `0x5C4DD200` (Cemeteries) and `0x5C4DD201` (Crematoria), see [Deathcare](/docs/tech-specs/sc4sim/deathcare/).

## 3.4 Building styles and wall-to-wall

| Property | ID | Use |
| --- | --- | --- |
| Building Styles | `0xAA1DD400` | Style IDs of the More Building Styles DLL. Set by hand: add the property and enter the IID of the style. |
| Building Is Wall-to-Wall | `0xAA1DD401` | True for W2W buildings. The W2W generators (for example "(R $) Low Wealth W2W") set it, with the W2W occupant groups `0xB5C00DDE` (W2W General) and `0xB5C00B05` (residential), `0xB5C00A05` (commercial) or `0xD02C802E` (industrial). |
| Building Styles PIMX Template Marker | `0xAA1DD402` | Written by current generators. Its absence tells the DLL that the building comes from an older PIM-X template, which used style `0x2004` as a placeholder. Do not remove it. |

{{< alert context="warning" >}}
**Caution.** Only buildings made with PIM-X should be edited to add these properties. Report buildings that were not made with PIM-X, so they can be rebuilt. Adding the properties carelessly to other buildings can cause the Immortal Lot Syndrome (ILS).
{{< /alert >}}

## 3.5 Casino specialization

The casino specialization lets the city earn income from casinos, through the Legalize Gambling Ordinance Upgrade DLL. Use the generator **Specialization: Gambling > Casino**. The older **Business Deals > Casino** generator makes a vanilla business deal and is not part of the specialization.

| Item | Value set by the generator |
| --- | --- |
| Occupant groups | `0x150B`, `0x1900`, `0x1903`, `0x1906`, `0x1940` (Building: Casino) |
| Budget Item: Department / Line | `0x9CF71EA3` / `0x37D17BC0`, twice (a custom budget department, Custom Budget Departments DLL) |
| Budget Item: Purpose | `0x4A5A495E` (income), `0x87BD3990` (expense) |
| Budget Item: Cost | Two values: revenue 3800 + 1000 x (lot tiles + volume / 1,000,000) and operating cost 2800 + 1000 x (...). The difference is 1000 simoleons a month. |
| Tourism factor | Budget Custom Line Item Variable Expense/Income: Tourism (`0x9EE12412`). |
| Submenu | `0x7C5D244F` |

To change the income, edit the two values of Budget Item: Cost (`0xEA54D286`) after generating the lot configuration: the first is the revenue, the second the operating cost. Keep the revenue above the cost.

## 3.6 Incinerator

SC4SIM adds the incinerator, a waste plant that burns garbage. It pollutes, but it is a cheap alternative to Waste to Energy plants and recycling centres. Use the **Incinerator** generator (in the lot editor, replace the building of a Waste to Energy lot).

- Occupant groups `0x1402` and `0x56B2F397` (AGM: Incinerator), and never `0x1401`.
- Incinerator monthly capacity (`0xA8EBCF0C`) and Catalog Capacity are the population served, computed from the model volume: `500 x (4 + int(2 x volume / 500))`.
- Pollution, power, jobs, plop and monthly cost follow from the same value.

## 3.7 Advanced Water Management (AWM)

SC4SIM adds fresh water and salt water production. It also adds the Sewage Sanitizer, which reduces water pollution and turns polluted water into drinking water. Each water building has its generator under **Water**:

| Generator | Water Source (`0x48F23A7E`) | Remarks |
| --- | --- | --- |
| Fresh Water Pump | 0 (fresh water) | Within 8 tiles of a sea, river or lake. |
| Desalination Plant | 1 (salt water) | Within 10 tiles of a sea, river or lake. |
| Aquifer Water Tower, Aquifer Water Pump, Large Aquifer Pump | 2 (aquifer) | No distance rule. |
| Sewage Sanitizer | - | Occupant group `0x280C60E3` (AWM: Sewage Sanitizer); plotted as "Recycled to Fresh Water". |
| Treatment Plant | - | Groups `0x1401` + `0x1402`; Water Treatment monthly capacity (`0xC8EBD131`). |

A fresh or salt water pump placed too far from its water produces nothing: SC4SIM shows 0% efficiency in the query and warns once a month; the `ScanPumps` cheat runs the same check. A producer without Water Source is treated as a vanilla aquifer pump.

## 3.8 NEON power plants

Power in SC4SIM is managed by NEON, the power engine of the pack (Lua controller with load balancing, grid capacity and power company buildings). SC4SIM defines fifteen power plant types, all available as PIM-X generators. NEON uses the type to place each plant in its load class, and SC4SIM uses it to plot each energy class in the Power graph ([History types recorded by SC4SIM](/docs/tech-specs/sc4sim/graphs-window/#106-history-types-recorded-by-sc4sim)), so it must be correct.

{{< alert context="info" >}}
**NEON documentation.** The [NEON Tech Specs](/docs/tech-specs/neon/) and [feature guides](/docs/feature-guides/neon/) are the authoritative reference for power content: plant classes, kVA and MWh ratings, transmission and distribution substations, power company buildings, load balancing and the grid rewards. This section only lists what SC4SIM reads. Read them before making power plants, substations or electrical features.
{{< /alert >}}

| Type | ExtendedPowerType value | Type | ExtendedPowerType value |
| --- | --- | --- | --- |
| Coal | `0xB0C1D6F9` | Microwave | `0x03D5C8FD` |
| Oil | `0x45DEA4F8` | Wind | `0x9E43F5C9` |
| Natural Gas | `0x5D4CE371` | Tidal and Wave | `0x951653B7` |
| Waste to Energy | `0xC291E217` | Geothermal | `0xA4FFC9DA` |
| Solar | `0xA934E93E` | Hydroelectric | `0x0A8B2E1C` |
| Nuclear Fission | `0xD8B65889` | Biomass | `0x9BE9788B` |
| Nuclear Fusion | `0xF5DAF839` | Electric Generator | `0xEA9F7384` |

- **ExtendedPowerType** (`0x713C8912`, Uint32) carries the value above. Power Storage and the transformers have their own values and are not plotted as production.
- Every power plant has **MWh Rating** (`0x09A44AC9`): the energy the lot can generate or store. Every plant except power storage and electric generators also has **KVA Rating** (`0xE652E51F`). The generators of the Power category compute the power output from the model volume and set Power Generated, MWh Rating (equal to the output), KVA Rating, ExtendedPowerType, Power Plant Type and the submenu. If you change Power Generated, recompute MWh Rating and KVA Rating with the same formulas.
- Without ExtendedPowerType SC4SIM falls back to the vanilla **Power Plant Type** (`0x27812853`): 1 coal, 2 hydrogen (counted as fusion), 3 natural gas, 4 microwave, 5 nuclear, 6 oil, 7 solar, 8 waste to energy, 9 wind. Geothermal, hydroelectric, tidal and biomass plants cannot be told apart this way, so they must carry ExtendedPowerType.

### NEON load classes

NEON balances the grid by load class every month. A plant in the wrong class unbalances the grid. The rules below are a summary; [Base, intermediate and peak load](/docs/feature-guides/neon/base-intermediate-and-peak-load/) gives the complete model.

| Load class | Plant types | NEON rule (default tuning) |
| --- | --- | --- |
| Base | Coal, Biomass, Nuclear Fission, Nuclear Fusion, Geothermal, Waste to Energy, Hydroelectric | At most 60% of demand. |
| Intermediate | Solar, Wind, Tidal and Wave | At most 40% of demand. |
| Peak | Oil, Natural Gas, Microwave | At least 20% of demand plus all exported power. |

- kVA = 1.25 x kW (power factor 0.8): a 10 MW plant has a potential load of 12,500 kVA.
- In game, SC4NEON.dll checks every plant against **KVA Rating = 2.5 × MWh Rating** and fills in a missing value with that rule (see [Exemplar rules](/docs/tech-specs/neon/power-content/#exemplar-rules)).
- Plants rated below 8 MW are small plants and do not require transmission substations.
- Electric generators output household voltage and have no kVA rating.
- SC4SIM reads NEON's Lua (load balance, peak shortage, free grid capacities) for the Power Grid graph, with nothing to configure. A plugin must not rename or remove NEON's Lua tables.

The algorithms the generators use for civic and utility buildings are described in [Generation algorithms](/docs/tech-specs/sc4sim/generation-models/).

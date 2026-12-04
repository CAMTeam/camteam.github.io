---
title : "Graphs Window"
description: "Graph Button Cell, adding a graph, the SC4SIM layout and the history types recorded by SC4SIM."
lead: "The Graphs window is driven by the graph exemplars (type 0x6534284A, group 0xCA4AD545, instances 0x01 - 0xFF). A new graph is a new exemplar: no code and no SC4SIM.ini key are needed."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 10
draft: false
images: []
url: "docs/tech-specs/sc4sim/graphs-window"
toc: true
---

## 10.1 Graph Button Cell and Graph Button Hidden

| Property | ID | Type | Meaning |
| --- | --- | --- | --- |
| SC4SIM Graph Button Cell | `0x5C4DE350` | Uint32 x 2 | Column (0 - 2) and row (0 - 31) of the graph's button. Rows 0 - 5 are page 1, 6 - 11 page 2, and so on. |
| SC4SIM Graph Button Hidden | `0x5C4DE351` | Bool | The graph gets no button and its cell is free. Used for graphs merged into another one. |

- Only graphs with Graph Button Cell get a button. A graph exemplar without it is ignored and logged. Exception: when a plugin loaded after SC4SIM replaces one of the 18 Maxis graphs with an exemplar without the property, the Maxis button stays where the UI has it and a warning names the graph.
- A cell outside the grid or already taken sends the button to the next free cell, row by row.
- **Graphs of other plugins work without a UI file.** The buttons of the SC4SIM graphs are in `CAM_UI.dat`. For a graph that has no button there, the DLL creates one from the button template UI `0x00000000` / `0x96A006B0` / `0x5C4DE300` (a copy of the Maxis graph button), with ID `0x4000` + instance and the graph's title as caption. It then gives the new button the notification target of the buttons loaded with the UI, the window whose handler (`0x0076E500`) selects graph ID & `0xFF`. A click therefore switches the graph and the radio state follows, exactly as for a Maxis button. Before this, a button built from the template kept the template's own root as target, and its clicks reached nothing. Confirmed in game with two test graphs.
- When no graph exemplar has the property (SC4SIM data not installed), the window stays vanilla.
- The panel keeps the Maxis size. Graphs are split in pages of 6 rows. The last cell of the right column, (2, 5) of every page, is reserved for the page controls: never use it.

## 10.2 Adding a graph

1. Copy a graph exemplar of `CAM_Exemplar_Graphs.dat` to your own DAT, with a free instance (up to `0xFF`).
2. Set the plots: Graph Plot data source 1 (`0x6A4AEE40`, history types), Graph Plot label key (`0x6A4AEEDC`), Graph Plot color (`0x6A4AEEDF`); the title is User Visible Name Key (`0x8A416A99`).
3. Add Graph Button Cell (`0x5C4DE350`) with a free cell of the [layout below](#105-sc4sim-layout-cells-already-used).
4. Put the DAT in any plugin folder. The button appears the next time a city opens: the DLL creates it and routes its clicks to the game (no UI file, no `SC4SIM.ini` key).

Data sources are history types of the city's history warehouse: those the game records (the `game_trends` list of the advisor Lua) or new ones recorded by a DLL. A new history type needs no registration: the warehouse creates it the first time a value is recorded.

## 10.3 Example: a graph exemplar

The Police & Jails graph of SC4SIM (`CAM_Exemplar_Graphs.dat`, instance `0x1C`):

```text
Exemplar 0x6534284A / 0xCA4AD545 / 0x0000001C
0x00000010 Exemplar Type            = 0x0000002B
0x00000020 Exemplar Name            = Police & Jails
0x8A416A99 User Visible Name Key    = 0x2026960B, 0x6A231EAA, 0x5C4DE1A0      ; LTEXT title
0x6A4AEE40 Graph Plot data source 1 = 0x4A11D354, 0xAA662693, 0x5C4DE084, 0x5C4DE085
0x6A4AEEDC Graph Plot label key     = 0x5C4DE1A4, 0x5C4DE1A5, 0x5C4DE1A6, 0x5C4DE1A7
0x6A4AEEDF Graph Plot color         = 40,110,255, 220,11,11, 93,189,152, 128,128,128
0xAA4C0D1B Graph type               = 1
0x5C4DE350 SC4SIM Graph Button Cell = 2, 6                                    ; column 2, row 6 = page 2, first row
```

- **Four plots.** The three plot arrays are read in parallel: plot 1 is history type `0x4A11D354`, labelled by LTEXT `0x5C4DE1A4` and drawn in RGB 40, 110, 255 (blue); plot 2 is `0xAA662693` in red, and so on. The colour array therefore has 3 values per plot.
- **Mixed sources.** Plots 1 and 2 are history types recorded by the game; plots 3 and 4 (`0x5C4DE084`, `0x5C4DE085`) are recorded by SC4SIM. A graph may combine both.
- **Labels and title** are LTEXT resources of group `0x6A231EAA`. The first value of the name key is the LTEXT type `0x2026960B`.
- **Cell.** Rows 0 - 5 are page 1, so row 6 puts the button on the first row of page 2, right column. Never use (2, 5), (2, 11) and so on: the last cell of each page holds the page controls.

## 10.4 Worked example: creating a new graph

A plugin author wants a **Service Coverage** graph with the police, fire and health coverage of the city on one chart. The whole graph is one DAT file with one exemplar and four LTEXT resources.

### Step 1 - choose the identifiers

| Item | Value | Why |
| --- | --- | --- |
| Graph instance | `0x40` | Free: SC4SIM uses `0x01` - `0x24`; third-party graphs start at `0x40`. |
| Button cell | 1, 9 | Column 1 (government, economy, transport), row 9 = page 2, fourth row: free in the layout below. |
| Title and labels | `0xA1B20001` - `0xA1B20004` | LTEXT instances of group `0x6A231EAA` taken from the author's own block, never from the [reserved blocks](/docs/tech-specs/sc4sim/compatibility-rules/#23-reserved-identifier-blocks). |
| Plot 1 | `0x4A11D354` | Police coverage %, recorded by the game. |
| Plot 2 | `0x2A11D203` | Fire coverage %, recorded by the game. |
| Plot 3 | `0x5C4DE0C1` | Health coverage %, recorded by SC4SIM (`[HealthGraph]`); read it, never record it. |

### Step 2 - write the exemplar

Start from a copy of an existing graph exemplar (here Police & Jails, `0x1C`), so that the graph type and value-range properties are right, then change instance, name, title, plots and cell:

```text
Exemplar 0x6534284A / 0xCA4AD545 / 0x00000040
0x00000010 Exemplar Type            = 0x0000002B
0x00000020 Exemplar Name            = Service Coverage
0x8A416A99 User Visible Name Key    = 0x2026960B, 0x6A231EAA, 0xA1B20001      ; title
0x6A4AEE40 Graph Plot data source 1 = 0x4A11D354, 0x2A11D203, 0x5C4DE0C1
0x6A4AEEDC Graph Plot label key     = 0xA1B20002, 0xA1B20003, 0xA1B20004
0x6A4AEEDF Graph Plot color         = 40,110,255, 220,11,11, 93,189,152
0xAA4C0D1B Graph type               = 1
0x5C4DE350 SC4SIM Graph Button Cell = 1, 9                                    ; page 2, column 1, fourth row
```

### Step 3 - write the texts

```text
LTEXT 0x2026960B / 0x6A231EAA / 0xA1B20001 = "Service Coverage"    ; title and button caption
LTEXT 0x2026960B / 0x6A231EAA / 0xA1B20002 = "Police Coverage %"
LTEXT 0x2026960B / 0x6A231EAA / 0xA1B20003 = "Fire Coverage %"
LTEXT 0x2026960B / 0x6A231EAA / 0xA1B20004 = "Health Coverage %"
```

### Step 4 - install and check

- Put the DAT in any plugin folder (it does not have to load after `a_CAM`, because the instance is new).
- Open a city and the Graphs window: the button is on page 2. Click it: the graph appears and the button stays checked until another graph is chosen.
- `SC4SIM.log` counts it: `GraphWindow: N graphs, 1 buttons added (1 routed to the graph handler), ...`. With `DebugLog=true` a Debug line gives the button's click target next to the one the template gave.
- Lines of history types recorded by a DLL start at the first month after it is installed; game types show the whole history of the city.
- The SIM package ships no such graph. For a quick test, `zz_SC4SIM_TestGraph.dat` (graphs `0x30` and `0x31`) was used to confirm the feature; do not ship test instances below `0x40`.

## 10.5 SC4SIM layout (cells already used)

| Page | Row | Column 0: population, health, education | Column 1: government, economy, transport | Column 2: services, environment |
| --- | --- | --- | --- | --- |
| 1 | 0 | Jobs & Pop. | Mayor Rating | Crime |
| 1 | 1 | RCI Demand | Funds | Power |
| 1 | 2 | Population by Age | City Income/Expenses | Water |
| 1 | 3 | Life Expectancy | Res. Avg. Income | Garbage |
| 1 | 4 | Education | Commute Time | Pollution |
| 1 | 5 | Education by Age | Traffic Volume | *page controls* |
| 2 | 6 | Population R/C/I | Tax Rates | Police & Jails |
| 2 | 7 | Demand Forecast | Mass Transit | Fire Protection |
| 2 | 8 | Health | Traffic Congestion | Power Grid |
| 2 | 9 | Afterlife | *free (worked example)* | Water Grid |
| 2 | 10 | *free* | *free* | *free* |
| 2 | 11 | *free* | *free* | *page controls* |

Graph instances used by SC4SIM: the Maxis `0x01` - `0x18` and `0x1A` - `0x24`. Choose instances from `0x40` upward for third-party graphs and announce them to avoid collisions.

## 10.6 History types recorded by SC4SIM

| Range | Graph |
| --- | --- |
| `0x5C4DE001` - `0x5C4DE00E` | Power: production per energy class (coal ... waste to energy, ExtendedPowerType order of [NEON power plants](/docs/tech-specs/sc4sim/building-content-with-pim-x/#38-neon-power-plants)) |
| `0x5C4DE021` - `0x5C4DE026` | Water: aquifer, fresh water, salt water, wastewater produced, treated, recycled |
| `0x5C4DE027` - `0x5C4DE0FF` | Other SC4SIM graphs (crime, fire, health, population, economy, transport, Afterlife, grids). Read them, do not record them. |

## 10.7 Energy class of a power plant

The Power graph sums `GetOccupantPowerProduced` of the buildings of occupant group `0x1400` with Power Generated (`0x27812852`), by ExtendedPowerType ([NEON power plants](/docs/tech-specs/sc4sim/building-content-with-pim-x/#38-neon-power-plants)). A plant with the wrong or missing type is plotted in the wrong line.

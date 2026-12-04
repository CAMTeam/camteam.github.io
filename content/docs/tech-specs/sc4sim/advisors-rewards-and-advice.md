---
title : "Advisors, Rewards and Advice"
description: "Reward creators for every advisor, advice priorities, deathcare advice, the Fixed Underfunded Notices and the City Halls."
lead: "Maxis provides reward creators for three advisors only. SC4SIM adds the other four, so a reward can come from the right advisor."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 8
draft: false
images: []
url: "docs/tech-specs/sc4sim/advisors-rewards-and-advice"
toc: true
---

## 8.1 Reward creators

The new reward creators are plain Lua, need no DLL, and behave like `create_reward_cityplanning`: a `cSC4RewardAdvice` record (class `0xAA371C32`) with `once = 0`.

| Function | Advisor |
| --- | --- |
| `create_reward_utilities('')` | Utilities |
| `create_reward_transportation('')` | Transportation |
| `create_reward_environment('')` | Environment |
| `create_reward_health_education('')` | Health and Education |

They are defined in Lua package `0x0151A000` (`sim_advisor_rewards.lua`, entry `0xCA63E2A3` / `0x4A5E8EF6` / `0x8151A000`). The game compiles Lua packages in ascending order, so a script that uses them must have a higher package number:

```lua
--#-package:0c000000# -- any package number above 0151a000
a = create_reward_utilities('E0C896CC')
function a.condition() return game.g_city_population > 50000 end
a.title = [[text@...]]
a.message = [[text@...]]
```

## 8.2 Advice priorities

An advice pops up as a window when its priority reaches the popup threshold of the difficulty level; below it, it only appears in the advisor panel and the news ticker. Use the named `tuning_constants`, never numbers, so tuning mods are followed.

| Constant | SC4SIM value | Popup on |
| --- | --- | --- |
| `ADVICE_PRIORITY_URGENT` | 100 | Easy, Medium, Hard |
| `ADVICE_PRIORITY_HIGH` | 80 | Easy, Medium |
| `ADVICE_PRIORITY_MED_HIGH` | 60 | Easy |
| `ADVICE_PRIORITY_MEDIUM`, `MED_MED_LOW`, `MED_LOW`, `LOW`, `VERY_LOW` | 45, 34, 27, 20, 10 | never (panel and ticker only) |

## 8.3 Deathcare advice

`deathcare_advice.lua` (Lua `0xCA63E2A3` / `0x4A5E8EF6` / `0x8BB3C400`) defines three Health and Education advice records driven by `afterlife_grid_var.DEATHCARE_ADVICE`:

| GUID | Title (LTEXT) | Trigger | Priority |
| --- | --- | --- | --- |
| `BB3C4010` | Grave Concerns: Nowhere to Rest in Peace (`BB3C4000`/`4001`) | `DEATHCARE_ADVICE == 1` | Urgent |
| `BB3C4011` | No Vacancy at the Cemetery (`BB3C4002`/`4003`) | `DEATHCARE_ADVICE == 2` | Urgent |
| `BB3C4012` | Cemeteries Running Out of Room (`BB3C4004`/`4005`) | `DEATHCARE_ADVICE == 3` | High |

### Example: the first deathcare advice

```lua
--#-package:0BB3C400# -- package signature --
if (create_advice_hq == nil) then dofile("adv_hq.lua") end -- Health & Education creator
if (afterlife_grid_var == nil) then afterlife_grid_var = {} end
if (afterlife_grid_var.DEATHCARE_ADVICE == nil) then afterlife_grid_var.DEATHCARE_ADVICE = 0 end

a = create_advice_hq('bb3c4010')                 -- advice GUID
a.trigger   = "afterlife_grid_var.DEATHCARE_ADVICE == 1"
a.title     = [[text@bb3c4000]]                  -- LTEXT 0x6A231EA4 / 0xBB3C4000
a.message   = [[text@bb3c4001]]
a.priority  = tuning_constants.ADVICE_PRIORITY_URGENT
a.mood      = advice_moods.BAD_JOB
a.frequency = 300                                -- days before it may fire again
a.timeout   = 30                                 -- days it stays in the panel
```

- The script loads the Maxis creator only if it is not defined yet and gives every variable it reads a default of 0, so it runs without errors when the DLL is missing: the trigger is simply never true.
- The trigger is a Lua expression evaluated by the advisor system; the DLL sets `DEATHCARE_ADVICE` for one game month.
- The message can use the values of the table as tokens, for example `#afterlife_grid_var.DEATHCARE_ADVICE_COUNT#` and `#city#`, which the game expands when the advice is shown.

## 8.4 Fixed Underfunded Notices (FUN)

SC4SIM includes CoriBoom's FUN (Lua `0x4A5E8EF6` / `0x434FA499`). It replaces eight advice records (GUIDs `2A71398D`, `EA5E97A8`, `AA713E17`, `0A5E79A1`, `EAABFE7E`, `EAAC049A`, `2A64D230`, `CA5E732A`). SC4SIM sets their priority from `[UnderfundedNotices]` every time a city opens. A plugin must not redefine these GUIDs; to change a priority, the player edits `SC4SIM.ini`.

## 8.5 City Halls

SC4SIM includes the ModPacc Zero City Halls (version 1.1 of the data panel). Lua `0x4A5E8EF6` / `0xF8B443FE` holds the reward records; `0xF8B44404` and `0xF8B44434` compute the values and tooltips of the panel. The building exemplars are in `CAM_Maxis_Building_Extended.dat`.

| Hall | Lot (reward GUID) | Building exemplar | Maxis building | Reward condition | Plop / monthly |
| --- | --- | --- | --- | --- | --- |
| Village Hall | `F86A88C7` | `48CF73A2` / `F86A88C7` | `03C30000` (new) | always available | 4,250 / 60 |
| Town Hall | `374A7F9B` | `10856F16` / `374A7F9B` | `03C00000` | `CITYHALL1_POP`, `CITYHALL_MR` (see below) | 17,000 / 150 |
| City Hall | `686DCDA3` | `5AFED2FF` / `686DCDA3` | `03C10000` | `CITYHALL2_POP` = 31,000, `CITYHALL2_MR` = 45 | 62,000 / 280 |
| Metropolis Hall | `25B3DAAE` | `2C6F3D85` / `25B3DAAE` | `03C20000` | `CITYHALL3_POP` = 62,000, `CITYHALL3_MR` = 50 | 67,000 / 550 |

The script deletes the Maxis records `03C00000`, `03C10000`, `03C20000` and the news `EA7895AF`, `6A7895E8`, `8A7895EC` before recreating them, so a leftover copy of an older City Hall mod does not duplicate them. Each building has its own City Exclusion Group (`0xEA2E078B`).

Town Hall thresholds: on the first evaluation of the condition, if the city has fewer than 15,500 residents and already contains a Town Hall, `CITYHALL1_POP` = 12,500 and `CITYHALL_MR` = 20 for the rest of the session; otherwise, while the population is below 15,500, `CITYHALL1_POP` = 15,500 and `CITYHALL_MR` = 0 (the standalone package uses 40).

### Data check (SC4SIM 4.0.2)

- When a city is opened with 15,500 residents or more, neither branch runs and the constants of `0xFF048A3E` stay in force: `CITYHALL1_POP` = 50,000, `CITYHALL_MR` = 20. Setting 15,500 and the mayor rating unconditionally (except in the vanilla case) would fix it.
- `is_upgradeable_city_halls_installed()` (advice `391D3389` of Real Upgradeable City Halls) is defined but no condition calls it: the version 1.2 behaviour of the standalone package (thresholds 45,000 and 95,000, MZ messages hidden, one hall per city when the DLL is installed) is missing.
- The requirement LTEXTs `4A5A7019` and `2A25595E` still list "Town Hall Placed" and "City Hall Placed"; `CA81D591` shows `CITYHALL_MR`, which is 0.
- The catalogue descriptions (LTEXT group `8A3858D8`, instances `03C30000` - `03C20000`) give landmark effects of +12/10, +50/20, +70/32, +90/52; the exemplars have `0x2781284F` = 10/14, 30/18, 50/22, 70/26.

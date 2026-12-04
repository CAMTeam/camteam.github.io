---
title : "Advisors, Rewards and Advice"
description: "Reward creators for every advisor, advice priorities, deathcare advice and the Fixed Underfunded Notices."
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

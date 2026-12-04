---
title : "Afterlife Lua Interface"
description: "Functions, the afterlife_grid_var table, text tokens and the news roster of the Afterlife module."
lead: "The Afterlife module computes fictitious statistics (Winners in Heaven, Sinners in Hell, Hell's and Heaven's natives, I.M.P. clients and kills) from the city's health, crime, education and population. It never changes the real simulation. Scripts and UIs may read its values."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 7
draft: false
images: []
url: "docs/tech-specs/sc4sim/afterlife-lua-interface"
toc: true
---

## 7.1 Functions registered in the advisor Lua

| Function | Meaning |
| --- | --- |
| `run_afterlife_balance_variables(ret_type)` | Current value: `D` total deaths, `W` Winners, `S` Sinners, `C` I.M.P. clients, `K` I.M.P. kills, `R` redeemed, `H` Hell, `P` Heaven, `T` total I.M.P. kills, `N` Hell natives, `A` Heaven natives. |
| `get_news_ticker_character(event_type)` | A random character for a news event: table with `full_name`, `role`, `source`, `species`, `ticker_text_id`. |

The functions exist only while a city is open and SC4SIM is loaded with `[Afterlife] Enabled=true`. A script must test them before calling: `if run_afterlife_balance_variables ~= nil then ... end`.

## 7.2 The afterlife_grid_var table

After each monthly cycle, and when a city opens, the DLL copies its values into the global Lua table `afterlife_grid_var`. The fields are numbers and are read-only for plugins: writes are overwritten.

| Group | Fields |
| --- | --- |
| Mortality | `HEALTH_QUALITY`, `LIFE_EXPECTANCY`, `BASE_DEATHS`, `WAVE_DEATHS`, `PREMATURE_DEATHS`, `NATURAL_DEATHS`, `SIN_RATIO`, `TOTAL_DEATHS_THIS_CYCLE` |
| Judgement | `WINNER_COUNT_THIS_CYCLE`, `SINNER_COUNT_THIS_CYCLE`, `REDEEMED_THIS_CYCLE`, `REDEEMED_TOTAL`, `WINNER_POPULATION_HEAVEN`, `SINNER_POPULATION_HELL` |
| I.M.P. | `IMP_CLIENTS_THIS_CYCLE`, `IMP_KILLS_THIS_CYCLE`, `IMP_KILLS_TOTAL` |
| Hell natives | `IMP_POPULATION`, `HELLHOUND_POPULATION`, `SUCCUBUS_POPULATION`, `INFESTOR_POPULATION`, `POSSESSOR_POPULATION`, `BAPHOMET_POPULATION`, `REAPER_POPULATION`, `GOETIA_ARS_GOETIA_POPULATION`, `FALLEN_ANGELS_POPULATION`, `SEVEN_DEADLY_SINS_POPULATION`, `HELL_NATIVE_TOTAL` |
| Heaven natives | `ANGEL_POPULATION`, `CHERUB_POPULATION`, `EXORCIST_POPULATION`, `SERAPHIM_POPULATION`, `SERAPHIM_COUNCIL_POPULATION`, `HEAVEN_NATIVE_TOTAL` |
| Deathcare | `DEATHCARE_COLLECTED`, `DEATHCARE_CREMATED`, `DEATHCARE_BURIED`, `DEATHCARE_UNCOLLECTED`, `GRAVES_USED`, `GRAVES_TOTAL`, `CREMATION_CAPACITY`, `DEATHCARE_RELOCATION`, `DEATHCARE_EMPTIED`, `CEMETERIES_NEARLY_FULL` |
| Deathcare advice | `DEATHCARE_ADVICE` (0 none, 1 uncollected dead, 2 every cemetery full and no crematorium, 3 cemeteries nearly full), `DEATHCARE_ADVICE_COUNT`, `DEATHCARE_ADVICE_X`, `DEATHCARE_ADVICE_Z`; valid for one game month |

## 7.3 Using the values in texts and UIs

Query texts and advice texts expand `#afterlife_grid_var.FIELD#` tokens, like the game's `#game.g_...#` tokens. The church (`0x00000000` / `0x96A006B0` / `0xCA8B9AA2`) and cemetery (`0x96A006B0` / `0xCA8B96C2`) query UIs of SC4SIM already use them. A plugin that overrides these two UIs must keep the Afterlife rows.

## 7.4 Replacing the news roster

If a Lua script defines the tables `news_ticker_event_characters` and `hell_news_characters`, `get_news_ticker_character` uses them instead of the built-in roster. The news script is `afterlife_news.lua` (Lua `0xCA63E2A3` / `0x4A5E8EF6` / `0x8BB3C100`); its ticker lines are LTEXT `0x6A231EA4` / `0xBB3C1000` and following.

---
title : "NEON Lua"
description: "The NEON Lua scripts, the neon table of SC4NEON.dll, the global tables, the advice records and how to add a reward."
lead: "NEON's rewards, advice and tables are Lua; the grid is computed by SC4NEON.dll and copied back into the same Lua tables, so reward conditions and LTEXT expressions read it as before."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 3
draft: false
images: []
url: "docs/tech-specs/neon/neon-lua"
toc: true
---

## The two scripts

Both are generated from the same original (by RobertaME, May 2024; edited by Ulisse Wolf, 2026). They are advisor scripts in Lua package `0x0BB35100` (entry `0xCA63E2A3` / `0x4A5E8EF6` / `0x8BB35100`).

| File | Without SC4NEON.dll | Shipped |
| --- | --- | --- |
| `lua/NEON_LUA_DLL_ONLY.txt` | The grid stays at 0, the NEON rewards stay locked and the advisor warns that the DLL is missing. | **Yes**, in `NEON_Core_Files.dat` of V 0.1.2 |
| `lua/NEON_LUA.txt` | Uses the original Lua computation (`run_grid_balance_variables_lua`). | No, kept as reference |

The DLL-only script is regenerated with `python tools/make_dll_only.py lua/NEON_LUA.txt <LTEXT dump .json> lua/NEON_LUA_DLL_ONLY.txt`. Compared with the full script it drops the Lua grid computation (387 lines), keeps in `kva_rating` / `mwh_rating` only the entries read by rewards, LTEXTs and the waste-to-energy update (34 and 84 instead of 444 and 480), and adds the "DLL missing" advice: 2,324 lines instead of 3,509.

Some entries left in `kva_rating` / `mwh_rating` still read exemplars with `dbpf.get_exemplar_property_value`: that is why sc4-lua-extensions is required.

## The neon table

SC4NEON.dll registers a `neon` table in the advisor scripting context. `lua/neon_dll_bridge.lua` shows how NEON uses it.

| Function | Purpose |
| --- | --- |
| `neon.update(demanded, exported, imported, produced, garbage_to_energy, consumed, capacity, difficulty, r_population)` | Passes the game values the Lua used to read (trends of the current month, difficulty 0 easy, 1 medium, 2 hard) and returns whether the grid changed. |
| `neon.export(grid_logic_var, power_company_buildings, kva_rating, mwh_rating)` | Writes every computed field into the Lua tables. |
| `neon.grid(name)` | Reads a single computed value. |
| `neon.count(group)` | Number of buildings of a NEON occupant group in the city. |
| `neon.installed(group)` | Whether a lot of that group is installed in Plugins. |
| `neon.version()` | DLL version string. |

`run_grid_balance_variables(ret_type)` calls `neon.update(...)` and, when something changed, `neon.export(...)`, then updates the live output of waste-to-energy plants (`mwh_rating.ID_BB35xxDx`) that the W2E query shows. With a `ret_type` it returns one value: `T` unused transmission, `D` unused distribution, `X` unused transformer capacity (kVA), `I`, `B`, `P` all intermediate, base and peak power (peak without imports). Without the DLL it returns 0.

Test before calling: `if neon ~= nil and neon.update ~= nil then ... end`.

## Global tables

| Table | Content |
| --- | --- |
| `generator_hex_id`, `transformer_hex_id`, `dist_substation_hex_id`, `transmission_station_hex_id`, `elec_feature_hex_id`, `power_plant_hex_id`, `special_power_plant_hex_id`, `amps_building_hex_id` | The IDs of the reward lots, with the lot name and legacy group in a comment. |
| `kva_rating`, `mwh_rating` | Ratings by legacy group (`ID_BB35xxxx`); with the DLL, the average values of the installed lots and of the lots in the city. |
| `power_storage_stacks`, `amps_building_costs_monthly` | Storage stacks per battery lot; monthly costs of the power company buildings. |
| `unlock_variables` | Every threshold used by the reward conditions (populations, MWh, plant counts). Change balance here, not in the conditions. |
| `grid_logic_var` | Every grid value: counts, ratings, power by fuel and class, load balance, unused capacity, enforcement results. Read-only for plugins: the DLL overwrites it. |
| `power_company_buildings` | `FRONT_OFFICE_COUNT`, `MAINT_BUILD_COUNT`, `CENT_OFFICE_COUNT`, `RES_FACILITY_COUNT`, `CORP_HQ_COUNT`. |
| `POWER_COMPANY_NAME` | `"Allied Municipal Power"`, used in some advisor messages. |

### grid_logic_var fields most often needed

| Field | Meaning |
| --- | --- |
| `TRANSFORM_AVAILABLE`, `DISTRIB_AVAILABLE`, `TRANSMIT_AVAILABLE` | Unused kVA of transformers, distribution substations, transmission stations. |
| `MWH_DEMAND_TOTAL` | Demand plus exports, MWh a month. |
| `GEN_I_POWER`, `GEN_B_POWER`, `GEN_P_POWER` | Generation by class. |
| `ALL_I_POWER`, `ALL_B_POWER`, `ALL_P_POWER` | Available power by class after batteries (peak includes imports). |
| `MAX_I_POWER`, `MAX_B_POWER`, `MIN_P_POWER` | Class limits of the month. |
| `USED_I_POWER`, `USED_B_POWER`, `USED_P_POWER`, `SHORT_P_POWER` | Power used by class; missing peak power. |
| `I_MPERCENT`, `B_MPERCENT`, `P_MPERCENT` | Class shares for the difficulty and power company buildings. |
| `LARGE_POWER_COUNT`, `LARGE_FISSION_COUNT`, ... | Plant counts. |
| `UNS_*_COUNT`, `LARGE_OTHER_COUNT`, `SMALL_OTHER_COUNT`, `D_OTHER_POWER` | Unsupported plants (DLL only; 0 without it). |
| `NEON_DELIVERABLE_POWER`, `NEON_BLACKOUT_POWER`, `NEON_ENFORCE_STRENGTH`, ... | [Grid enforcement](/docs/tech-specs/neon/sc4neon-dll/#grid-enforcement) results. |
| `NEON_MISSING_DEPENDENCIES` | Number of required lot types not installed. |

## Advice records

All NEON advice and rewards come from the Utilities advisor. Texts are LTEXT of group `0x6A231EA4` in `NEON_Locale_Files_en.dat`.

| GUID | Trigger | Texts (title / message) | Priority |
| --- | --- | --- | --- |
| `0a5f8597` | Always (once): the Utilities advisor's greeting. | `ca4f92f9` / `ea4f9311` | Medium |
| `bb354101` | SC4NEON.dll missing (`neon == nil or neon.update == nil`). | `bb354201` / `bb354301` | Urgent |
| `bb354103` | `NEON_MISSING_DEPENDENCIES > 0`. | `bb354203` / `bb354303` | Urgent |
| `bb354102` | `NEON_BLACKOUT_POWER > 0`: first power cut. | `bb354202` / `bb354302` | Urgent |
| `bb354100` | `DISTRIBUTION_RATING > 0`: first distribution substation; introduces base, intermediate and peak load. | `bb354200` / `bb354300` | Medium |

The 69 reward records use `create_reward_utilities`, from SC4SIM's Lua package `0x0151A000`. NEON defines its own copy only if SC4SIM is missing (see [Reward creators](/docs/tech-specs/sc4sim/advisors-rewards-and-advice/#81-reward-creators)). Their conditions are listed for players in [Power plants and unlocks](/docs/feature-guides/neon/power-plants-and-unlocks/).

## Adding a reward

A plugin that adds a NEON lot with a reward writes its own advisor script with a package number higher than NEON's `0x0BB35100` (and therefore higher than SC4SIM's `0x0151A000`), and follows the pattern of the NEON records:

```lua
--#-package:0C123500# -- package signature --       -- your own package, above 0BB35100
a = create_reward_utilities('1A2B3C4D')             -- the ID of your reward lot
function a.condition()
    run_grid_balance_variables()                    -- refresh the grid values
    if (grid_logic_var.DISTRIB_AVAILABLE < 5000) then   -- needs 5,000 kVA of unused distribution
        return [[text@A1B20201]]                    -- why it is still locked
    else
        return reward_state.AVAILABLE
    end
end
a.frequency = 1
a.timeout   = tuning_constants.ADVICE_TIMEOUT_LONG
a.title     = [[text@A1B20202]]
a.message   = [[text@A1B20203]]
a.priority  = tuning_constants.ADVICE_PRIORITY_URGENT
a.mood      = advice_moods.GREAT_JOB
a.persist   = 1
```

- Compare with the kVA of your own lot, as NEON does with `kva_rating.ID_...`, so the check follows the lot's real rating.
- Do not redefine NEON's tables or functions, and do not reuse its GUIDs or the `0xBB35xxxx` groups; use LTEXT instances from your own block.
- The general Lua rules of SC4SIM apply: see [Lua conventions](/docs/tech-specs/sc4sim/lua-conventions/).

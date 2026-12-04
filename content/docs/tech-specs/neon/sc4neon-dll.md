---
title : "SC4NEON.dll"
description: "What SC4NEON.dll does: grid model, exemplar checks, grid enforcement, configuration, building and testing."
lead: "SC4NEON.dll is the native companion of NEON. It moves NEON's grid simulation from Lua into C++, checks power plant exemplars as the game loads them, and can make the game deliver only the power the grid is able to carry."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 2
draft: false
images: []
url: "docs/tech-specs/neon/sc4neon-dll"
toc: true
---

## Grid model in C++

- Replaces `run_grid_balance_variables()` of `NEON_LUA`, including the 1,183 `get_source_building_count` calls that every evaluation used to make.
- Tracks NEON buildings as they enter or leave the city (occupant inserted / removed messages `0x99EF1142` / `0x99EF1143`) and recomputes only when something changed. Every 10 game seconds it resyncs with the city, in case a message was missed (logged as "Resync").
- Fills every field of `grid_logic_var` and `power_company_buildings`, so the existing rewards and LTEXT expressions keep working unchanged.
- Counts plants without NEON occupant groups separately, by their Maxis power plant type (`UNS_COAL_COUNT`, `UNS_WIND_COUNT`, ...), for the power company office screens.
- When a city opens, writes into `kva_rating` / `mwh_rating` the average kVA and MWh of the installed lots of each group (from the exemplars, after patches), then those of the lots in the city. Reward thresholds therefore use real values even for plants not yet built.
- Counts the installed lots of each required type (transformers, distribution, transmission). If a type is missing it logs an error and sets `grid_logic_var.NEON_MISSING_DEPENDENCIES` to the number of missing types; the Utilities advisor warns the player.
- Reads building values from the type exemplar, not from `cISC4Occupant::GetOccupantGroups`. That call fills a `std::set` from the game's Visual C++ 2003 STL, which is not compatible with current compilers (it caused the 0.1.2 crash on city load).

### Results identical to the Lua, with three intended differences

| Difference | Lua | DLL |
| --- | --- | --- |
| Geothermal | `LARGE_GEO_RATING`, `L_GEOTHERMAL_POWER`, `S_GEOTHERMAL_POWER` were always 0. | Computed from the geothermal groups. |
| Tidal and microwave | No legacy groups: not counted. | Counted through the NEON Tidal (`0xF0D606AC`) and Microwave (`0x0CED62DC`) groups. |
| Ratings | Values from the hard-coded tables. | Values from the patched exemplars; the tables only as a fallback. |

## Exemplar checks

With [SC4ResourceLoadingHooks](https://github.com/0xC0000054/sc4-resource-loading-hooks) installed, every NEON power plant exemplar is checked as it is loaded, after patches are applied: missing MWh and kVA are filled in, inconsistent values and a missing or duplicated load class are reported. See [Exemplar rules](/docs/tech-specs/neon/power-content/#exemplar-rules).

## Grid enforcement

When enabled, the power NEON says cannot be delivered really does not reach the buildings.

**How.** `cSC4PowerSimulator::UpdatePowerGrid` (`0x006EE110`) computes the distributable power as production × 1.1 with the instruction `fmul dword ptr [0x00AB2888]` (the float −1.1, read only there), then powers the 8×8 blocks in random order while the power lasts. The DLL rewrites that value at every `neon.update`, so the game distributes only `demand − blackout`: blocks left without power are the outages. No game instruction is patched. On an executable other than 1.1.641 the DLL touches nothing and logs it; when the city closes the value goes back to 1.1.

**What limits delivery** (MWh a month):

| Limit | Computation | Setting |
| --- | --- | --- |
| Load balance | `USED_I + USED_B + USED_P`: the base, intermediate and peak share the grid can serve (imports count as peak). | `LoadBalance` |
| Infrastructure | Large plants + imports → transmission stations → distribution substations → transformers; small plants enter at distribution; generators deliver directly. Capacity in MWh = kVA / 2.5. | `Infrastructure` |

`deficit = demand − min(active limits)`, `blackout = deficit × strength`. The strength rises from 0 at `StartPopulation` to 1 at `FullPopulation` residential inhabitants (defaults 3,000 and 15,000). Since 0.3.2 the infrastructure capacity is no longer enlarged when the game produces more power than the plants NEON counts.

The results are in `grid_logic_var`: `NEON_DELIVERABLE_POWER`, `NEON_LOADBALANCE_POWER`, `NEON_INFRASTRUCTURE_POWER`, `NEON_BLACKOUT_POWER`, `NEON_ENFORCE_STRENGTH`, `NEON_ENFORCE_FACTOR`. The player-side description and `SC4NEON.ini` are in [Grid limits and blackouts](/docs/feature-guides/neon/grid-limits-and-blackouts/).

## Load balance

The load balance follows the NEON Lua exactly:

```text
MWH_DEMAND_TOTAL = demand + exported
MIN_P_POWER      = ceil(demand × P% + exported)
MAX_I_POWER      = floor(min(demand × I%, demand − MIN_P_POWER))
USED_I_POWER     = min(MAX_I_POWER, ALL_I_POWER)
MAX_B_POWER      = floor(min(demand × B%, demand − (MIN_P_POWER + USED_I_POWER)))
USED_B_POWER     = min(MAX_B_POWER, ALL_B_POWER)
USED_P_POWER     = min(max(MWH_DEMAND_TOTAL − (USED_I + USED_B), MIN_P_POWER), ALL_P_POWER)
SHORT_P_POWER    = max(MIN_P_POWER − USED_P_POWER, 0)
```

`ALL_P_POWER` includes imports and the battery output; batteries draw first from intermediate, then from base generation. The percentages I%, B% and P% (`I_MPERCENT`, `B_MPERCENT`, `P_MPERCENT`) depend on the difficulty and on the Maintenance and Research Facilities (see [Limits by difficulty](/docs/feature-guides/neon/base-intermediate-and-peak-load/#limits-by-difficulty)). The power of unsupported plants (`POWER_DEVIATION` = game production − supported production) is shared among the three classes in proportion to their supported production, or counted as peak if no supported plant exists.

## Building

**Visual Studio 2022 or later** with the *Desktop development with C++* workload; the project uses whichever v14x toolset is installed. The [gzcom-dll](https://github.com/SC4SDK/gzcom-dll) SDK is a git submodule in `vendor/gzcom-dll`:

```sh
git clone --recursive -b staging https://github.com/CAMTeam/SC4-Nex-gen-Energy-Operating-System.git
```

1. Open `SC4NEON.sln`.
2. Build the only configuration, **Release | x86** (SimCity 4 is a 32-bit game).
3. The output is `bin\Release\SC4NEON.dll`.

CMake works as well: `cmake -S . -B build -A Win32`, then `cmake --build build --config Release`. The C runtime is linked statically, so players do not need the Visual C++ Redistributable. A ZIP downloaded from GitHub does not contain the submodule: clone the repository instead.

## Testing

The tests run outside the game. They need Python 3 with [`lupa`](https://pypi.org/project/lupa/) and a C++20 compiler for `tests/model_driver.cpp` (`g++ -std=c++20 tests/model_driver.cpp src/NeonGridModel.cpp -o model_driver`).

| Test | Result |
| --- | --- |
| `tests/compare_with_lua.py`: C++ model against the original Lua, 300 random cities | 0 differences, apart from the intended geothermal fix |
| `tests/bridge_test.py`: Lua bridge, 40 cities, with and without the DLL | 0 differences |
| `tests/dll_only_test.py`: DLL-only script, 100 cities, the reward conditions and all triggers | 0 differences, no errors without the DLL |
| `tests/rules_test.cpp`: exemplar rules | pass |
| `tests/enforcement_test.cpp`: grid enforcement calculation | pass |

**Not tested yet:** linking with MSVC and running inside SimCity 4.

## Releases

The workflows run only for `master`: `build.yml` builds the DLL on Windows and runs the C++ tests on Linux; `release.yml`, for a `vMAJOR.MINOR.PATCH` tag that matches `src/version.h`, builds `SC4NEON-<tag>-win32.zip` with the attested build of [sc4-dll-actions](https://github.com/memo33/sc4-dll-actions) and leaves it in a draft release. Publishing the draft updates the sc4pac package. Anyone can check a download:

```sh
gh attestation verify SC4NEON-v0.3.4-win32.zip --repo CAMTeam/SC4-Nex-gen-Energy-Operating-System \
  --deny-self-hosted-runners --signer-repo memo33/sc4-dll-actions \
  --signer-digest c7aa3d2d748a9bd52a573a79f1f6ba78dde6f25f
```

## Open questions

These rules are provisional in 0.3.4 and may change:

1. **Small and large plants.** For a plant with only NEON groups the DLL decides "large" when MWh ≥ 8,000. It does not reproduce the Lua (Maxis coal 7,500 MWh was large, Maxis solar 8,000 MWh was small). A property or a "Small/Large" group may replace it.
2. **Transformers.** Provisional mapping: HV → transmission, MV → distribution, LV → transformers, Auxiliary → miscellaneous electrical features, Power Storage → battery lots.
3. **Buildings with legacy groups only.** Power company buildings, PV panels, step-up transformers and inverters exist only as `0xBB35xxxx` groups. They work, but have no NEON group yet.

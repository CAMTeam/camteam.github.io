---
title : "Power Content"
description: "Occupant groups, properties and exemplar rules of NEON power plants and grid equipment."
lead: "What a lot must carry to be counted by NEON: its occupant groups, its MWh and kVA, and exactly one load class."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 1
draft: false
images: []
url: "docs/tech-specs/neon/power-content"
toc: true
---

## Properties

| Property | ID | Meaning |
| --- | --- | --- |
| Power produced | `0x27812852` | MWh a month the plant produces at 100%. |
| Power Plant Type | `0x27812853` | Maxis type: 1 coal, 2 hydrogen (fusion), 3 natural gas, 4 microwave, 5 nuclear, 6 oil, 7 solar, 8 waste to energy, 9 wind. Used for plants without NEON groups. |
| KVA Rating | `0xE652E51F` | What the lot can carry or needs, in kVA. |
| MWh Rating | `0x09A44AC9` | Energy the lot can generate or store, in MWh a month. |
| OccupantGroups | `0xAA1DD396` | The NEON groups below. |

## NEON occupant groups

### Fuel (generation) groups

| Group | ID | Group | ID |
| --- | --- | --- | --- |
| Coal | `0x1946409F` | Solar | `0x7134683C` |
| Oil | `0xD6B169D9` | Microwave | `0x0CED62DC` |
| Biomass | `0x36CA5093` | Tidal | `0xF0D606AC` |
| Natural Gas | `0x5512235E` | Waste to Energy | `0xEC9175AA` |
| Fission | `0xA945A10D` | Hydro | `0x8765D979` |
| Fusion | `0xB680D7E0` | Wind | `0xC78E0054` |
| Geothermal | `0x1F221780` | Generators | `0xB075C142` |

### Load class groups

Every generating plant must carry **exactly one**:

| Class | ID |
| --- | --- |
| Base Load | `0x18E64EA5` |
| Intermediate | `0x0BADB9AC` |
| Peak | `0x7283DCD7` |

### Grid equipment groups

| Group | ID | Counted as (provisional mapping) |
| --- | --- | --- |
| HV Transformers | `0xED378A8E` | transmission stations |
| MV Transformers | `0x1B823F5A` | distribution substations |
| LV Transformers | `0x215395E9` | transformers |
| Auxiliary | `0x7AB34F1B` | miscellaneous electrical features |
| Power Storage | `0x861A7248` | battery lots |

A lot with an equipment group is never a generating plant, even if it also has a fuel group.

## Legacy groups (0xBB35xxxx)

The AMPS and early NEON lots use groups in the range `0xBB350000` - `0xBB35FFFF`. They still work: the DLL maps each one to its category and, if the exemplar has no MWh or kVA, uses the value of the old Lua tables.

| Range | Category |
| --- | --- |
| `0xBB350000` - `0F` | oil (diesel) generators |
| `0xBB350010` | PV panel sets; `0xBB350011` - `1F` solar generators |
| `0xBB350022` - `2F` | transformers |
| `0xBB350030` - `3F`, `0xBB350130` - `3F` | distribution substations |
| `0xBB350040` - `4F` | power storage |
| `0xBB350050` - `0xBB3500EF` | large plants: solar `5x`, wind `6x`, geothermal `70` - `77`, fission `78`, `79`, `80`, fusion `88`, oil `9x`, natural gas `Ax`, biomass `B0` - `B7`, coal `Cx`, waste to energy `Dx`, hydro `Ex` |
| `0xBB350100` - `0F` | natural gas generators |
| `0xBB350110` - `1F` | wind generators |
| `0xBB350120` - `2F` | transmission stations |
| `0xBB350140` - `4F` | electrical features (`14E` step-up transformer, `14F` inverter; `140` wind farm maintenance facility) |
| `0xBB350150` - `0xBB3501EF` | small plants, same layout as the large ones (`15x` solar, `16x` wind, `170` - `177` geothermal, `178` - `17F` fission, `188` fusion, `19x` oil, `1Ax` natural gas, `1B0` - `1B7` biomass, `1Cx` coal, `1Dx` waste, `1Ex` hydro) |
| `0xBB350200` - `204` | power company buildings: Front Office, Maintenance Facility, Central Office, Research Facility, Corporate HQ |

New content should use the NEON groups above. Power company buildings, PV panel sets, step-up transformers and inverters exist only as legacy groups for now.

## Exemplar rules

SC4NEON.dll applies these rules to every NEON power plant exemplar when it is loaded (with SC4ResourceLoadingHooks, after patches are applied), and writes what it finds to `SC4NEON.log`:

| Rule | If it is broken |
| --- | --- |
| Exactly one load class group. | Missing or duplicated class is reported. Without a class, the DLL falls back to the grouping of the old Lua and says so. |
| MWh Rating equals power produced (`0x27812852`). | A missing MWh Rating is filled in from power produced; a different value is kept and reported. |
| **KVA Rating = 2.5 × MWh.** | A missing KVA Rating is filled in; a different value is kept and reported. |
| A plant without MWh Rating and without power produced. | Reported; the plant counts as 0 MWh. |

- **Large and small plants.** A plant that has only NEON groups is large when its MWh is at least 8,000 (`kLargePlantMinMwh`). This threshold is **provisional**: the old Lua counted the Maxis coal plant (7,500 MWh) as large and the Maxis solar plant (8,000 MWh) as small. A future rule may use a property or a group instead.
- **Unsupported plants.** A building without NEON or legacy groups is an unsupported plant only if it has a Maxis Power Plant Type: parks or landmarks with 1 MWh of power produced are ignored.
- The values come from the building's type exemplar, read at load time. The properties of the building in the city are used only when SC4ResourceLoadingHooks is missing.

## Checking your files

`tools/neon_audit.py` applies the same rules to `.dat`, `.SC4Lot` and `.SC4Desc` files before you start the game. It also applies patches when it finds their target exemplar.

```text
python tools/neon_audit.py "C:\...\SimCity 4\Plugins"
```

## Rewards for new lots

A lot that should unlock through the Utilities advisor needs a reward record in a Lua package with a higher number than NEON's (see [NEON Lua](/docs/tech-specs/neon/neon-lua/#adding-a-reward)). Ploppable lots (the Front Office, for example) need none.

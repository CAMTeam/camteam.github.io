---
title : "Manufacturing (I-M) Zone"
description: "Rules for I-M lots, the reused zone slot, cheats and saved cities."
lead: "SC4SIM gives manufacturing industry a zone of its own. The game has exactly 16 zone types and the save format is sized for them, so the I-M zone reuses a zone slot: Spaceport (13) by default, or Military (10) with [ManufacturingZone] ZoneSlot=10. On by default; tested in game."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 5
draft: false
images: []
url: "docs/tech-specs/sc4sim/manufacturing-zone"
toc: true
---

## 5.1 Rules for lots

- I-M buildings (Purpose Manufacturing, developer type `0x4300`) grow only in the I-M zone. I-D and I-HT never grow there.
- Existing I-M lots need no change: a lot whose Purpose Types include I-M and whose Zone Types list zone 8 or 9 also fits the I-M zone. A new I-M lot should list zones 8 and 9, as the game's own lots do.
- A lot that lists the reused slot itself (13 or 10) in Zone Types (`0x88EDC793`) is treated as an I-M lot. Do not make lots for the Spaceport or Military zone: they would grow in the I-M zone.
- The zone has the sizes, slope limit and costs of medium industry, set at run time after the Zone Manager exemplar is read. Zoning mods such as the Zoning Mod keep working; do not override the Zone Manager to give the slot industrial values.
- The zone colour, cursor, menu item and tool tip name come from `SC4SIM_ManufacturingZone.dat`. Do not reuse the identifiers `0x5C4D0D00` - `0x5C4D0D2F`.

## 5.2 Cheats and saved cities

| Cheat | Effect |
| --- | --- |
| `IMZone` | Toggles a brush: while it is on, the Dense Industrial zone tool places the I-M zone. |
| `IMZoneConvert` | Turns every empty dense industrial cell into the I-M zone. |
| `IMZoneRevert` | Turns every empty I-M cell back into dense industry. Run it, and rezone developed I-M lots, before removing SC4SIM. |
| `IMZoneInfo` | Writes the status and counters to the log (needs DebugCheats). |

{{< alert context="warning" >}}
**Note.** A city saved with I-M zones and opened without SC4SIM sees those cells as Spaceport (or Military).
{{< /alert >}}

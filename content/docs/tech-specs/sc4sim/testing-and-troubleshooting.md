---
title : "Testing and Troubleshooting"
description: "SC4SIM.log, diagnostic switches, a test checklist for new plugins and frequently reported problems."
lead: "How to check that a plugin works with SC4SIM, and the causes of the problems reported most often."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 14
draft: false
images: []
url: "docs/tech-specs/sc4sim/testing-and-troubleshooting"
toc: true
---

## 15.1 SC4SIM.log

SC4SIM writes `SC4SIM.log` next to the DLL. Check it after every test: each system reports whether it is installed, and SC4SIM refuses to patch anything it cannot verify. Typical lines:

```text
SC4 SIM DLL 1.13.0
MixedOccupancy: enabled (...)
ManufacturingZone: zone slot 13. I-M redirect on, stage hook on, IsRCIZone on, ...
Afterlife: run_afterlife_balance_variables registered
GraphWindow: ... page(s) of 6 rows.
```

## 15.2 Diagnostic switches

- `[SC4SIM] DebugCheats=true` registers `MixedOccupancy`, `IMZoneInfo`, `FundingResync` and `LogIndustrialDemandValues`.
- `[SC4PowerPoleCustomization] DebugLog=true` writes every Debug line: power-pole traces, the monthly deathcare totals and the monthly totals of the Power and Water graphs.
- SC4DataViewExtensions writes `SC4DataViewExtensions.log`: data views with a cell, buttons placed, missing buttons, number of pages.

## 15.3 Test checklist for a new plugin

- Test on a copy of a city and region.
- Check both logs for warnings that name your resources.
- Mixed lots: run `MixedOccupancy` and verify the secondary types fill.
- Power plants: one month later, the Power graph must show the plant in its class.
- Deathcare buildings: query the building and check the cemetery or crematorium values; check the budget line.
- Graphs and data views: the button must appear in its cell, and no SC4SIM button may disappear.
- Remove the plugin and reopen the city: nothing of SC4SIM may break.

## Frequently reported problems

| Symptom | Cause | Solution |
| --- | --- | --- |
| An SC4SIM graph button disappeared. | A plugin loaded after SC4SIM replaced the graph exemplar without Graph Button Cell. | Copy the property into the overriding exemplar, or remove the override. |
| A Data Views button disappeared or moved to page 1. | A data view exemplar was overridden without Data View Button Cell. | Same as above, with `0x5C4DF150`. |
| The data view arrows are grey squares. | An old `ExtendedDataViewUI.dat` without the arrow images. | Install SC4DataViewExtensions 1.1, or the current `CAM_DataView.dat`, which carries them. |
| Text reads `***_NOT_IN_TEXT_DATABASE_***`. | LTEXT in the wrong group. | Use the groups of [Text resources](/docs/tech-specs/sc4sim/compatibility-rules/#24-text-resources-which-ltext-group). |
| A power plant is missing from its class in the Power graph. | Missing or wrong ExtendedPowerType. | Regenerate with PIM-X or set `0x713C8912` ([NEON power plants](/docs/tech-specs/sc4sim/building-content-with-pim-x/#38-neon-power-plants)). |
| Secondary residents or jobs never appear in a mixed lot. | Secondary type with a wealth different from the building's. | Follow the [wealth rule](/docs/tech-specs/sc4sim/mixed-occupancy/#42-wealth-rule). |
| I-M buildings grow in an unexpected place. | Lots listing the Spaceport or Military zone. | List zones 8 and 9 only ([Manufacturing zone](/docs/tech-specs/sc4sim/manufacturing-zone/)). |
| A cemetery counts as a hospital. | Health occupant group `0x1507` on the cemetery. | Remove it; use the deathcare generators. |
| A feature of SC4SIM stopped working after installing a mod. | The mod bundles one of the DLLs SC4SIM replaces. | Remove that DLL ([General rules](/docs/tech-specs/sc4sim/compatibility-rules/#21-general-rules)); the log names it. |

## Support

When you report a problem, attach `SC4SIM.log`, the list of your plugins and the exact steps. Reports without a log cannot be investigated. The support threads and repositories are listed on the [Components](/components/#source-code-and-support) page; credits and licensing are in [Credits and licensing](/docs/reference/credits/).

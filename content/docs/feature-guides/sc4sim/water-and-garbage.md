---
title : "Water and Garbage"
description: "Where your water comes from, and the incinerator."
lead: "Fresh and salt water pumps, the Sewage Sanitizer, and a cheap but polluting way to burn garbage."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 4
draft: false
images: []
url: "docs/feature-guides/sc4sim/water-and-garbage"
toc: true
---

## Where your water comes from

| Building | Water source | Where to build it |
| --- | --- | --- |
| Water towers, aquifer pumps | Groundwater | Anywhere. |
| Fresh water pump | Rivers and lakes | Within 8 tiles of the water. |
| Desalination plant | Sea water | Within 10 tiles of the water. It costs about two and a half times an aquifer pump to run, but never runs dry. |
| Treatment plant | - | Cleans wastewater and reduces water pollution. |
| Sewage Sanitizer | - | Turns polluted water back into drinking water ("Recycled to Fresh Water" in the Water graph). |

A fresh water pump or a desalination plant built too far from the water produces nothing. SC4SIM shows its real efficiency (0%) in the query window and tool tip and warns you once a month. Type `ScanPumps` to check every pump of the city at once.

{{< alert context="success" >}}
**Tip.** Use the Water graph to see how much water comes from each source and how much wastewater you treat or recycle, and the Water Grid graph to spot burst pipes and polluted sources.
{{< /alert >}}

## Garbage: the incinerator

The incinerator burns garbage. It is cheaper than waste to energy plants and recycling centres, but it pollutes the air: keep it away from homes and downwind of your city.

Modders: see [Incinerator](/docs/tech-specs/sc4sim/building-content-with-pim-x/#36-incinerator) and [Advanced Water Management](/docs/tech-specs/sc4sim/building-content-with-pim-x/#37-advanced-water-management-awm) in the Tech Specs.

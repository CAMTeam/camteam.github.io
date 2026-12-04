---
title : "NEON"
description: "Technical reference of NEON and SC4NEON.dll for authors of power content."
summary: "Occupant groups, properties and rules of NEON power content; SC4NEON.dll, its grid model and limits; the NEON Lua and its interface."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
draft: false
images: []
weight: 20
url: "docs/tech-specs/neon/"
---

Technical reference for authors of power plants, substations, transformers and other electrical lots for NEON, and for authors of scripts and UIs that read NEON's grid. Covers NEON V 0.1.2 and **SC4NEON.dll 0.3.4** (25 October 2026), SimCity 4 Deluxe / Rush Hour 1.1.641 (Windows). Source: [github.com/CAMTeam/SC4-Nex-gen-Energy-Operating-System](https://github.com/CAMTeam/SC4-Nex-gen-Energy-Operating-System).

{{< alert context="warning" >}}
**Status.** SC4NEON.dll 0.3.4 is a source release. Its grid model gives the same results as the original Lua on 300 random cities outside the game; linking with MSVC and in-game testing are the next steps. Some rules on this page are marked provisional in the source and may change.
{{< /alert >}}

SC4SIM reads the same plants for its Power and Power Grid graphs: see also [NEON power plants](/docs/tech-specs/sc4sim/building-content-with-pim-x/#38-neon-power-plants) in the SC4SIM Tech Specs (ExtendedPowerType, MWh and KVA Rating, PIM-X generators).

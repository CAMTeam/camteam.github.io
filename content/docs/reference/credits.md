---
title : "Credits and Licensing"
description: "The people who made the Colossus Addon Mod and SC4SIM, and the licenses of the code."
lead: "SC4SIM and NEON are made by Ulisse Wolf with the help of the SimCity 4 community. NEON is derived from AMPS by RobertaME."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 4
draft: false
images: []
url: "docs/reference/credits"
toc: true
---

## Credits

- **Ulisse Wolf**: SC4 System Integration Module, NEON and the Colossus Addon Mod.
- **CAM Team** and the authors of the Colossus Addon Mod: Ulisse Wolf, Tyberius06, Cyclone Boom, CorinaMarie, InvisiChem, Indisguise, BarbyW, Wouanagaine, JMyers2043, Shoreman905, Rayden, MAS71, Jplumbley, Andreas, Callagrafx, Tropod, RippleJet, Tag one, Memo33, Dragonsteincole, xBlaze89x, paeng and Pegasus. **RippleJet** created the original CAM; **InvisiChem** wrote CAM 2.1 and its manual (January 2016), on which the CAM Controller pages are based; **BarbyW** created most of the original CAMeLots; **Wouanagaine** made the X-Tool; **Z** developed the double capacity bug fix. The CAM 2.1 manual also thanks FrankU, CasperVG, Vortext, Tarkus and M4346.
- **MasterDwaine**: the Ordinance Overhaul Mod, on which the revised Maxis ordinances of Colossus Addon Mod - Ordinances are based.
- **xBlaze89x**: the Education Realism Mod (ERM) and the education study the residential simulator of the controllers and the [Education](/docs/feature-guides/rci-controllers/education/) pages are based on.
- **PEG Productions (SimPeg, Pegasus)**: SPAM, the SimPeg Agricultural Mod, and its documentation, on which the CAM-SPAM page is based.
- **RobertaME (Roberta Elder)**: AMPS (Allied Municipal Power of Simtropolis), the power system NEON is derived from: the grid, the kVA ratings, the load classes, the power company buildings and the original Lua.
- **Kloudkicker**: the transformer lots, the Wind Farm Maintenance Facility, re-lotted transmission stations and the power company buildings; **Simmer2**: substations, generators, solar, storage and power company lots; **Takingyouthere**, **homefryes**, **dk1**, **Pegasus**, **BurroDiablo** and the other authors of the power lots NEON supports.
- **caspervg**: sc4-render-services and the custom power line research.
- **null 45 (Nicholas Hayes)**: sc4-resource-loading-hooks, sc4-lua-extensions, sc4-advanced-water-management, sc4-query-ui-hooks, sc4-remove-phantom-budget-items, sc4-seaport-demand-cap-fix and sc4-data-view-extensions (water management, phantom budget items, seaport demand, query and data view extensions).
- **CoriBoom (CorinaMarie and Cyclone Boom)**: Fixed Underfunded Notices; ModPacc Zero City Halls and their data panel (lots by Cyclone Boom).
- **MrTruesage**: All 3 City Halls reward fix. **Andreas Roth**: City Hall Fix. **simmaster07**: Real Upgradeable City Halls.
- **Metarvo**: the P3 power pole models.
- **Manuel-ito**: Maxis Renewal relots.
- **T Wrecks, Shadowstrike and memo**: Industrial Revolution Mod.
- **NAM Team** and **BSC Team**: the original `New_Properties.xml` the CAM Version is based on; **Maxis**: the original property definitions; **iLive**: the Reader; the authors of CAM, SPAM, Colossus Farming, ERM and NAM-MTA, whose specifications the CAM Version follows.
- **nsgomez** and the **SC4SDK contributors**: gzcom-dll. **metayeti**: mINI.
- **caspervg**: PIM-X (whose generator code `check_pimx.py` uses) and the GitHub workflows of sc4-seamless-region; **memo33**: the attested release build of sc4-dll-actions.
- **CorinaMarie (Cori)**: the *Shoppe* picture catalogues on Simtropolis (Terrain, Beach, Water, Side Water and Rock Shoppe), the source of the mod selection, pictures and side water files of chapters 4 to 8 of the [SimCity 4 Ultimate Guide](/docs/ultimate-guide/) (text rewritten); **Cyclone Boom**: the side water files and the format of the Side Water Shoppe, with CorinaMarie.
- **NAM Team**: the [NAM documentation](https://www.sc4nam.com/) (MIT), on which chapter 3 of the SimCity 4 Ultimate Guide is based.
- **Toby Ferrian**: [Ferrian's Tree Shoppe](https://community.simtropolis.com/forums/topic/71785-coris-tree-shoppe/) on Simtropolis (CC BY 4.0), adapted in chapter 9 of the SimCity 4 Ultimate Guide (text rewritten, dependencies mapped to sc4pac packages). The authors of the terrain, beach, water, rock and tree mods are named in each catalogue; the sc4pac package names come from the sc4pac channel.
- Everyone who contributed code, models, textures and testing over the years.

Thanks to the staff of Simtropolis and SC4Evermore, to the community that keeps SimCity 4 alive after more than 20 years, and to Maxis for the original game.

## Licensing

The SimCity 4 Ultimate Guide is by Ulisse Wolf. Its catalogue chapters are not under the MIT license of the site: chapters 4 to 8 are CorinaMarie's content, which she allows anyone to use and duplicate with credit, and chapter 9 is Toby Ferrian's content under the [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/) license. Their pictures stay on Simtropolis.

SC4SIM is licensed under the GNU Lesser General Public License v2.1 (v3.0 until 22 November 2026). Ported code keeps its license: power poles (LGPL 2.1), Advanced Water Management and Remove Phantom Budget Items (MIT), Seaport Demand Cap Fix (LGPL 2.1), gzcom-dll (LGPL 2.1), mINI (MIT).

The RCI Controllers source, Colossus Addon Mod - Ordinances and Colossus Addon Mod - Maxis Buildings Blocker are licensed under the GNU Lesser General Public License v2.1. New_Properties.xml (CAM Version) is licensed under the GNU Lesser General Public License v2.1: lots and plugins made with it may use any license. SC4NEON.dll is licensed under the GNU Lesser General Public License v2.1; its third-party code keeps its own license (gzcom-dll LGPL 2.1, sc4-resource-loading-hooks MIT).

A plugin that only uses the properties, identifiers and Lua interfaces described in the [Tech Specs](/docs/tech-specs/sc4sim/) is not a derivative of SC4SIM and may use any license.

AMPS content is © 2024 Roberta Elder under the CC BY-NC-SA Creative Commons license. The NEON pages of this site that are based on the AMPS documentation (Installing NEON and the NEON feature guides, except Grid Limits and Blackouts) are shared under the same license.

This documentation site is built on the framework of the [Network Addon Mod documentation](https://github.com/NAMTeam/namteam.github.io) (based on Doks by Henk Verlinde), used under the MIT license.

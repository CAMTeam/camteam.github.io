---
title : "CAMeLots and Compatibility"
description: "CAMeLots, CAMpatible lots, mods that do not work with CAM, and useful additions."
lead: "Lots made for the CAM stages, lots that work with and without CAM, and the mods that conflict with it."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 4
draft: false
images: []
url: "docs/feature-guides/rci-controllers/camelots-and-compatibility"
toc: true
---

## CAMeLots and CAMpatible lots

- **CAMeLots** are lots with a growth stage above those of the base game (above 8 for residential and commercial, above 3 for industry). They work only with the CAM Controller. They follow the stage versus density rules developed for CAM.
- **CAMpatible** lots have a stage that exists in the base game but are made with the CAM rules. They work with and without CAM.

CAM moves a number of the game's own lots to other stages, so that development runs smoothly through every stage: the stage 8 residential and commercial buildings of Rush Hour, in particular, are too different from one another to fit one stage. The complete list is in the appendices of the CAM 1.0 manual.

Lot makers tag growable buildings with the CAM stage occupant groups; see [Growth stages and CAM stages](/docs/tech-specs/sc4sim/building-content-with-pim-x/#32-growth-stages-and-cam-stages). The stage of a new lot comes from its capacity per tile: see [Growth stage thresholds](/docs/tech-specs/new-properties/generators/#growth-stage-thresholds).

## Mods that do not work with CAM (inCAMpatible)

CAM changes many high-level exemplars. Some mods conflict with it outright; others override CAM's settings, or are overridden by them. This list, from the CAM 2.1 manual, is for beginners and is not complete:

- industry doublers or quadruplers;
- Less Abandonment Mod by bones1;
- Industrial Revolution Mod by T Wrecks (the CAM version of the IR Mod is CAMpatible, and CAM already includes the IR fix; SC4SIM includes the IRM lots, see [Industrial Revolution Mod](/docs/feature-guides/sc4sim/industrial-revolution-mod/));
- Maxis blockers, unless you have custom content in every stage;
- Xx Turbo Mod by xxdita;
- Simolean (RH), both versions;
- ReZone Plus by ELEMENT;
- anything that changes the starting budget, the tax rates or the demand graph;
- Maxis building replacements that were not rebuilt with PIM-X;
- most cheat and radical mods.

The original **SPAM** by PEG Productions conflicts with the CAM Controller. To play with SPAM farming, use the [CAM-SPAM Controller](/docs/feature-guides/rci-controllers/cam-spam-controller/) instead.

**CAMpatible as long as they load after CAM:** Crime Doesn't Pay by RalphaelNinja; BSC No Maxis files (only with enough custom content in the blocked stages); the Industrial Revolution Mod (CAM version). **Untested but probably CAMpatible:** Industrial Addon Mod addon lots, ordinance mods.

CAM already balances the gameplay: there is no need for radical mods. Easy mode is left alone, medium is a little harder than in Rush Hour, and hard is very difficult: even experienced players run short of money.

## Useful additions

Cities with CAM can become very dense, and the game was not designed for simulations of this size. These help:

- **Network Addon Mod (NAM):** essential with or without CAM, for its traffic simulator and networks.
- **CAMeLot Counter:** a query that counts the CAMeLots grown in your city and shows its development stage. Useful when you ask for help.
- **Large civic buildings:** in skyscraper cities the civic buildings struggle to keep up. The SC4SIM buildings, built with the [CAM Version of New_Properties.xml](/docs/tech-specs/new-properties/), are sized for large cities.
- **Game fixes:** BSC Functional Seaports, the Opera House fix, private schools with sliders and the Spaceport fix. Several engine bugs are now fixed by [SC4SIM](/docs/feature-guides/sc4sim/game-fixes/).

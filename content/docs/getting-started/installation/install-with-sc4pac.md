---
title : "Installing with sc4pac"
linkTitle: "With sc4pac (supported)"
description: "Install the CAM Suite with sc4pac, the only supported way, and what to know before a manual installation."
lead: "Choose one package: sc4pac downloads the CAM Suite with everything it needs, and keeps it up to date."
date: 2026-12-24T00:00:00+01:00
lastmod: 2026-12-24T00:00:00+01:00
weight: 1
draft: false
images: []
url: "docs/getting-started/install-with-sc4pac"
toc: true
---

**[sc4pac](https://memo33.github.io/sc4pac/) is the only supported way to install the CAM Suite.** It is a free mod manager for SimCity 4. It installs the right files and DLLs in the right place, and warns you about conflicts.

## Before you start

- Check that your game is supported: see [Requirements and Support](/docs/getting-started/requirements-and-support/).
- Copy your Regions and Plugins folders to a safe place.
- Remove any CAM file you installed by hand: sc4pac does not manage those files, and two copies would conflict.

## Step by step

1. Install [sc4pac](https://memo33.github.io/sc4pac/).
2. Add **one** of these packages:

   | You want | Package |
   | --- | --- |
   | The full CAM growth | [`cam:colossus-addon-mod`](https://memo33.github.io/sc4pac/channel/?pkg=cam:colossus-addon-mod) |
   | SPAM farming, with the Maxis growth | [`cam:colossus-addon-mod-spam-controller`](https://memo33.github.io/sc4pac/channel/?pkg=cam:colossus-addon-mod-spam-controller) |
   | The Maxis growth, with the CAM fixes | [`cam:colossus-addon-mod-vanilla-controller`](https://memo33.github.io/sc4pac/channel/?pkg=cam:colossus-addon-mod-vanilla-controller) |
   | Only SC4SIM, without a CAM controller | [`cam:sc4-system-integration-module`](https://memo33.github.io/sc4pac/channel/?pkg=cam:sc4-system-integration-module) |

3. Run the update. sc4pac asks you a few questions, for example which variant of the Universal CAP Fix you want, and remembers the answers.
4. Start the game and open a city in a test region.

The three controllers are compared in [Choosing a controller](/docs/feature-guides/rci-controllers/#choosing-a-controller). With the CAM Controller, start a new region.

## What sc4pac installs for you

| Component | With a controller | With SC4SIM only |
| --- | --- | --- |
| SC4SIM and its DLLs | Yes | Yes |
| Maxis Buildings Blocker | Yes | Yes |
| Universal CAP Fix | Yes | Yes |
| Ordinances | Yes | Add [`cam:ordinances`](https://memo33.github.io/sc4pac/channel/?pkg=cam:ordinances) if you want them |
| Specialization Casino | Add [`cam:casino-specialization`](https://memo33.github.io/sc4pac/channel/?pkg=cam:casino-specialization) if you want it | The same |
| NEON | Not on sc4pac yet: [manual installation](/docs/getting-started/installing-neon/) only, at your own risk | The same |

To update the suite, run the update of sc4pac again. To remove a component, remove its package in sc4pac, but read the *Uninstalling* section of its page first: some cities need a step in the game.

## Manual installation

{{< alert context="warning" >}}
**At your own risk.** You can still install each component by hand, but the CAM Team gives no support for a manual installation. A missing DLL or an old file left in Plugins is enough to break a city.
{{< /alert >}}

If you accept the risk, install the components one at a time, in this order:

1. [SC4SIM](/docs/getting-started/installing-sc4sim/), the base of the suite.
2. One [RCI Controller](/docs/getting-started/installing-the-rci-controllers/).
3. The [Ordinances](/docs/getting-started/installing-the-ordinances/), required with every CAM controller.
4. The [Maxis Buildings Blocker](/docs/getting-started/installing-the-maxis-buildings-blocker/).
5. One variant of the [Universal CAP Fix](/docs/getting-started/installing-the-universal-cap-fix/).
6. [NEON](/docs/getting-started/installing-neon/), optional.

When you are done, go on to [Your First City with the CAM Suite](/docs/getting-started/your-first-city/).

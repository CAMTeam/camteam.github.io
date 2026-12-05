---
title : "3. Network Addon Mod"
description: "Install the Network Addon Mod (NAM), the transport mod of SimCity 4, and choose the options that shape your gameplay with CAM."
lead: "The Network Addon Mod (NAM) is the transport mod of SimCity 4. It fixes and extends roads, highways, rail and transit, and its traffic simulator decides how your Sims travel to work. It is the most widely used mod for the game, it has no dependencies, and CAM is meant to be played with its traffic simulator."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 3
draft: false
images: []
url: "docs/ultimate-guide/network-addon-mod"
toc: true
---

{{< alert context="info" >}}
**Source.** This chapter is based on the [NAM documentation](https://www.sc4nam.com/) by the NAM Team (NAM 50, NAM Lite 4), adapted for this guide. For every detail, the NAM documentation is the reference.
{{< /alert >}}

## NAM and CAM

The NAM and CAM are separate mods: the NAM handles the transport networks and the traffic simulator, CAM the growth of the residential, commercial and industrial buildings. They work together:

- **Traffic simulator.** The original CAM 1.0 (July 2007) had an optional traffic simulator plugin. It is not compatible with the NAM traffic simulator: do not install it. The CAM 2.x releases removed it, and the current NAM simulator is better suited to CAM.
- **Eternal commuters.** The NAM DLL fixes the eternal commuter loop between neighbour cities, which CAM's higher stages make worse (see [The NAM DLL](#the-nam-dll)).
- **Commercial demand from connections.** With the NAM you can connect your cities with RealHighway (RHW) and mass transit. To let those connections create commercial demand, install the [Universal Commercial CAP Fix](/docs/getting-started/installing-the-universal-cap-fix/).

## NAM or NAM Lite?

The NAM comes in two editions.

| | Network Addon Mod 50 | NAM Lite 4 |
| --- | --- | --- |
| Content | All the network fixes, additions and new features released so far: traffic simulator improvements, overpasses, on-ramps, intersections, pedestrian malls, ground light rail, roundabouts, turning lanes and the features unlocked by the DLL. | A small subset of the NAM, with most of the major bug fixes: the NAM's "best hits", for a minimal install. |
| NAM DLL | Required | Not used |
| Disk space | About 1 GB | About 30 MB |
| Choose it if | You want the full set of networks. **Recommended for this guide.** | You want to play as close to vanilla as possible, the full NAM overwhelms you, or your game cannot load DLLs. |

Both editions include the NAM Traffic Simulator, the automata plugins, the Maxis highway interchanges and the hole diggers and raisers. RealHighway, RealRailway, the Network Widening Mod, turning lanes, light rail and tram, high speed rail, stations, canals and the data view plugins are in the full NAM only. The full comparison is on the [Download the NAM](https://www.sc4nam.com/download-the-nam/#feature-comparison) page.

{{< alert context="warning" >}}
**Latest version only.** Only the latest NAM version is offered for download and supported by the NAM Team.
{{< /alert >}}

## Requirements

- **Game:** SimCity 4 Deluxe or Rush Hour, **version 1.1.641**, digital edition (GOG, Steam, EA App), on Windows or Linux (Wine or Proton). Disc copies and the macOS editions are not supported from NAM 50, because they cannot load the DLL. These are the same requirements as this guide.
- **System:** a 64-bit operating system, at least 4 GB of RAM and 1 GB of free disk space (30 MB for NAM Lite). Windows 10 or later is recommended.
- **Microsoft Visual C++ 2022+ x86 Redistributable** ([download](https://aka.ms/vs/17/release/vc_redist.x86.exe)). Current Windows 10 and 11 already have it.
- **Java 8 or newer**, only if you use the installer. The NAM download includes a Java runtime for 64-bit Windows.

## Download

| Edition | sc4pac package | Other sources |
| --- | --- | --- |
| Network Addon Mod 50 | [`nam:network-addon-mod`](https://memo33.github.io/sc4pac/channel/?pkg=nam:network-addon-mod) | [SC4Evermore](https://www.sc4evermore.com/index.php/downloads/download/6-network-addon-mod-nam/2-network-addon-mod), [GitHub](https://github.com/NAMTeam/Network-Addon-Mod/releases), [Simtropolis](https://community.simtropolis.com/files/file/26793-network-addon-mod-nam-cross-platform/) |
| NAM Lite 4 | [`nam:network-addon-mod-lite`](https://memo33.github.io/sc4pac/channel/?pkg=nam:network-addon-mod-lite) | [SC4Evermore](https://www.sc4evermore.com/index.php/downloads/download/6-network-addon-mod-nam/40-nam-lite), [GitHub](https://github.com/NAMTeam/Network-Addon-Mod/releases), [Simtropolis](https://community.simtropolis.com/files/file/35417-network-addon-mod-lite-nam-lite-cross-platform/) |

## Installing

### Before you start: remove older versions

The installer does not remove an older NAM. Move these files out of your Plugins folder (keep them somewhere safe, in case you want your old settings back):

- the `Network Addon Mod`, `a_Network Addon Mod Lite` and `z___NAM` folders;
- the `NAM.dll` and `NAM.ini` files.

Check both Plugins folders: the one under `Documents\SimCity 4` and the one in the game's installation folder.

### With sc4pac (recommended)

This guide uses [sc4pac](https://memo33.github.io/sc4pac/) for everything, so this is the simplest way:

1. Remove every NAM file left by a manual installation (see above).
2. Install the package `nam:network-addon-mod` (or `nam:network-addon-mod-lite`) and the optional content it lists.
3. sc4pac asks you the important installation options and remembers your choices. It also updates and uninstalls the NAM for you.

A few non-default legacy options of the installer are not offered by sc4pac.

### With the installer

1. Install Java, if you do not have it.
2. Download the NAM and unzip it.
3. Run `NetworkAddonMod_Setup_Version50.jar` and go through its tabs in order: accept the terms, choose the options under **files** (see [Installer choices that matter](#installer-choices-that-matter)), check the Plugins folder under **location**, then click **Start installation** under **install**.
4. Copy `NAM.dll` into the **top level** of your Plugins folder (`Documents\SimCity 4\Plugins`), not into the `Network Addon Mod` subfolder. Keep only one `NAM.dll`, in only one of the two Plugins folders.
5. The [4GB Patch](/docs/ultimate-guide/configuring-simcity-4-on-modern-computers/) is no longer required from NAM 50, but it is still recommended. If you followed chapter 1, it is already applied: the `NAM.log` file written by the DLL at every start says whether it is installed.
6. Start the game. The first load, and the first city you open, take longer; later loads are faster. The Startup Performance Optimization DLL from chapter 1 cuts load times a lot.

Keep the installer of the current version: to change your options later, you remove the installation and run the installer again.

### Manual installation

Without Java you can unpack the `.jar` with a tool such as 7-Zip and copy the options by hand. This is for advanced users only, because a wrong combination of folders breaks the installation: follow the [manual installation notes](https://www.sc4nam.com/docs/getting-started/installation/) of the NAM documentation.

## Installer choices that matter

### Traffic simulator capacity

The NAM Traffic Simulator (Simulator Z 3.0) makes Sims look for the **fastest** commute, while the Maxis simulator looks for the shortest. Commutes are smoother, abandonment due to commute time becomes rare, and mass transit and highways are used much more, as long as you build enough stations and interchanges.

It comes in five capacity variants. Capacities are per tile (double them for two-tile networks such as avenues and highways):

| Network | Classic | Low | Medium | High | Ultra |
| --- | ---: | ---: | ---: | ---: | ---: |
| Street | 750 | 1,500 | 2,400 | 3,600 | 7,200 |
| Road, Avenue | 1,200 | 2,400 | 4,000 | 6,000 | 12,000 |
| One-Way Road | 1,800 | 3,600 | 6,000 | 9,000 | 18,000 |
| Highway (ground and elevated) | 3,750 | 7,500 | 12,500 | 18,750 | 37,500 |
| RealHighway | 3,000 | 6,000 | 10,000 | 15,000 | 30,000 |
| Rail, subway, elevated rail, light rail, monorail, high speed rail | 5,000 | 10,000 | 16,000 | 30,000 | 65,200 |

Medium is the installer's default. The NAM Team **recommends Low for most cities**: Classic and Low use the best pathfinding, spread traffic away from congestion and give the best simulation. With Low, congestion usually stays scattered up to about 1.5 million Sims; large cities may need more transit, especially subways. Choose a higher capacity if your city has little rapid transit and you prefer less congestion.

{{< alert context="success" >}}
**Changing the capacity later.** You can switch variant at any time by reinstalling with another capacity. In a large city the change can take up to five years to settle: watch the Traffic Volume graph until a full year passes without sudden changes.
{{< /alert >}}

The NAM simulator also makes subways four times more expensive per tile, lowers traffic air pollution when the Clean Air Act is enacted, and counts buses in congestion. Some congestion around busy intersections is intentional: it simulates traffic lights and helps the pathfinder, so ignore the transportation advisor about it. More in [The NAM Traffic Simulator](https://www.sc4nam.com/docs/feature-guides/traffic-simulator/).

### Other options

- **Drive side.** The drive side options only install the matching compatibility files: they do **not** change the side your traffic drives on. Note which side your game drives on before you install, and pick the same.
- **Textures.** US (North American) or EU (international) road textures, as you prefer.
- **Automata controller.** Only the visible cars: Standard is the lightest, Radical the heaviest; Persistent keeps them on screen longer. It does not change the simulation.
- **Maxis Highways.** Default style keeps the Maxis highways and their interchanges; Maxis Highway Override reskins them in RealHighway style with modular interchanges, and needs RealHighway.
- **Keyboard shortcuts.** The DLL adds shortcuts for Monorail (<kbd>Ctrl</kbd> + <kbd>Y</kbd>), One-Way Road (<kbd>Shift</kbd> + <kbd>E</kbd>), Ground Highway (<kbd>Alt</kbd> + <kbd>E</kbd>) and RealHighway (<kbd>Ctrl</kbd> + <kbd>E</kbd>). If you already have a custom KEYCFG file, deselect *Miscellaneous → Additional Network Shortcuts* or make sure your file loads after the NAM.

{{< alert context="warning" >}}
**Do not DatPack the NAM.** The NAM Team advises Windows users not to merge the NAM files with SC4DatPacker or JDatPacker. With the Startup Performance Optimization DLL, DatPacking gives almost no benefit anyway.
{{< /alert >}}

## The NAM DLL

From NAM 50 the full NAM requires `NAM.dll`. It is open source (LGPL-3, [source on GitHub](https://github.com/NAMTeam/nam-dll)) and brings fixes that were impossible before:

- **Eternal commuter loop fix.** Sims who look for work across neighbour connections could travel from city to city forever without finding a job. The DLL blocks the North ↔ West neighbour-to-neighbour routes in the pathfinder, so the loop cannot form; Sims can still commute to every adjacent city.
- **New RUL2 engine.** More stable override networks, tighter crossings, a NAM controller almost 90% smaller and much faster loading. The 4GB Patch is no longer strictly required.
- **Slope tolerance** for network pieces, **draggable diagonal streets**, the fix for the "sinkhole to China" bug on slight slopes, and an option (off by default) to let RCI zones use RealHighway networks.

To turn single features off, install the optional [`NAM.ini`](https://github.com/NAMTeam/nam-dll/blob/main/src/NAM.ini); the defaults are recommended for almost everyone. More in [The NAM DLL](https://www.sc4nam.com/docs/feature-guides/nam-dll/).

## The basics in game

- **Draggable and ploppable.** Networks are dragged, like the Maxis ones; pieces are plopped, like buildings. *Drag a highway, plop a junction.*
- **Overrides.** Many NAM pieces are plopped and then dragged through: they turn into a new network or fit themselves into the one you built.
- **Kinds of pieces:**
  - *Puzzle pieces*: fixed, they do not override.
  - *Starter pieces*: plop one, then drag the matching Maxis network out of its end to build a new network (for example a 4-lane highway).
  - *FLEX pieces*: pre-built pieces that override, such as a ramp plopped on an existing highway.
  - *Transit-enabled lots*: lots where Sims change network, such as a station.
- **Tab rings.** Many pieces share one menu icon: press <kbd>Tab</kbd> to cycle forward and <kbd>Shift</kbd> + <kbd>Tab</kbd> to cycle back; <kbd>Home</kbd> and <kbd>End</kbd> rotate the piece. On Steam, change or disable the overlay shortcut, which also uses <kbd>Shift</kbd> + <kbd>Tab</kbd>.
- **Version check.** Hover (do not click) the NAM logo icon at the bottom of the Highways menu: it shows the installed NAM version.

Each network is explained in the [NAM Feature Guides](https://www.sc4nam.com/docs/feature-guides/).

## Troubleshooting

| Problem | Cause and fix |
| --- | --- |
| No NAM icons in game | The NAM was installed in the wrong folder: reinstall into `Documents\SimCity 4\Plugins`. |
| Duplicate icons | Two NAM versions (or parts of them) are installed: remove all NAM files and install NAM 50 again. |
| Red arrow or gray cursor on a NAM icon | An outdated NAM controller or an incompatible transit mod is in your Plugins: remove it. |
| Advisor message: NAM.dll missing | `NAM.dll` is not in the top level of Plugins, your game edition cannot load DLLs, or the Visual C++ x86 Redistributable is missing. |
| Crash when placing a puzzle piece near a transit-enabled lot | A game bug, fixed by SC4Fix (chapter 1). |
| RCI demand changed after installing | The NAM does not touch RCI demand. Check the other mods you installed at the same time, and that the traffic simulator option was installed. |
| Neighbour connections on RealHighway or wide roads do not work | Most of them need Neighbor Connector Puzzle Pieces (NCPPs) on both sides of the border. |

More in the NAM [Troubleshooting](https://www.sc4nam.com/docs/getting-started/troubleshooting-gameplay/) and [FAQ](https://www.sc4nam.com/docs/getting-started/frequently-asked-questions/) pages.

## Uninstalling

Bulldoze every NAM item in your cities, then remove the NAM files from Plugins (by default the `Network Addon Mod` folder and `NAM.dll`), or uninstall the package with sc4pac.

Next: [4. Terrain mods](/docs/ultimate-guide/terrain-mods/).

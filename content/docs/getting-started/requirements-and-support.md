---
title : "Requirements and Support"
description: "What CAM and SC4SIM need to run, which versions are supported and which ones lose support automatically."
lead: "The game version, the platform and the files that CAM and SC4SIM need, and the rules that decide whether you can ask for support."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-24T00:00:00+01:00
weight: 1
draft: false
images: []
url: "docs/getting-started/requirements-and-support"
toc: true
---

## Requirements

| | CAM (RCI Controllers and data packages) | SC4SIM (`SC4SIM.dll`) |
| --- | --- | --- |
| Game | SimCity 4 Deluxe, or SimCity 4 with Rush Hour | The same |
| Game version | **1.1.641** (digital release), from CAM 2.5 onward | **1.1.641** (digital release) |
| System | Windows, or Linux through Wine or Proton | The same |
| Other CAM parts | [SC4SIM](/docs/getting-started/installing-sc4sim/), an essential dependency, and only one of the three [RCI Controllers](/docs/getting-started/installing-the-rci-controllers/) | The SC4SIM package, with its `a_CAM` folder |
| Where it goes | `Plugins\a_CAM` | `SC4SIM.dll` and `SC4SIM.ini` in the top level of Plugins |
| Other DLLs | None for the controllers | The [required DLLs](/docs/getting-started/installing-sc4sim/#required-dlls) and the [dependencies](/docs/getting-started/installing-sc4sim/#dependencies) |

To check the game version, right-click `SimCity 4.exe` in the `Apps` folder of the game, then open **Properties** > **Details**: the file version must be 1.1.641.

## Supported game versions

| Game version | Support |
| --- | --- |
| **1.1.641**, digital release, on Windows | **Supported** |
| **1.1.641**, digital release, on Linux through Wine or Proton | **Supported** |
| Any version before 1.1.641, such as 1.1.610, 1.1.638 and 1.1.640 (disc copies and their patches) | Not supported |
| The macOS editions | Not supported |
| Any [reimplementation of SimCity 4](#reimplementations-of-simcity-4) (Open City Builder, Avenue 4 and others) | Not supported |

SC4SIM changes the code of the game in memory, at addresses that are right only in 1.1.641. It checks the version before it applies those changes, and on any other version they stay off.

## Supported releases: always the latest

Only the **latest published release** of CAM, SC4SIM, NEON and every other CAM component is supported. Each new release makes the earlier ones **obsolete**: they lose support automatically, with no separate notice. Before you report a problem, update and check that it is still there.

These are the versions this site covers:

| Component | Version |
| --- | --- |
| SC4SIM | 1.13.0 (SIM Experimental package 4062.1102) |
| CAM Controller | 3.1.1 |
| CAM-SPAM Controller | 3.1.0 |
| CAM-Vanilla Controller | 3.1.1 |
| NEON | V 0.1.2, with `SC4NEON.dll` 0.3.4 |
| Ordinances | 3.3.1 |
| Universal Commercial CAP Fix | 2.1.0 |
| Maxis Buildings Blocker | 1.0.0 |

If a newer release is out, that one is supported, even when this table does not list it yet.

## When support ends automatically

You cannot ask for support, whatever the problem is, when at least one of these is true:

- the game is not version 1.1.641, or it is a macOS edition;
- the release of the CAM component is not the latest one;
- `SC4SIM.dll` or a CAM file was modified by someone else, or comes from an unofficial package;
- two RCI Controllers are installed together;
- CAM or SC4SIM runs in any [reimplementation of SimCity 4](#reimplementations-of-simcity-4) instead of the original program.

Support comes back as soon as the cause is gone and the problem also appears in a supported setup.

## Reimplementations of SimCity 4

{{< alert context="warning" >}}
**Not supported.** Support for CAM, SC4SIM, NEON and every other CAM component ends automatically in any project that reimplements SimCity 4, in any version. Do not report here problems found there.
{{< /alert >}}

A reimplementation replaces the original program with its own code. SC4SIM and the other DLLs work by changing the code of SimCity 4 1.1.641, which is not there, and the CAM data files are tested only with the original game.

The rule covers every such project, present and future, listed here or not:

| Project | Status on 24 December 2026 |
| --- | --- |
| [Open City Builder](https://github.com/codingncaffeine/Open-City-Builder) | In development. See [below](#open-city-builder). |
| Avenue 4 (Avenue), preserved as [avenue-continued](https://github.com/noratheexplora/avenue-continued) | Its engine is written in Rust. The preserved copy describes itself as an unmaintained archive. |

The rule is about support only: it says nothing about the quality of these projects or their licenses. The attribution problem described below concerns Open City Builder alone.

### Open City Builder

Open City Builder is not supported for two reasons.

**It does not run SC4SIM.** Its [Modding page](https://github.com/codingncaffeine/Open-City-Builder/wiki/Modding) says that Windows DLL mods are not loaded as code: when it finds `SC4SIM.dll`, it turns on its own version of the features. That version follows [SC4SIM 1.4.0](https://github.com/codingncaffeine/Open-City-Builder/blob/a8aae1f893ce984c3686483338ac9917a71a9e49/native/src/app/NativeDllMods.h), so later features and fixes are missing, and the CAM Team can neither test nor correct it.

**It does not properly credit the authors of the DLL mods it follows.** This is what the repository showed on 24 December 2026 (commit `a8aae1f`).

*SC4SIM*, version 1.4.0, was published under the LGPL 3.0. Its power-pole code, ported from caspervg's sc4-render-services, is under the LGPL 2.1.

- The README and the wiki name CAM and SC4SIM, but not their authors or their licenses.
- Neither Ulisse Wolf, the author of SC4SIM, nor caspervg is named anywhere in the repository.
- [A comment in the source code](https://github.com/codingncaffeine/Open-City-Builder/blob/a8aae1f893ce984c3686483338ac9917a71a9e49/native/src/app/NativeDllMods.cpp) lists the SC4SIM repository among its references, and states that they were "read, never copied".

*The DLL of the Network Addon Mod* (nam-dll) is published by the NAM Team under the LGPL 3.0.

- The rule tables in [NetworkToolSolve.cpp](https://github.com/codingncaffeine/Open-City-Builder/blob/a8aae1f893ce984c3686483338ac9917a71a9e49/native/src/sc4/NetworkToolSolve.cpp#L852-L861) have the same values, in the same order, as those in nam-dll's [RuleEquivalence.cpp](https://github.com/NAMTeam/nam-dll/blob/2beb317a5ddc025f2e659c80d856b28b31aa34a9/src/RuleEquivalence.cpp). The hash function uses the same formula and the same constant, 66403. The two tables of substitute tiles are also the same as in [Rul2Engine.cpp](https://github.com/NAMTeam/nam-dll/blob/2beb317a5ddc025f2e659c80d856b28b31aa34a9/src/Rul2Engine.cpp).
- The comment above that code names nam-dll and its license, but calls the result "our own code".
- The NAM Team is not named anywhere in the repository, and nam-dll's copyright notice is not reproduced.

The CAM Team considers this insufficient attribution under the LGPL. It asks the project to name the original authors, keep their copyright notices, link the original repositories and state their licenses. If this is done, this section will be updated. The first reason still applies in that case.

## Asking for support

Check [Troubleshooting](/docs/reference/troubleshooting/) first. Then post in the [Colossus Addon Mod support thread](https://community.simtropolis.com/forums/topic/763958-colossus-addon-mod-development-and-support/) with:

- the game version and the system you play on;
- the versions of SC4SIM and of the controller;
- `SC4SIM.log` and your plugin list;
- the steps to reproduce the problem.

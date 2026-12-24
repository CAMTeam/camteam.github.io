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
| The macOS editions, with or without [unofficial patches](#disc-copies-and-mac-users) | Not supported |
| **1.1.641**, digital release for Windows, run [on a Mac](#disc-copies-and-mac-users) | Not supported, at your own risk |
| Any reimplementation of SimCity 4 ([Open City Builder](#open-city-builder), Avenue 4 and others) | Not supported |
| A byte-for-byte decompilation of SimCity 4 1.1.641 | **To be evaluated** |

SC4SIM changes the code of the game in memory, at addresses that are right only in 1.1.641. It checks the version before it applies those changes, and on any other version they stay off.

A byte-for-byte decompilation is a separate case: if it builds a program identical to the original 1.1.641, the code and its addresses are the same, so CAM and SC4SIM should work in the same way. The CAM Team will evaluate each project on its own. Until then, it is not supported.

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

- the game is not version 1.1.641, or it runs on a Mac (macOS edition or Windows edition);
- the release of the CAM component is not the latest one;
- `SC4SIM.dll` or a CAM file was modified by someone else, or comes from an unofficial package;
- two RCI Controllers are installed together;
- CAM or SC4SIM runs in any reimplementation of SimCity 4 instead of the original program.

Support comes back as soon as the cause is gone and the problem also appears in a supported setup.

## Disc copies and Mac users

DLL mods such as `SC4SIM.dll` work only with the **digital Windows edition, version 1.1.641**. This is true of DLL mods in general, not only of CAM: Tarkus, of the NAM Team, explains the reasons in [The Future of SC4 Modding](https://community.simtropolis.com/forums/topic/762980-the-future-of-sc4-modding-the-matter-of-digital-vs-disc-and-windows-vs-macos-in-the-dll-era/) on Simtropolis (February 2024).

- **Disc copies** (1.1.640 and earlier) have a different program file, so the changes made by the DLLs do not fit it. You need the digital edition.
- **The macOS editions** cannot load Windows DLLs. Unofficial patches, such as the one [for Apple Silicon](https://community.simtropolis.com/forums/topic/764482-unofficial-patch-for-simcity-4-on-mac-with-apple-silicon-steam-appstore/), change the macOS game and may add some functions of other DLLs, but they do not run `SC4SIM.dll`.
- **To use `SC4SIM.dll` on a Mac**, you need the digital Windows edition, run for example through Wine. The topic above and this [guide by MacBex](https://community.simtropolis.com/forums/topic/764026-it-is-easy-to-play-simcity-4-deluxe-windows-version-on-a-mac-with-dll-support-draft/) are a starting point.

{{< alert context="warning" >}}
**On a Mac, at your own risk.** The CAM Team gives no support for CAM or SC4SIM on a Mac, whether you use an unofficial patch or the Windows edition, and is not responsible for crashes or damaged cities. Back up your Regions and Plugins folders first.
{{< /alert >}}

## Open City Builder

{{< alert context="warning" >}}
**Not supported.** The CAM Team gives no support for CAM, SC4SIM, NEON or any other CAM component in [Open City Builder](https://github.com/codingncaffeine/Open-City-Builder), in any version. Do not report here problems found there.
{{< /alert >}}

Open City Builder does not run SC4SIM. Its [Modding page](https://github.com/codingncaffeine/Open-City-Builder/wiki/Modding) says that Windows DLL mods are not loaded as code: when it finds `SC4SIM.dll`, it turns on its own version of the features. That version follows SC4SIM 1.4.0, so later features and fixes are missing, and the CAM Team can neither test nor correct it.

## Asking for support

Check [Troubleshooting](/docs/reference/troubleshooting/) first. Then post in the [Colossus Addon Mod support thread](https://community.simtropolis.com/forums/topic/763958-colossus-addon-mod-development-and-support/) with:

- the game version and the system you play on;
- the versions of SC4SIM and of the controller;
- `SC4SIM.log` and your plugin list;
- the steps to reproduce the problem.

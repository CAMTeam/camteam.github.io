---
title : "1. Configure SimCity 4 on modern computers"
description: "Install the critical DLL fixes that let SimCity 4 run stable and fast on modern computers."
lead: "SimCity 4 is a 32-bit game released by Maxis in 2003. More than 20 years later its engine is unstable on modern hardware, but DLL mods work at the engine level and solve most of the problems."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 1
draft: false
images: []
url: "docs/ultimate-guide/configuring-simcity-4-on-modern-computers"
toc: true
---

## Before you start

{{< alert context="warning" >}}
**Remove SC4Launcher and the command line options.** Before installing these fixes, remove any SC4Launcher and any SimCity 4 command line options. They have proved to be broken and do not solve the root cause of the problems, while the DLL mods do.
{{< /alert >}}

## List of mods

| Mod | What it does |
| --- | --- |
| [SimCity 4 Disable FPS Limits](https://community.simtropolis.com/files/file/37345-disable-fps-limits/) | Removes the FPS limiter, for better performance, especially in large cities. |
| [SC4Fix](https://community.simtropolis.com/files/file/30883-sc4fix-third-party-patches-for-sc4/) | Fixes critical bugs that cause crashes to desktop (CTD). |
| [SC4 CPU Options](https://community.simtropolis.com/files/file/36120-sc4-cpu-options/) | Fixes critical CPU-related bugs that cause CTDs. |
| [SC4 Graphics Options](https://community.simtropolis.com/files/file/36091-sc4-graphics-options/) | Fixes critical GPU-related bugs that cause CTDs, and adds quality-of-life features. **Required to avoid CTDs with HD content.** |
| [Startup Performance Optimization DLL](https://community.simtropolis.com/files/file/36244-startup-performance-optimization-dll-for-simcity-4/) | Speeds up game loading (how much depends on your hardware). |
| [Region Thumbnail Fix DLL](https://community.simtropolis.com/files/file/36396-region-thumbnail-fix-dll/) | Fixes the rendering bug of the city thumbnails in the region view on large screens. |
| [SC4 Auto Save](https://community.simtropolis.com/files/file/35761-sc4-auto-save/) | Adds autosave. |
| [Transparent Texture Fix DLL](https://community.simtropolis.com/files/file/36379-transparent-texture-water-bug-fix-dll/) | Fixes the water bug by allowing transparent lots (transparent lots still need an overlay texture). |
| [4GB Patch](https://ntcore.com/files/4gb_patch.zip) | Lets SimCity 4 use 4 GB of RAM instead of 2 GB. **Needs a 64-bit system.** |
| [SCVK DLL](https://community.simtropolis.com/files/file/37697-scvk-dll/) | Replaces the old DirectX 7 hardware renderer with a modern Vulkan one. **Required to avoid CTDs with HD content. Recommended for Linux users.** |
| [SCD3D11 DLL](https://community.simtropolis.com/files/file/37687-scd3d11-dll/) | Replaces the old DirectX 7 hardware renderer with a modern DirectX 11 one. **Required to avoid CTDs with HD content.** |

{{< alert context="info" >}}
**One renderer.** SCVK and SCD3D11 both replace the DirectX 7 renderer: they are alternatives, so install only one of them.
{{< /alert >}}

## ReShade

[ReShade](https://reshade.me/) applies filters that improve the graphics of the game. It is optional, but recommended if you want to remaster the game at low cost. It needs DirectX 11 or 12.

## Video tutorial

The installation and configuration of these components takes a while, so a video tutorial walks you through it: [How to configure SimCity 4 on modern computers](https://youtu.be/cVBYg-hHgSU).

## sc4pac users

With [sc4pac](https://memo33.github.io/sc4pac/), the SimCity 4 mod manager, you can download a basic modpack that holds all the mods above (except ReShade). sc4pac installs it and updates the mods automatically when they change. You still configure the mods yourself.

On top of these mods, other mods improve the gameplay and fix more bugs of the game. They are universal: they work for CAM, SPAM and vanilla players.

| Modpack | What it does |
| --- | --- |
| [Colossus Addon Mod - ModPacc Zero](https://community.simtropolis.com/files/file/36914-colossus-addon-mod-modpacc-zero/) | Installs the essential game patches. **Needs sc4pac.** |

Next: [2. The choice of the RCI controller](/docs/ultimate-guide/choosing-the-rci-controller/).

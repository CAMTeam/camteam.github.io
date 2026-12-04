---
title : "Editing SC4SIM.ini"
description: "How to change the settings of SC4SIM safely, and the settings players change most often."
lead: "SC4SIM.ini is a plain text file with the settings of SC4SIM. You do not need it to play: without changes, every feature uses its recommended value. Edit it only when you want to change something, and follow these steps exactly."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 2
draft: false
images: []
url: "docs/reference/sc4sim-ini"
toc: true
---

## Step by step

1. **Close SimCity 4.** The game reads the file only when it starts; changes made while it runs are ignored.
2. **Find the right file.** It is in your Plugins folder, next to `SC4SIM.dll`: `Documents\SimCity 4\Plugins\SC4SIM.ini`. Not the copy in your Downloads folder or inside the ZIP.
3. **Open it with a plain text editor.** On Windows: right-click the file, *Open with*, Notepad. On Linux: any text editor (gedit, Kate, Mousepad). Never use Word, WordPad, LibreOffice Writer or Google Docs: they add formatting the game cannot read.
4. **Find the section** with Ctrl+F: type its name, for example `[UnderfundedNotices]`.
5. **Change only the value** after the `=` sign. Leave the name of the option and the section line as they are.
6. **Save** with Ctrl+S, keeping the same name and the same folder.
7. **Start the game**, open a city, close the game and check `SC4SIM.log`: it shows which features were switched on.

## How the file is written

```text
[UnderfundedNotices]           <- section: a name between square brackets
; Preset: Urgent or MedHigh    <- comment: every line that starts with ; is ignored
Preset=Urgent                  <- option: name = value
HospitalUnderfunded=           <- empty value: the default is used
```

- **Sections** group the options of one feature. An option only works under its own section: do not move lines from one section to another.
- **Comments** start with a semicolon (`;`). The long explanations in the file are comments: read them, but you do not need to change them.
- **Values** are `true` or `false` (on or off), a number, or a word listed in the comment above the option. Numbers use a dot for decimals (`0.8`, not `0,8`).

### Example 1: switching an option

To make the underfunding notices less intrusive, change the preset:

- Before: `Preset=Urgent`
- After: `Preset=MedHigh`

### Example 2: activating a hidden option

Many options of `[Afterlife]` are written as comments, with their default value, so that you can see them. To use one, delete the semicolon at the start of the line and change the value. To keep deathcare but without the health penalty:

- Before: `;DEATHCARE_EFFECTS=1 ; 0 = uncollected dead do not lower the health of their tract`
- After: `DEATHCARE_EFFECTS=0 ; 0 = uncollected dead do not lower the health of their tract`

Only the first semicolon is removed; the explanation after the value can stay. To go back to the default, put the semicolon back.

## Common mistakes

| Mistake | What happens | How to avoid it |
| --- | --- | --- |
| Editing while the game is running. | Nothing changes. | Close the game first. |
| Editing the copy in Downloads or in the ZIP. | Nothing changes. | Edit the file next to `SC4SIM.dll` in Plugins. |
| The file is saved as `SC4SIM.ini.txt`. | The game no longer finds it and uses the defaults. | In File Explorer turn on *View > File name extensions* and rename it to `SC4SIM.ini`. |
| A typo in a value (`ture`, `Flase`, a missing letter). | The value is ignored and the default is used, without an error. | Copy the value from the comment above the option. |
| Leaving the semicolon in front of an option. | The option is still a comment and the default is used. | The line must start with the option name. |
| Changing the name of an option or of a section. | The option is ignored. | Change only what comes after `=`. |
| Moving or copying `SC4SIM.ini` into a sub-folder. | The game reads only the file next to the DLL. | Keep a single `SC4SIM.ini`, in the top level of Plugins. |
| Overwriting it with the new version when updating. | Your changes are lost. | Keep a copy of your file and copy your changed values into the new one. |

{{< alert context="success" >}}
**Tip.** Before editing, make a copy of the file (for example `SC4SIM - backup.ini`) outside the Plugins folder. If something goes wrong, put the copy back. If you delete `SC4SIM.ini` altogether, SC4SIM simply uses the default of every option.
{{< /alert >}}

## Settings players change most often

| Section and option | Default | What it does |
| --- | --- | --- |
| `[ManufacturingZone]` `Enabled` | `true` | The Manufacturing zone. Read [The Manufacturing zone](/docs/feature-guides/sc4sim/industrial-revolution-mod/#the-manufacturing-zone) before turning it off. |
| `[MixedOccupancy]` `MixedTraffic` | `true` | Trips for the secondary residents and jobs of mixed buildings. Set `false` if traffic misbehaves. |
| `[Afterlife]` `Enabled` | `true` | The Afterlife and deathcare. `;DEATHCARE=1` (remove the `;` and set `0`) keeps the Afterlife without deathcare. |
| `[Afterlife]` `;DEATHCARE_EFFECTS` | `1` | Set `0` if you want deathcare without the health penalty. |
| `[UnderfundedNotices]` `Preset` | `Urgent` | `MedHigh` for fewer pop-up notices. |
| `[GameFixes]` `FundingSliderResetStuck` | `false` | `true` puts sliders stuck at 0% or 120% back to 100% when a city opens (also those you set on purpose). |
| `[SC4PowerPoleCustomization]` `CrossZones` | `true` | Power lines across empty zones and farm fields. |
| `[SC4PowerPoleCustomization]` `DezoneFieldCells` | `true` | `false` keeps farm fields untouched (the line then cannot cross them). |
| `[GraphWindow]` `LegendExtraWidth` | `40` | Extra width of the graph legend, in pixels. |

The full list of sections is in [Configuration reference](/docs/tech-specs/sc4sim/engine-fixes-and-configuration/#configuration-reference) in the Tech Specs.

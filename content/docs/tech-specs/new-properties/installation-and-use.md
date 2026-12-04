---
title : "Installation and Use"
description: "Where to put the CAM Version of New_Properties.xml for PIM-X and iLive Reader, how to rebuild lots, and how to check the file."
lead: "Download the file, put it where your tool reads it, and rebuild the lots you want to update."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 1
draft: false
images: []
url: "docs/tech-specs/new-properties/installation-and-use"
toc: true
---

## Installation

Download `new_properties.xml` (or `tropod_Properties.xml` for the old Reader) from [github.com/CAMTeam/New_Properties.xml](https://github.com/CAMTeam/New_Properties.xml) and put it where your tool reads it, replacing the original file. Keep a copy of the original if you want to go back.

| Tool | File | Folder |
| --- | --- | --- |
| **PIM-X** (new, recommended) | `new_properties.xml` | `%APPDATA%\sc4pimx\` |
| PIM-X (old, being phased out) | `new_properties.xml` | the PIM-X installation folder, usually `C:\Program Files (x86)\SC4PIM` |
| iLive Reader 1.5.4 | `new_properties.xml` | the Reader installation folder, usually `C:\Program Files (x86)\ILives\ILives Reader` |
| iLive Reader 0.9.3 | `tropod_Properties.xml` | the Reader installation folder, usually `C:\Program Files (x86)\ILives\ilive_reader093` |

Restart the tool after replacing the file. The new PIM-X reads the copy in `%APPDATA%\sc4pimx\` before the one bundled in its assets folder, which lacks the SC4SIM generators and properties.

## Using it with PIM-X

- The generators compute the statistics when a lot is **created or rebuilt** in PIM-X: existing lots keep the values they were made with.
- To give existing lots the values of a new version of the file, open them in PIM-X and use **Rebuild Properties**, then replace the lots in your Plugins folder. For buildings already placed in a city, plop them again or let them regrow.
- A building made by another author with another properties file keeps that author's values, even in a game where you use this file: **the model belongs to the building, not to the game.**
- Edit generated values only where the [SC4SIM Tech Specs](/docs/tech-specs/sc4sim/) say so. Every other value is part of the balance.

How PIM-X evaluates a generator (named formulas, inheritance from the parent categories, Python evaluation) is described in [Generation models](/docs/tech-specs/sc4sim/generation-models/#how-pim-x-evaluates-a-generator).

## Checking the file and your buildings

`tools/check_pimx.py` runs the PIM-X generator code itself, without its user interface:

1. it evaluates every generator category of the XML, as PIM-X *Rebuild Properties* does, and reports the categories that fail;
2. with `--package`, it recomputes the building exemplars of an installed SC4SIM package and lists every building whose capacity, plop cost, monthly cost, jobs or coverage radius differ from what the XML gives.

```sh
python tools/check_pimx.py --pimx /path/to/sc4pim-x/src --xml new_properties.xml
python tools/check_pimx.py --pimx /path/to/sc4pim-x/src --xml new_properties.xml \
    --package "Plugins/050-load-first/cam.sc4-system-integration-module.stable.4.0.2.sc4pac" \
    --files CAM_Education_Buildings.dat CAM_Health_Buildings.dat CAM_Police_Fire_Buildings.dat \
            CAM_Power_Garbage_Buildings.dat CAM_Water_Buildings.dat
```

It needs Python 3.10 or later and the [PIM-X sources](https://github.com/caspervg/sc4pim-x); wxPython is not needed. The exit code is 0 when everything matches. The current file evaluates all 992 generators except four placeholders that are not meant to be used (Network Enabling Dummy, Stoplight, RR Crossing, Effect), and an SC4SIM package rebuilt with it reports no differences.

## Contributing

Issues and pull requests are welcome on [github.com/CAMTeam/New_Properties.xml](https://github.com/CAMTeam/New_Properties.xml). For a change to a generator:

- keep the constants of the balance model in the Ploppable category rather than numbers inside single formulas;
- run `tools/check_pimx.py` and include its result in the pull request;
- describe the effect on a few real buildings (before and after) and, if the model changes, update the balance model notes.

---
title : "Source and Build"
description: "The text format of the controller source and how to build the .dat files."
lead: "Each controller is one .dat file, stored as a folder of text exemplars that build back into exactly the released file."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 1
draft: false
images: []
url: "docs/tech-specs/rci-controllers/source-and-build"
toc: true
---

## Repository structure

```text
<dat file name>/
├── Exemplar/
│   ├── <Exemplar Name> (0xGROUP-0xINSTANCE).txt
│   └── <Exemplar Name> (0xGROUP-0xINSTANCE).txt.TGI
└── LTEXT/
    ├── LTEXT (0xGROUP-0xINSTANCE).txt
    └── LTEXT (0xGROUP-0xINSTANCE).txt.TGI
```

| Folder | Package |
| --- | --- |
| `CAM_Controller/` | Colossus Addon Mod - CAM Controller 3.1.1 |
| `CAM_SPAM Controller/` | Colossus Addon Mod - SPAM Controller 3.1.0 |
| `CAM_Vanilla Controller/` | Colossus Addon Mod - Vanilla Controller 3.1.1 |
| `tools/` | `build_dat.py` |

## File format

### Exemplars

Exemplars are stored as SC4 **text exemplars** (`EQZT1###`), the format of Reader and iLive's Reader:

```text
EQZT1###
ParentCohort=Key:{0x00000000,0x00000000,0x00000000}
PropCount=0x00000009
0x00000010:{"Exemplar Type"}=Uint32:0:{0x00000005}
0x00000020:{"Exemplar Name"}=String:1:{"Fire Protection Simulator"}
0x29233E8F:{"FireProtectionSim, Max Allowed Funding"}=Float32:0:{120}
0x29233E98:{"FireProtectionSim, Strike Response Curve"}=Float32:8:{0,100,25,25,50,10,70,0}
```

Each property line follows `0xPROPERTYID:{"Name"}=Type:Reps:{values}`, where `Reps` is `0` for a single value and the number of values for a list.

- Property names come from [New_Properties.xml (CAM Version)](/docs/tech-specs/new-properties/).
- All values are written losslessly: converting a text file back to binary gives exactly the original entry, byte for byte.

### LTEXT

LTEXT entries (localized strings) are stored as UTF-8 text. Each controller has one, `0x2026960B` / `0x4A5CB171` / `0x0A9C5423`, with its name and version.

### TGI files

Next to every entry there is a `.TGI` file with three lines: the **Type**, **Group** and **Instance** of the entry in the `.dat` package.

```text
6534284A
E7E2C2DB
68F5524A
```

## Building a .dat file

### With the build script (recommended)

[`tools/build_dat.py`](https://github.com/CAMTeam/Colossus_Addon_Mod_RCI_Controllers/blob/staging/tools/build_dat.py) assembles the packages from the text sources. It needs only **Python 3.8+** and no extra modules.

```bash
# Build every package into ./build
python tools/build_dat.py

# Build a single .dat
python tools/build_dat.py "CAM_Controller"

# Build a single .dat to a custom path
python tools/build_dat.py "CAM_SPAM Controller" -o "out/CAM_SPAM Controller.dat"
```

By default the output goes to `build/<Folder>/a_CAM/0 CAM Controller/<Folder>.dat`, the same layout as the release archives, so the `a_CAM` folder can be copied straight into Plugins.

The script checks every file while building: a malformed line, a wrong `PropCount`, a value count that does not match `Reps` or a duplicate TGI stops the build with the file name and line number. Packages built from the unmodified sources contain exactly the same entries as the released `.dat` files.

### Manually with Reader

1. Open Reader (or iLive's Reader) and create a new, empty file.
2. Right-click in the entry list and choose **Import File**.
3. Select an entry `.txt` file and give it the Type, Group and Instance of the matching `.TGI` file.
4. Repeat for every entry of the folder.
5. Save the package with the original `.dat` name.

## Contributing

Bug reports and suggestions are welcome through the repository's issues. For changes:

1. Fork the repository and create a branch from `staging`.
2. Edit the text exemplars, keeping the `EQZT1###` format and the matching `.TGI` files.
3. Run `python tools/build_dat.py` to check that everything still builds, and test the result in game.
4. Open a pull request that describes what changes in the simulation and why.

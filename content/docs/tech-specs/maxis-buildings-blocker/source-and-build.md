---
title : "Source and Build"
description: "The text format of the Maxis Buildings Blocker source, how to build the .dat file and how releases are made."
lead: "The .dat file is stored as a folder of text exemplars, and builds back into the released file byte for byte."
date: 2026-12-05T00:00:00+01:00
lastmod: 2026-12-05T00:00:00+01:00
weight: 1
draft: false
images: []
url: "docs/tech-specs/maxis-buildings-blocker/source-and-build"
toc: true
---

## Repository structure

```text
.
├── CAM_Maxis_Buildings_Blocker/        -> 900-overrides/CAM/1 Blocker/CAM_Maxis_Buildings_Blocker.dat
│   ├── Exemplar/                         building and lot exemplars
│   └── dbpf_index.txt                    header dates and entry order of the released .dat
├── package/                            the readme and readme.css, copied unchanged into the release archive
├── tools/
│   ├── build_dat.py                    builds the .dat file
│   └── make_package.py                 assembles the release folder
└── VERSION                             release version (MAJOR.MINOR.PATCH)
```

Entry files are named `<Exemplar Name> (0xGROUP-0xINSTANCE).txt`, with a `.TGI` file next to each one, for example `CV10x24_SmallLibrary_0319 (0x07BDDF1C-0x03190000).txt`.

## File format

The format is the one of the [RCI Controllers source](/docs/tech-specs/rci-controllers/source-and-build/#file-format): exemplars (`EQZT1###`) are text exemplars, one property per line, `0xPROPERTYID:{"Name"}=Type:Reps:{values}`, with property names from [New_Properties.xml (CAM Version)](/docs/tech-specs/new-properties/). The `.TGI` file holds the Type, Group and Instance of the entry, one per line.

```text
EQZT1###
ParentCohort=Key:{0x00000000,0x00000000,0x00000000}
PropCount=0x00000001
0x00000020:{"Exemplar Name"}=String:1:{"RW5x4_Casino_033a-invalidated-for-MZ"}
```

`dbpf_index.txt` holds the `Created` and `Modified` dates of the DBPF header and the order of the 69 entries in the released file (one `TYPE GROUP INSTANCE` per line). The build writes the entries in that order, with those dates; entries that are not listed follow in TGI order.

## Building

`tools/build_dat.py` (Python 3.8+, no extra modules) builds the file into `build/900-overrides/CAM/1 Blocker/`, the layout of the release archive. `tools/make_package.py` builds it and assembles the whole release folder, `release-package/Colossus Addon Mod - Maxis Buildings Blocker (V 1.0.0)/`, with the files of `package/`: the readme and its stylesheet, unchanged.

```bash
python tools/build_dat.py                                # build/900-overrides/...
python tools/build_dat.py "CAM_Maxis_Buildings_Blocker" -o out/CAM_Maxis_Buildings_Blocker.dat
python tools/make_package.py                             # release-package/...
```

Entries are stored uncompressed, like in the released file. From the unmodified sources the build gives `CAM_Maxis_Buildings_Blocker.dat` byte for byte, and the release folder has the same files as the hand-made `V 1.0.0` archive. The build checks every file: a malformed line, a wrong `PropCount`, a value count that does not match `Reps` or a duplicate TGI stops it with the file name and line number.

## Releases

The workflows of the repository run only for `master`, as in the [Ordinances](/docs/tech-specs/ordinances/source-and-build/#releases):

- `build.yml` builds the release folder on every push to `master` and every pull request into `master`, and keeps it as a workflow artifact.
- `release.yml` runs for a `vMAJOR.MINOR.PATCH` tag on a commit of `master`. It checks that the tag matches `VERSION` and the version shown in the release readme, then the reusable workflow of [sc4-dll-actions](https://github.com/memo33/sc4-dll-actions) builds `Colossus_Addon_Mod_-_Maxis_Buildings_Blocker_V_<version>.zip`, attests the zip and the `.dat` file, and leaves them in a draft release. The full version is kept in the names: `1.0.0` gives `V 1.0.0`.
- Publishing the draft starts `sc4pac.yml`, which updates the [sc4pac](https://memo33.github.io/sc4pac/) package once it is set up.

```sh
git checkout master && git merge staging && git push origin master
git tag v1.0.0 && git push origin v1.0.0
```

Anyone can check a download:

```sh
gh attestation verify Colossus_Addon_Mod_-_Maxis_Buildings_Blocker_V_1.0.0.zip \
  --repo CAMTeam/Colossus-Addon-Mod-Maxis-Buildings-Blocker \
  --deny-self-hosted-runners --signer-repo memo33/sc4-dll-actions \
  --signer-digest c7aa3d2d748a9bd52a573a79f1f6ba78dde6f25f
```

## Contributing

1. Fork the repository and create a branch from `staging`.
2. Edit the exemplars, keeping the format and the `.TGI` files. When you add or remove a building, update the table of the release readme, of the README and of this site too.
3. Run `python tools/build_dat.py` and test the result in game.
4. Open a pull request against `staging` that describes what changes in the game and why.

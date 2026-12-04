---
title : "Source and Build"
description: "The text format of the Ordinances source, how to build the .dat files and how releases are made."
lead: "Each .dat file is stored as a folder of text exemplars, cohorts and LTEXT files that build back into the same entries as the released files."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 1
draft: false
images: []
url: "docs/tech-specs/ordinances/source-and-build"
toc: true
---

## Repository structure

```text
.
├── CAM_Ordinance/                         -> a_CAM/CAM_Ordinance.dat
│   ├── Cohort/                              Exemplar Patch cohorts
│   └── Exemplar/                            new ordinances
├── CAM_Maxis_Ordinance_Overhaul_Mod/      -> a_CAM/CAM_Maxis_Ordinance_Overhaul_Mod.dat
│   └── Exemplar/
├── CAM Ordinance Locale/
│   └── CAM_Ordinance_Locale_en/           -> a_CAM/CAM Ordinance Locale/CAM_Ordinance_Locale_en.dat
│       └── LTEXT/
├── package/                               the readme, copied into the release archive
├── tools/
│   ├── build_dat.py                       builds the .dat files
│   └── make_package.py                    assembles the release folder
└── VERSION                                release version (MAJOR.MINOR.PATCH)
```

Entry files are named `<Name> (0xGROUP-0xINSTANCE).txt`, with a `.TGI` file next to each one. The cohorts have no name of their own and are named after the ordinance they patch, for example `Patch - Clean Air (0xB03697D1-0x31E92C55).txt`.

## File format

The format is the one of the [RCI Controllers source](/docs/tech-specs/rci-controllers/source-and-build/#file-format):

- **Exemplars** (`EQZT1###`) and **cohorts** (`CQZT1###`) are text exemplars, one property per line: `0xPROPERTYID:{"Name"}=Type:Reps:{values}`. Property names come from [New_Properties.xml (CAM Version)](/docs/tech-specs/new-properties/). Values are lossless: the text builds back into the original entry, byte for byte.
- **LTEXT** entries are UTF-8 text. Some descriptions use Windows (CRLF) line breaks, which are part of the game data; the repository's `.gitattributes` turns off line-ending conversion so they are kept.
- **TGI files** hold the Type, Group and Instance of the entry, one per line.

```text
CQZT1###
ParentCohort=Key:{0x00000000,0x00000000,0x00000000}
PropCount=0x0000000C
0x0062E78A:{"Exemplar Patch Targets"}=Uint32:2:{0xA9C2C209,0xA2BF1E43}
0x08F79B8E:{"Air Effect"}=Float32:0:{0.8}
0x28EBBC37:{"Enactment Income"}=Sint32:0:{0xFFFFFE0C}
```

## Building

`tools/build_dat.py` (Python 3.8+, no extra modules) builds the three files into `build/a_CAM/`, the layout of the release archive. `tools/make_package.py` builds them and assembles the whole release folder, `release-package/Colossus Addon Mod - Ordinances (V <version>)/`, with the files of `package/`: the readme, a page that opens the [Ordinances guide](/docs/feature-guides/ordinances/) of this site.

```bash
python tools/build_dat.py                  # build/a_CAM/...
python tools/build_dat.py "CAM_Ordinance"  # one .dat
python tools/make_package.py               # release-package/...
```

The build checks every file: a malformed line, a wrong `PropCount`, a value count that does not match `Reps` or a duplicate TGI stops it with the file name and line number. The built files are not compressed and have no directory entry, so they are larger than the released files of version 3.3, which Reader saved compressed; their entries are byte-identical. The released `CAM_Maxis_Ordinance_Overhaul_Mod.dat` 3.3 contained three entries twice (Clean Air, Carpool Incentive, Car Smogging), with identical content: the source stores them once.

## Releases

The workflows of the repository run only for `master`:

- `build.yml` builds the release folder on every push to `master` and every pull request into `master`, and keeps it as a workflow artifact.
- `release.yml` runs for a `vMAJOR.MINOR.PATCH` tag on a commit of `master`. It checks that the tag matches `VERSION` and the version shown in the release readme, then the reusable workflow of [sc4-dll-actions](https://github.com/memo33/sc4-dll-actions) builds `Colossus_Addon_Mod_-_Ordinances_V_<version>.zip`, attests the zip and the three `.dat` files, and leaves them in a draft release. A `.0` patch is left out of the names: `3.3.0` gives `V 3.3`.
- Publishing the draft starts `sc4pac.yml`, which updates the [sc4pac](https://memo33.github.io/sc4pac/) package once it is set up.

```sh
git checkout master && git merge staging && git push origin master
git tag v3.3.1 && git push origin v3.3.1
```

Anyone can check a download:

```sh
gh attestation verify Colossus_Addon_Mod_-_Ordinances_V_3.3.1.zip --repo CAMTeam/Colossus-Addon-Mod-Ordinances \
  --deny-self-hosted-runners --signer-repo memo33/sc4-dll-actions \
  --signer-digest c7aa3d2d748a9bd52a573a79f1f6ba78dde6f25f
```

## Contributing

1. Fork the repository and create a branch from `staging`.
2. Edit the text exemplars and cohorts, keeping the format and the matching `.TGI` files. If you change a cost or an effect, change it in both the Overhaul exemplar and the matching cohort, and update the LTEXT description.
3. Run `python tools/build_dat.py` and test the result in game.
4. Open a pull request against `staging` that describes what changes in the game and why.

Support: [Colossus Addon Mod Ordinances development and support](https://community.simtropolis.com/forums/topic/763850-colossus-addon-mod-ordinances-development-and-support/) (Simtropolis).

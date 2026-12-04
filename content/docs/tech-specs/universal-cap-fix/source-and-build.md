---
title : "Source and Build"
description: "The text format of the Universal CAP Fix source, how to build the .dat files and how releases are made."
lead: "Each .dat file is stored as a folder with one text cohort, and builds back into the released file byte for byte."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 1
draft: false
images: []
url: "docs/tech-specs/universal-cap-fix/source-and-build"
toc: true
---

## Repository structure

```text
.
├── 0 Universal Fixes/
│   ├── CAM_Universal_CAP_Fix_Vanilla/      -> CAM/0 Universal Fixes/CAM_Universal_CAP_Fix_Vanilla.dat
│   │   ├── Cohort/                           Exemplar Patch cohort
│   │   └── DBPF.ini                          header dates of the .dat
│   └── CAM_Universal_CAP_Fix_Radical/      -> CAM/0 Universal Fixes/CAM_Universal_CAP_Fix_Radical.dat
│       ├── Cohort/
│       └── DBPF.ini
├── package/                                the readme, copied into the release archive
├── tools/
│   ├── build_dat.py                        builds the .dat files
│   └── make_package.py                     assembles the release folder
└── VERSION                                 release version (MAJOR.MINOR.PATCH)
```

Entry files are named `<Name> (0xGROUP-0xINSTANCE).txt`, with a `.TGI` file next to each one. The cohort is named after its Exemplar Name: `Patch: Universal CAP` gives `Patch - Universal CAP (0xB03697D1-0x4A1F3CE6).txt`.

## File format

The format is the one of the [RCI Controllers source](/docs/tech-specs/rci-controllers/source-and-build/#file-format): cohorts (`CQZT1###`) are text exemplars, one property per line, `0xPROPERTYID:{"Name"}=Type:Reps:{values}`, with property names from [New_Properties.xml (CAM Version)](/docs/tech-specs/new-properties/). The `.TGI` file holds the Type, Group and Instance of the entry, one per line.

```text
CQZT1###
ParentCohort=Key:{0x00000000,0x00000000,0x00000000}
PropCount=0x00000003
0x00000020:{"Exemplar Name"}=String:1:{"Patch: Universal CAP"}
0x0062E78A:{"Exemplar Patch Targets"}=Uint32:2:{0xE7E2C2DB,0x4A1F3CE6}
0x4A1F38C5:{"Demand: Commercical Cap Relief for Connections"}=Float32:13:{10000,60000,100000,10000,-1000,-1000,20000,80000,80000,80000,10000,50000,100000}
```

`DBPF.ini` is optional: it holds the `created` and `modified` dates (Unix time) of the DBPF header. With it, the build gives the same bytes every time.

## Building

`tools/build_dat.py` (Python 3.8+, no extra modules) builds both files into `build/CAM/0 Universal Fixes/`, the layout of the release archive. `tools/make_package.py` builds them and assembles the whole release folder, `release-package/Colossus Addon Mod - Universal Commercial CAP Fix/`, with the files of `package/`: the readme, a page that opens the [Universal CAP Fix guide](/docs/feature-guides/universal-cap-fix/) of this site.

```bash
python tools/build_dat.py                                                   # build/CAM/...
python tools/build_dat.py "0 Universal Fixes/CAM_Universal_CAP_Fix_Vanilla"  # one .dat
python tools/make_package.py                                                # release-package/...
```

Like the released files, cohorts are QFS-compressed and listed in a Directory (DIR) entry. From the sources of the hand-made archive, the build gave both `.dat` files byte for byte. The build checks every file: a malformed line, a wrong `PropCount`, a value count that does not match `Reps` or a duplicate TGI stops it with the file name and line number.

## Releases

The workflows of the repository run only for `master`, as in the [Ordinances](/docs/tech-specs/ordinances/source-and-build/#releases):

- `build.yml` builds the release folder on every push to `master` and every pull request into `master`, and keeps it as a workflow artifact.
- `release.yml` runs for a `vMAJOR.MINOR.PATCH` tag on a commit of `master`. It checks that the tag matches `VERSION` and the version shown in the release readme, then the reusable workflow of [sc4-dll-actions](https://github.com/memo33/sc4-dll-actions) builds `Colossus_Addon_Mod_-_Universal_Commercial_CAP_Fix.zip`, attests the zip and the two `.dat` files, and leaves them in a draft release. The archive keeps the unversioned names of the hand-made one.
- Publishing the draft starts `sc4pac.yml`, which updates the [sc4pac](https://memo33.github.io/sc4pac/) package once it is set up.

```sh
git checkout master && git merge staging && git push origin master
git tag v2.1.0 && git push origin v2.1.0
```

Anyone can check a download:

```sh
gh attestation verify Colossus_Addon_Mod_-_Universal_Commercial_CAP_Fix.zip \
  --repo CAMTeam/Colossus-Addon-Mod-Universal-Commercial-CAP-Fix \
  --deny-self-hosted-runners --signer-repo memo33/sc4-dll-actions \
  --signer-digest c7aa3d2d748a9bd52a573a79f1f6ba78dde6f25f
```

## Contributing

1. Fork the repository and create a branch from `staging`.
2. Edit the cohort of the variant, keeping the format and the `.TGI` file. If you change a value, update the tables of the README and of this site too.
3. Run `python tools/build_dat.py` and test the result in game.
4. Open a pull request against `staging` that describes what changes in the game and why.

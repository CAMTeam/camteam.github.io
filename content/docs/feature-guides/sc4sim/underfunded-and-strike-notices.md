---
title : "Underfunded and Strike Notices"
description: "The advisor notices that warn you when hospitals, schools, libraries and museums are over capacity, or when public workers strike, and how to choose how loudly they warn you."
lead: "When a hospital has more patients than beds, or a school more pupils than desks, an advisor tells you at once and takes you to the building. SC4SIM lets you choose which of these notices open a window and which stay quietly in the advisor panel."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 8
draft: false
images: []
url: "docs/feature-guides/sc4sim/underfunded-and-strike-notices"
toc: true
---

## What the notices do

In the base game, an overcrowded hospital or school is easy to miss: the warning arrives late, often only in the news ticker, and does not tell you which building is in trouble. CAM includes **Fixed Underfunded Notices**, by CoriBoom, which replace eight advisor notices:

| Notice | When it appears |
| --- | --- |
| Local medical facility underfunded | a clinic or hospital has more patients than it can treat |
| Teachers threaten to strike | a school has more pupils than its capacity |
| Library underfunded | a library has more readers than its capacity |
| Museum underfunded | a museum has more visitors than its capacity |
| Hospital workers strike | health workers walk out |
| Teachers strike | school staff walk out |
| Fire fighters strike | fire fighters walk out |
| Police strike | police officers walk out |

The four underfunded notices fire as soon as a building of that kind has more users than its capacity. Each one links the camera to the building concerned, even while the game is paused, so you can raise its funding or build another one nearby.

The library and museum notices reuse two strike notices that Maxis wrote but never used in the game.

## Pop-up or advisor panel

Every advisor notice has a **priority**. A notice opens a window in the middle of the screen only when its priority reaches the threshold of your difficulty level; otherwise it appears only in the advisor panel and the news ticker.

| Difficulty | Notices that open a window |
| --- | --- |
| Easy | Med-High and above |
| Medium | High and above |
| Hard | Urgent only |

By default all eight notices are **Urgent**, so they open a window on every difficulty level. If you find that too intrusive, SC4SIM offers a calmer preset that keeps the strikes Urgent and lowers the underfunded notices:

| Notice | `Urgent` preset (default) | `MedHigh` preset |
| --- | --- | --- |
| Hospital underfunded | Urgent | Med-High: window on Easy only |
| School underfunded | Urgent | High: window on Easy and Medium |
| Library underfunded | Urgent | Medium: advisor panel only |
| Museum underfunded | Urgent | Medium: advisor panel only |
| The four strikes | Urgent | Urgent |

## Choosing the priorities

Open `SC4SIM.ini` (see [Editing SC4SIM.ini](/docs/reference/sc4sim-ini/)) and find the `[UnderfundedNotices]` section:

```ini
[UnderfundedNotices]
Enabled=true
Preset=Urgent              ; Urgent or MedHigh
HospitalUnderfunded=       ; empty = use the preset
SchoolUnderfunded=
LibraryUnderfunded=
MuseumUnderfunded=
HealthStrike=
SchoolStrike=
FireStrike=
PoliceStrike=
```

- `Preset` sets all eight notices at once.
- Each notice can have its own priority, which wins over the preset: `VeryLow`, `Low`, `MedLow`, `MedMedLow`, `Medium`, `MedHigh`, `High`, `Urgent`, or a number from 0 (never) to 100 (urgent).
- `Enabled=false` leaves the notices with the priorities they had without SC4SIM, all Urgent.

The priorities are applied every time a city opens and are not saved with the city: change the file, reload the city, and the new values apply.

{{< alert context="success" >}}
**A good middle ground.** Many players like `Preset=MedHigh` with `HospitalUnderfunded=Urgent`: a full hospital is always worth a window, while overcrowded libraries and museums can wait for your next look at the advisor panel.
{{< /alert >}}

{{< alert context="warning" >}}
A notice the game had already created before the city finished loading keeps its old priority until it appears again. The setting has not yet been tested in game; if something does not work as described, `SC4SIM.log` lists one line per notice with the priority it received.
{{< /alert >}}

## Related pages

- [Casinos and rewards](/docs/feature-guides/sc4sim/casinos-and-rewards/#advisor-notices): the other advisor changes of SC4SIM.
- [Education](/docs/feature-guides/rci-controllers/education/): school, library and museum capacity and what each building teaches.

Modders: see [Fixed Underfunded Notices](/docs/tech-specs/sc4sim/advisors-rewards-and-advice/#84-fixed-underfunded-notices-fun) in the Tech Specs.

---
title : "Underfunded and Strike Notices"
description: "The advisor notices that warn you when hospitals, schools, libraries and museums are over capacity, or when public workers strike, and how to choose how loudly they warn you."
lead: "When a hospital has more patients than beds, or a school more pupils than desks, an advisor tells you at once, shows you the right building and lets you fix its funding without leaving what you are doing. SC4SIM lets you choose which of these notices open a window and which stay quietly in the advisor panel."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 8
draft: false
images: []
url: "docs/feature-guides/sc4sim/underfunded-and-strike-notices"
toc: true
---

## What changes

In the base game, the "Local Medical Facility Pockets Picked" notice has a bug: its link jumps to the medical facility with the lowest funding, which is usually not the one in trouble. You arrive at a clinic with fewer patients than beds and have to search the city for the real culprit. Libraries and museums have no notice at all: the game never tells you when they are overcrowded.

CAM includes **Fixed Underfunded Notices**, by CoriBoom, which replace eight advisor notices:

| Notice | When it appears |
| --- | --- |
| Local Medical Facility Pockets Picked | a clinic or hospital has more patients than it can treat |
| Teachers threaten to strike | a school has more pupils than its capacity |
| Librarians Fed Up: Books Begone | a library has more readers than its capacity |
| Museum underfunded | a museum has more visitors than its capacity |
| Hospital workers strike | health workers walk out |
| Teachers strike | school staff walk out |
| Fire fighters strike | fire fighters walk out |
| Police strike | police officers walk out |

The four underfunded notices now point to the building that is really over capacity. The library and museum notices reuse two strike notices that Maxis wrote but never finished; libraries and museums still cannot go on strike, but you are warned when they are overcrowded.

{{< img-simple src="news-message.jpg" caption="The medical notice in the advisor panel, with its links." >}}

## The links in each notice

Every notice ends with the same set of links, so you can choose how to deal with the problem:

| Link | What it does |
| --- | --- |
| **Jump to the** (building) | moves the view to the building and selects the Query tool; the game keeps running |
| Same with Pause Toggle | as above, and switches the pause on or off |
| **Adjust Funding without Jumping** | opens the building's Query box where you are: the view, the game speed and the tool in your hand do not change |
| **Jump to and Adjust Funding** | moves the view to the building, selects the Query tool and opens its Query box |
| Same with Pause Toggle | as above, and switches the pause on or off |
| **Adjust Master Budget** | opens the budget window, from which you can open the master budget of that service and check every building |

The last paragraph of each notice reminds you where to click in the budget window: the word Health, Education, Fire Dept. or Police, or the eyeball beside it.

{{< img-simple src="hospital-underfunded.jpg" caption="Adjust Funding without Jumping: the Query box of the clinic opens from the pop-up, wherever you are in the city. Here it shows the problem: 21 patients for a capacity of 19." >}}

{{< alert context="success" >}}
**Adjust Funding without Jumping** is the quickest: raise the funding slider in the Query box and go back to what you were doing. Use **Jump to** when you want to see what has grown around the building: a sudden boom near one school usually overloads its neighbours too.
{{< /alert >}}

{{< alert context="warning" >}}
The Pause Toggle switches the pause: if the game is already paused, it **starts** time again. When the game is paused, use the plain Jump links.
{{< /alert >}}

## The notices

{{< img-simple src="health-strike.jpg" caption="Hospital workers strike." >}}

{{< img-simple src="school-underfunded.jpg" caption="Teachers threaten to strike: a school over capacity." >}}

{{< img-simple src="school-strike.jpg" caption="Teachers strike." >}}

{{< img-simple src="library-underfunded.jpg" caption="Librarians Fed Up: a library with more books loaned out than in its collection." >}}

{{< img-simple src="museum-underfunded.jpg" caption="A museum over capacity." >}}

{{< img-simple src="fire-strike.jpg" caption="Fire fighters strike." >}}

{{< img-simple src="police-strike.jpg" caption="Police strike." >}}

## Pop-up or advisor panel

Every advisor notice has a **priority**. A notice opens a window in the middle of the screen only when its priority reaches the threshold of your difficulty level; otherwise it appears only in the advisor panel and the news ticker.

| Difficulty | Notices that open a window |
| --- | --- |
| Easy | Med-High and above |
| Medium | High and above |
| Hard | Urgent only |

By default all eight notices are **Urgent**, so they open a window on every difficulty level and you can deal with funding as soon as a problem appears, without watching the news ticker. If you find that too intrusive, SC4SIM offers a calmer preset that keeps the strikes Urgent and lowers the underfunded notices:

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

## Things to know

- **Expired notices.** When a notice in the advisor panel expires (its text turns grey), its links stop working. At cheetah speed notices expire quickly.
- **Strikes at cheetah speed** can pop up again every time you close them unless you pause the game. This is how the game handles strikes and cannot be changed.
- **Several strikes of the same kind** lead to one building only, and you will not see a new pop-up for the others for a long time. The underfunded notice of that service still fires for each overcrowded building, so you can find them that way.
- **Private schools** can trigger the school notice, but their funding cannot be changed: build another school nearby to take some of their pupils.
- **Mac version.** The Pause Toggle links do not pause the game in the Mac version of SimCity 4; the other links work.
- A notice the game had already created before the city finished loading keeps its old priority until it appears again.

{{< alert context="warning" >}}
The priority settings of `[UnderfundedNotices]` have not yet been tested in game. If something does not work as described, `SC4SIM.log` lists one line per notice with the priority it received.
{{< /alert >}}

## Related pages

- [Casinos and rewards](/docs/feature-guides/sc4sim/casinos-and-rewards/#advisor-notices): the other advisor changes of SC4SIM.
- [Education](/docs/feature-guides/rci-controllers/education/): school, library and museum capacity and what each building teaches.

Modders: see [Fixed Underfunded Notices](/docs/tech-specs/sc4sim/advisors-rewards-and-advice/#84-fixed-underfunded-notices-fun) in the Tech Specs.

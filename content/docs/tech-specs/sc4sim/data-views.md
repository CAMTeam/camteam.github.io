---
title : "Data Views"
description: "Data View Button Cell, adding a data view, the views in use and CAM_DataView.dat."
lead: "The Data Views panel is provided by SC4DataViewExtensions (dependency, files SC4DataViewExtensions.dll, ExtendedDataViewUI.dat, DataViews.dat). It uses the same principle as the Graphs window."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 11
draft: false
images: []
url: "docs/tech-specs/sc4sim/data-views"
toc: true
---

Version 1.1 places only the buttons that exist in its UI; the version of pull request #1 also creates the buttons of data views added by other plugins, as SC4SIM does for graphs.

## 11.1 Data View Button Cell

| Property | ID | Type | Meaning |
| --- | --- | --- | --- |
| Data View Button Cell | `0x5C4DF150` | Uint32 x 2 | Column (0 - 3) and row (0 - 63) of the button in the Data Views panel. Rows 0 - 3 are page 1 (the Maxis layout), 4 - 7 page 2, and so on. |

- A data view exemplar is `0x6534284A` / `0x690F693F` / `0x4A0B6800` + view mode. The view mode of a data view is its instance minus `0x4A0B6800`.
- Maxis data views use the Maxis buttons `0x5002` - `0x5011`, whose IDs never change. Every other data view uses the button `0x5200` + view mode; clicking it selects that view mode.
- **Buttons created at run time.** When a data view has a cell but its button is not in the panel UI (`0x00000000` / `0x96A006B0` / `0x2BC9060F`), the DLL creates it from the button template UI `0x00000000` / `0x96A006B0` / `0x5C4DF300` (a copy of the Maxis Fire Hazard button, ID `0x5C4DF301`), gives it the ID `0x5200` + view mode and the map view as notification target, like the buttons of the UI, so a click selects the view mode. Version 1.1 instead logs the data view as missing its button.
- **Caption of a created button.** LTEXT `0x2026960B` / `0x6A554AFD` / `0x5C4DF200` + view mode when it exists (this is the one fixed key a plugin uses in the `0x5C4DF2xx` range), otherwise the exemplar name without the prefix `DataView: `, otherwise `Data View 0xNN`.
- A cell outside the grid or already taken moves the button to the next free cell. A custom button whose data view has no cell is hidden. A Maxis button whose data view lost the property stays on page 1.
- Row 0 of the panel (All Off and the page controls `0x5C4DF1F0` - `0x5C4DF1F2`) is not part of the cell grid.

## 11.2 Example: a data view exemplar

The Deathcare data view of `CAM_DataView.dat` (view mode `0xC0`):

```text
Exemplar 0x6534284A / 0x690F693F / 0x4A0B68C0      ; 0x4A0B6800 + view mode 0xC0
0x00000010 Exemplar Type          = 0x00000023
0x00000020 Exemplar Name          = DataView: Deathcare
0x4A0B47E5 DataView: Data source  = 14             ; transient aura grid
0x4A0B47E3 DataView: View level   = 0
0x4A0B47E2 DataView: Hide zones   = false
0x4A0B47E7 DataView: Interpolate  = true
0x4A0B47EC DataView: Maximum scale = 100
0x4A0B47E4 DataView: Color ramp   = 0,0xB0300040, 68,0xB0400050, 88,0xA0703090,
                                    108,0x80A070C0, 127,0x50C0A0D0,
                                    128,0x00FFFFFF, 255,0x00FFFFFF
0x4A0B47F4 DataView: Legends Header = 0x5C4DDA01   ; "Uncollected Dead"
0x4A0B47F2 DataView: Legends Color = 0xB0400050, 0xA0703090, 0x80A070C0, 0x50C0A0D0, 0x99CCCCCC
0x4A0B47F3 DataView: Legends GUIDS = 0x5C4DDA02, 0x5C4DDA03, 0x5C4DDA04, 0x5C4DDA05, 0x5C4DDA06
0x5C4DF150 Data View Button Cell  = 3, 7           ; column 3, row 7 = page 2, last row
```

- **Instance and button.** The instance minus `0x4A0B6800` gives the view mode `0xC0`; the button that selects it is `0x5200` + `0xC0` = `0x52C0`, which the DLL creates when the panel UI does not have it.
- **Colour ramp.** Pairs of grid value and colour (alpha, red, green, blue). The transient aura grid goes from 0 to 255 with 128 as zero: values 0 - 127 are the negative side, where the uncollected dead are written, from dark purple (worst) to light blue. From 128 up the colour is fully transparent (alpha 0), so areas without uncollected dead show the normal city.
- **Legend.** Five colours and five LTEXT GUIDs, read in parallel; the colours repeat the steps of the ramp so that the legend matches the map. The header and the entries are LTEXT of group `0x6A231EAA`.
- **Cell.** 4 rows per page: row 7 is the last row of page 2, column 3.

## 11.3 Worked example: creating a new data view

A plugin author wants a **Land Value Bands** data view: the land value map of the game (data source 2) in five clear bands instead of the Maxis gradient, with its own legend and button.

### Step 1 - choose the identifiers

| Item | Value | Why |
| --- | --- | --- |
| View mode | `0x60` | Not used by the game (`0x01` - `0x55`), by SC4DataViewExtensions or by SC4SIM (`0xC0`). |
| Exemplar | `0x6534284A` / `0x690F693F` / `0x4A0B6860` | `0x4A0B6800` + view mode. |
| Button | `0x5260` | `0x5200` + view mode: created by the DLL, nothing to add to the UI. |
| Cell | 1, 4 | Column 1, row 4 = page 2, first row: free (see the [table below](#114-data-views-in-use)). |
| Caption | `0x6A554AFD` / `0x5C4DF260` | Fixed key `0x5C4DF200` + view mode read by the DLL. |
| Legend texts | `0xA1B20101` - `0xA1B20106` | LTEXT of group `0x6A231EAA` from the author's own block. |

### Step 2 - write the exemplar

```text
Exemplar 0x6534284A / 0x690F693F / 0x4A0B6860      ; 0x4A0B6800 + view mode 0x60
0x00000010 Exemplar Type          = 0x00000023
0x00000020 Exemplar Name          = DataView: Land Value Bands
0x4A0B47E5 DataView: Data source  = 2              ; land value grid, as the Maxis Land value view
0x4A0B47E3 DataView: View level   = 0
0x4A0B47E2 DataView: Hide zones   = false
0x4A0B47E7 DataView: Interpolate  = false          ; hard steps between the bands
0x4A0B47EC DataView: Maximum scale = 100
0x4A0B47E4 DataView: Color ramp   = 0,0x00000000, 1,0x99D73027, 51,0x99FC8D59,
                                    102,0x99FFFFBF, 153,0x9991CF60, 204,0x991A9850
0x4A0B47F4 DataView: Legends Header = 0xA1B20101   ; "Land Value"
0x4A0B47F2 DataView: Legends Color = 0x991A9850, 0x9991CF60, 0x99FFFFBF, 0x99FC8D59, 0x99D73027
0x4A0B47F3 DataView: Legends GUIDS = 0xA1B20102, 0xA1B20103, 0xA1B20104, 0xA1B20105, 0xA1B20106
0x5C4DF150 Data View Button Cell  = 1, 4           ; page 2, column 1, first row
```

### Step 3 - write the texts

```text
LTEXT 0x2026960B / 0x6A554AFD / 0x5C4DF260 = "Land Value Bands"   ; button caption
LTEXT 0x2026960B / 0x6A231EAA / 0xA1B20101 = "Land Value"         ; legend header
LTEXT 0x2026960B / 0x6A231EAA / 0xA1B20102 = "Very high"
LTEXT 0x2026960B / 0x6A231EAA / 0xA1B20103 = "High"
LTEXT 0x2026960B / 0x6A231EAA / 0xA1B20104 = "Medium"
LTEXT 0x2026960B / 0x6A231EAA / 0xA1B20105 = "Low"
LTEXT 0x2026960B / 0x6A231EAA / 0xA1B20106 = "Very low"
```

### Step 4 - install and check

- **Ramp and legend.** The ramp is a list of (grid value, ARGB colour) pairs. Value 0 (no land value) is fully transparent; each band starts at its value and, with Interpolate off, keeps its colour up to the next one. The legend lists the same five colours from the top band down, read in parallel with its texts. A colour with alpha `0x00` is invisible: this is why the Maxis Flammability data view shows nothing.
- Put the DAT in any plugin folder. Open the Data Views panel, page 2: the button is in column 1, first row; clicking it shows the map and the legend.
- `SC4DataViewExtensions.log`: `Data Views panel: ... buttons placed (1 created at run time, ...)`. With 1.1 the log reports the button as missing instead.

## 11.4 Data views in use

| View mode | Data view | Cell | Source |
| --- | --- | --- | --- |
| `0x0C`, `0x0D`, `0x0E` | Park Aura, Landmark Aura, Transient Aura | (3,4), (3,5), (3,6) | SC4DataViewExtensions |
| `0x1D` | Moisture | (0,4) | SC4DataViewExtensions |
| `0x14` - `0x17` | Residential, Commercial Service, Commercial Office, Industrial Desirability, with legend | (2,4) - (2,7) | SC4DataViewExtensions |
| `0x04`, `0x06` | Crime Map, Flammability (Maxis): no button | - | removed (see below) |
| `0xC0` | Deathcare (uncollected dead, transient aura grid, negative side) | (3,7) | `CAM_DataView.dat` |

- Free cells on page 2: column 0 rows 5 - 7 and column 1 rows 4 - 7. Columns 2 and 3 are full.
- **Crime Map and Flammability have no button.** They read the same grids as the Crime and Fire Hazard buttons (data sources 4 and 6), have no legend, and the ramp of Flammability is fully transparent (alpha `0x00`): they were Maxis leftovers. Their exemplars stay, without Data View Button Cell, so a plugin that wants one of them back must give it a cell and a legend.
- **Zone desirability legends.** The four zone desirability data views had no legend in the game. They now use the legend of the Maxis desirability sub views (same colour ramp, "Low Desirability" to "High Desirability" from `SimCityLocale.dat`) with their own headers: Residential (All Wealth), Commercial Service (All Wealth), Commercial Office (All Wealth), Industrial (All Types), LTEXT `0x6A231EAA` / `0x5C4DF160` - `0x5C4DF163`.

## 11.5 CAM_DataView.dat

SC4SIM ships `a_CAM/1 CAM Core/CAM_DataView.dat`, built from the dependency's files by `tools/data-view/make_cam_data_view.py`. It holds:

- the Deathcare data view (view mode `0xC0`, legend "Uncollected Dead") and its run-time caption `0x6A554AFD` / `0x5C4DF2C0` "Deathcare";
- a copy of every data view of `DataViews.dat` with its cell and legend texts (zone desirability legends included; no cell for Crime Map and Flammability);
- a copy of the panel UI with the Deathcare button `0x52C0`, for SC4DataViewExtensions 1.1, with the page arrow images and button captions;
- the button template UI `0x5C4DF300`, so that a button created at run time works even with an older `ExtendedDataViewUI.dat`.

A plugin that adds a data view needs only its exemplar with Data View Button Cell, a free view mode, its legend texts and the caption `0x5C4DF200` + view mode ([worked example](#113-worked-example-creating-a-new-data-view)); no UI file.

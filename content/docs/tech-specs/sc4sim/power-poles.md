---
title : "Power Poles"
description: "Pole prop exemplar properties, pole styles and real examples."
lead: "A port of caspervg's custom power lines (sc4-render-services). Props without the properties below render as in the base game."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 12
draft: false
images: []
url: "docs/tech-specs/sc4sim/power-poles"
toc: true
---

## 12.1 Pole prop exemplar properties

| ID | Property | Type | Meaning |
| --- | --- | --- | --- |
| `0xB22A0000` - `0003` | Wire Attach Points Direction 0 - 3 | Float32 array | Repeated model-local X, Y, Z triples; the wire count is the array length / 3 (at most `MaxPointsPerDirection`, default 8, maximum 15). |
| `0xB22A0004` | Wire Width Scale | Float32 | 1 = vanilla, 0 hides the wires. |
| `0xB22A0005` | Wire Sag Scale | Float32 | 1 = vanilla, 0 = straight. |
| `0xB22A0006` | Wire Maximum Sag | Float32 | Caps the sag, in metres. |
| `0xB22A0007` - `0009` | Per-wire width scales, sag scales, maximum sags | Float32 array | Optional per-wire overrides of the three values above. |
| `0xB22A000A` | Foundation Half Extent | Float32 | 5.0 = vanilla; 0 hides the pad; at most 50. |
| `0xB22A000B`, `000C` | Foundation Floor / Wall Texture ID | Uint32 | Vanilla `0x0912220E` / `0x08080004`. |
| `0xB22A000E` | Invert Model Quarter Turn | Bool | Swaps the unrotated and quarter-turned models. |
| `0xB22A000F` | Wire Texture ID | Uint32 | Vanilla `0xAA9DA78E`. |
| `0xB22A0010` | Water Wire (buoy) Texture ID | Uint32 | Vanilla `0xC9AF0FCD`. |
| `0xB22A0011` | Foundation Follow Span | Bool | Rotates the pad to follow the span. |
| `0xB22A0012`, `0013` | Water Buoy Size Scale / Point Count | Float32 / Uint32 | Buoy size; points per water strand (2 - 17). |

Keep the wire order identical across a pole family: wire 0 of one pole connects to wire 0 of the next.

## 12.2 Pole styles in a DAT

A style is an exemplar of type `0x6534284A`, group `0x5C4DB000`, any instance. Styles are read when the first city opens and cycled with Tab / Shift+Tab while the power line tool is active.

| Property | ID | Type | Meaning |
| --- | --- | --- | --- |
| Exemplar Name | `0x00000020` | String | Style name, written to the log. |
| Regular Poles | `0x5C4DB001` | Uint32 x 16 | Pole instance per direction mask: None, X, DP, X+DP, Z, X+Z, DP+Z, X+DP+Z, DN, X+DN, DP+DN, X+DP+DN, Z+DN, X+Z+DN, DP+Z+DN, X+DP+Z+DN. 0 = vanilla. |
| FAR Poles | `0x5C4DB002` | Uint32 x 16 | FAR-1.5, FAR-2, FAR-3, FAR-6, each XP, XN, ZP, ZN. |
| Inter-Pole Distance | `0x5C4DB003` | Uint32 | Maximum cells between poles, 1 - 50 (vanilla 10). |
| Order | `0x5C4DB004` | Uint32 | Position in the Tab cycle. |
| FAR Default | `0x5C4DB005` | Bool | The style-independent FAR fallback, not a cyclable style. |

A `[PowerPoles.<Name>]` section of `SC4SIM.ini` with the same name replaces the exemplar style. `tools/pole-styles/make_pole_styles.py` builds style DATs from the INI syntax.

## 12.3 Examples

The examples below are the real exemplars of the two pole families that SC4SIM ships (`CAM_PowerPoles.dat`, models by Metarvo, and `CAM_PowerPoleStyles.dat`). Values are shown as Reader displays them; comments after `;` are explanations, not part of the exemplar.

### Example 1: wooden H-frame pole, straight (5 wires)

```text
Exemplar 0x6534284A / 0x088E1962 / 0x09110205      ; group of the power pole props
0x00000010 Exemplar Type        = 0x0000000C       ; PowerLine
0x00000020 Exemplar Name        = MetarvoP3_WoodHFrame_Straight
0x27812821 Resource Key Type 1  = 0x5AD0E817, 0x046BE7EF, 0x00030000   ; S3D model
0x09132DE8 Power pole monthly upkeep = 1
0xA9132EF9 Power line monthly upkeep = 0.1
0xB22A0000 Wire Attach Points Dir 0 = 0,35.8,-3.3,  0,35.8,3.3,  0,27.6,-6.7,
                                      0,27.6,0,     0,27.6,6.7
0xB22A0001 Wire Attach Points Dir 1 = -2.333,35.8,2.333,  2.333,35.8,-2.333,  -4.738,27.6,4.738,
                                      0,27.6,0,           4.738,27.6,-4.738
0xB22A0002 Wire Attach Points Dir 2 = -3.3,35.8,0,  3.3,35.8,0,  -6.7,27.6,0,
                                      0,27.6,0,     6.7,27.6,0
0xB22A0003 Wire Attach Points Dir 3 = -2.333,35.8,-2.333, 2.333,35.8,2.333,  -4.738,27.6,-4.738,
                                      0,27.6,0,           4.738,27.6,4.738
0xB22A0004 Wire Width Scale      = 0.5             ; half the vanilla width
0xB22A0005 Wire Sag Scale        = 1.0             ; vanilla sag curve
0xB22A0006 Wire Maximum Sag      = 10.0            ; metres
0xB22A000A Foundation Half Extent = 0.0            ; no concrete pad under the pole
0xB22A0012 Water Buoy Size Scale  = 1.0
0xB22A0013 Water Buoy Point Count = 7              ; 6 buoys per water span
```

- **Five wires.** Each direction array has 15 values, so 15 / 3 = 5 wires. The order is the same in the four directions (two upper conductors at 35.8 m, then three lower ones at 27.6 m), so wire 0 of one pole always connects to wire 0 of the next.
- **Directions.** In direction 0 every point has X = 0: the crossarm lies along Z and the line runs along X. Direction 2 is the same crossarm turned by 90 degrees (Z = 0). Directions 1 and 3 are the two diagonals: 2.333 = 3.3 / √2 and 4.738 = 6.7 / √2, so the arm keeps its length at 45 degrees.
- **Coordinates** are model-local metres: X and Z horizontal, Y up from the base of the model.
- **Foundation 0** hides the pad completely and needs no texture: the right choice for poles standing on grass. A custom pad texture must exist as FSH `0x7AB50E44` / `0x1ABE787D` / texture ID, otherwise the vanilla texture is kept and a warning is logged.
- **Buoys.** With 7 points per water strand the game draws 7 - 1 = 6 balls, evenly spaced inside the span (vanilla: 3 points, 2 balls).

### Example 2: steel tower with shield wires (8 wires, per-wire width)

```text
Exemplar 0x6534284A / 0x088E1962 / 0x09120205
0x00000020 Exemplar Name        = MetarvoP3_TexasSteelV_Straight
0xB22A0000 Wire Attach Points Dir 0 = 0,48.6,-5.2,  0,38.3,-7.8,  0,28.1,-11.2,  0,28.1,-4.5,
                                      0,28.1,4.5,   0,28.1,11.2,  0,38.3,7.8,    0,48.6,5.2
           ...                                     ; directions 1 - 3 follow the same order
0xB22A0004 Wire Width Scale     = 0.5
0xB22A0007 Per-wire Width Scales = 0.55, 1, 1, 1, 1, 1, 1, 0.55
```

- **24 values per direction = 8 wires.** Wires 0 and 7 are at the top of the tower (48.6 m): they are the shield (ground) wires.
- The per-wire array multiplies the family value for each wire: the shield wires are drawn at 0.55 of the width, the six conductors at full width. A shorter array would leave the remaining wires at the family value.

### Example 3: a pole style

```text
Exemplar 0x6534284A / 0x5C4DB000 / 0x5C4DB101      ; style group, free instance
0x00000020 Exemplar Name  = P3Wood
0x5C4DB004 Order          = 10                     ; position in the Tab cycle
0x5C4DB001 Regular Poles  = 0x09110205, 0x09110205, 0x09110405, 0x09110205,   ; None X DP X+DP
                            0x09110205, 0x09110205, 0x09110205, 0x09110205,   ; Z X+Z DP+Z X+DP+Z
                            0x09110405, 0x09110205, 0x09110405, 0x09110205,   ; DN X+DN DP+DN X+DP+DN
                            0x09110205, 0x09110205, 0x09110205, 0x09110205    ; Z+DN ... X+DP+Z+DN
0x5C4DB002 FAR Poles      = 0x09130337, 0x09130338, 0x09130338, 0x09130337,   ; FAR-1.5 XP XN ZP ZN
                            0x09130266, 0x09130267, 0x09130267, 0x09130266,   ; FAR-2
                            0x09130184, 0x09130185, 0x09130185, 0x09130184,   ; FAR-3
                            0x09130095, 0x09130096, 0x09130096, 0x09130095    ; FAR-6
```

- Every value is the instance of a pole prop exemplar of group `0x088E1962`. The straight model `0x09110205` is used wherever the line is straight or orthogonal; the diagonal model `0x09110405` where the only connections are diagonal (DP, DN, DP+DN).
- A value of 0 keeps the vanilla pole for that mask, so a style may define only the masks it needs.
- FAR poles come in pairs: XP and ZN share one model, XN and ZP the mirrored one.
- The style needs no INI entry: it is read when the first city opens. In game, select the power line tool and press Tab until `SC4SIM.log` reports "P3Wood".

The same style written as an `SC4SIM.ini` section (the source of the exemplar above, converted by `tools/pole-styles/make_pole_styles.py`):

```ini
[PowerPoles.P3Wood]
Instance=0x5C4DB101
Order=10
REG.None=0x09110205
REG.DP=0x09110405
REG.DN=0x09110405
REG.DP+DN=0x09110405
REG.X=0x09110205          ; ... one key per mask; missing keys keep the vanilla pole
FAR-1.5.XP=0x09130337
FAR-1.5.ZN=0x09130337
FAR-1.5.XN=0x09130338
FAR-1.5.ZP=0x09130338
InterPoleDistance=10      ; optional: cells between poles while the style is active (1 - 50)
```

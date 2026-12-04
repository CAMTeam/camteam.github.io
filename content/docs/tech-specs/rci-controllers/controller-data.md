---
title : "Controller Data"
description: "The exemplars of the RCI controllers, and every value that differs between CAM, CAM-SPAM and CAM-Vanilla."
lead: "What the 203 exemplars of a controller are, and where the three controllers differ."
date: 2026-12-04T00:00:00+01:00
lastmod: 2026-12-04T00:00:00+01:00
weight: 2
draft: false
images: []
url: "docs/tech-specs/rci-controllers/controller-data"
toc: true
---

All exemplars are of type `0x6534284A`. Values on this page were read from the text sources of the three controllers (CAM 3.1.1, CAM-SPAM 3.1.0, CAM-Vanilla 3.1.1).

## Exemplar groups

| Group | Exemplars | What they hold |
| --- | --- | --- |
| `0x67CD5FA1` | 12 developers (R$ ... I-HT, instance = the RCI type: `0x1010`, `0x1020`, `0x1030`, `0x3110` ... `0x4400`) and the Parks Manager | Target zone, wealth, purpose; land value, park, proximity, traffic, trip length, school, hospital, crime, pollution, slope, landmark and transient aura effects; **Desirability Threshold Decline / Growth**, Baseline Desirability; **Stage Count** and **Stage N vs. Size** curves; **Power / Water Supply, Park and Fire Coverage Caps**. |
| `0xC7BB4816` | Demand sources (instances `0x0000xxxx` city, `0x0001xxxx` regional, `0x0002xxxx` totals) | **Minimum / Maximum Value** (the demand range), Initial Demand, **Satisfies**, **Contributes**, **Drives** (census and workforce), **Sums**, Region Use. |
| `0xE7E2C2DB` | 15 simulators | Aura, Budget Tuning Parameters, Building Development, Crime, Demand Simulator, Fire Protection, Flammability, Land Value, Main Simulator, Nation, Ordinance, Police, Residential simulator, Utilities, Zone Manager. |

### How the RCI tables are stored

| Table | Where | Example |
| --- | --- | --- |
| Stage versus size | Developer, `Stage N vs. Size` (`0x87CD6361` + N − 1): pairs of regional capacity and share (%) of new buildings that take stage N. The stage appears at the second capacity of its curve. | R$ stage 2: `1999,0, 2000,5, 2614,18.1, ...` |
| Stage caps | Developer, `0x87CD6370` Water Supply Cap, `0x87CD6371` Fire Coverage Cap, `0x87CD6372` Park Cap, `0x87CD6373` Power Supply Cap: the highest stage that grows without the amenity (16 = never capped with 15 stages). | R$: water 3, fire 16, park 12, power 0 |
| Desirability | Developer, `0x87CD6354` Decline, `0x87CD6355` Growth | CO$$: 50 / 90 |
| Demand range | Demand source, `0x47BB3F10` Minimum Value, `0x47BB3F11` Maximum Value | Residential $: -10,000 / 54,000 |
| Census drives | `<type> Census` (`0xC7BB4816` / `0x0000xxx1`), `0x47BB3F30` Drives: pairs of target and percentage. Targets `0x2010`, `0x2020`, `0x2030` are the R$, R$$, R$$$ job sources; `0x3Bx0` and `0x4x00` are caps. | CS$ Census: `0x2010,94, 0x2020,4, 0x2030,2` |
| Workforce drives | `Total WF<wealth>EQ<n>` (`0xC7BB4816` / `0x00022xxn`), Drives: pairs of occupation total (`0x23110` CS$ ... `0x24400` I-HT) and percentage. EQ1 = education 0 - 50, EQ2 = 50 - 100, EQ3 = 100 - 150, EQ4 = 150 - 200. | Total WF$$$EQ1: CO$$ 55, CO$$$ 20, I-R 65, ... |

## Developers compared

Caps are power / water / park / fire; desirability is decline / growth.

| Type | CAM | CAM-SPAM | CAM-Vanilla |
| --- | --- | --- | --- |
| R$ | 15 stages; caps 0 / 3 / 12 / 16; desirability 50 / 50 | 8 stages; caps 0 / 3 / 9 / 9; desirability 50 / 50 | 8 stages; caps 0 / 3 / 9 / 9; desirability 50 / 50 |
| R$$ | 15 stages; caps 0 / 3 / 9 / 12; desirability 50 / 90 | 8 stages; caps 0 / 3 / 9 / 9; desirability 50 / 50 | 8 stages; caps 0 / 3 / 9 / 9; desirability 50 / 50 |
| R$$$ | 15 stages; caps 0 / 0 / 3 / 9; desirability 50 / 120 | 8 stages; caps 0 / 0 / 3 / 9; desirability 50 / 50 | 8 stages; caps 0 / 0 / 3 / 9; desirability 50 / 50 |
| CS$ | 15 stages; caps 0 / 3 / 16 / 16; desirability 50 / 50 | 8 stages; caps 0 / 3 / 9 / 9; desirability 50 / 50 | 8 stages; caps 0 / 3 / 9 / 9; desirability 50 / 50 |
| CS$$ | 15 stages; caps 0 / 3 / 12 / 16; desirability 50 / 90 | 8 stages; caps 0 / 3 / 9 / 9; desirability 50 / 50 | 8 stages; caps 0 / 3 / 9 / 9; desirability 50 / 50 |
| CS$$$ | 15 stages; caps 0 / 0 / 9 / 12; desirability 50 / 120 | 8 stages; caps 0 / 0 / 9 / 9; desirability 50 / 50 | 8 stages; caps 0 / 0 / 9 / 9; desirability 50 / 50 |
| CO$$ | 15 stages; caps 0 / 3 / 12 / 16; desirability 50 / 90 | 8 stages; caps 0 / 3 / 9 / 9; desirability 50 / 50 | 8 stages; caps 0 / 3 / 9 / 9; desirability 50 / 50 |
| CO$$$ | 15 stages; caps 0 / 0 / 9 / 12; desirability 50 / 120 | 8 stages; caps 0 / 0 / 9 / 9; desirability 50 / 50 | 8 stages; caps 0 / 0 / 9 / 9; desirability 50 / 50 |
| I-R | 10 stages; caps 0 / 2 / 5 / 4; desirability 35 / 50 | 5 stages; caps 2 / 3 / 9 / 9; desirability 18 / 18 | 3 stages; caps 0 / 3 / 9 / 9; desirability 50 / 50 |
| I-D | 10 stages; caps 0 / 1 / 16 / 5; desirability 50 / 50 | 3 stages; caps 0 / 1 / 9 / 9; desirability 50 / 50 | 3 stages; caps 0 / 1 / 9 / 9; desirability 50 / 50 |
| I-M | 10 stages; caps 0 / 1 / 16 / 5; desirability 50 / 50 | 3 stages; caps 0 / 1 / 9 / 9; desirability 50 / 50 | 3 stages; caps 0 / 1 / 9 / 9; desirability 50 / 50 |
| I-HT | 10 stages; caps 0 / 0 / 6 / 3; desirability 50 / 90 | 3 stages; caps 0 / 0 / 9 / 9; desirability 50 / 50 | 3 stages; caps 0 / 0 / 9 / 9; desirability 50 / 50 |

## Demand ranges compared

| Demand source | CAM | CAM-SPAM | CAM-Vanilla |
| --- | --- | --- | --- |
| Commercial | -50,000 to 270,000 | -30,000 to 30,000 | -30,000 to 30,000 |
| Commercial Office | -20,000 to 108,000 | -12,000 to 12,000 | -12,000 to 12,000 |
| Commercial Office $$ | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Commercial Office $$$ | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Commercial Services | -30,000 to 162,000 | -18,000 to 18,000 | -18,000 to 18,000 |
| Commercial Services $ | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Commercial Services $$ | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Commercial Services $$$ | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Industrial | -40,000 to 216,000 | -24,000 to 24,000 | -24,000 to 24,000 |
| Industrial Dirty | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Industrial High Tech | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Industrial Manufacturing | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Industrial Resource | -10,000 to 54,000 | none | -6,000 to 6,000 |
| Jobs | -18,000 to 72,000 | -18,000 to 18,000 | -18,000 to 18,000 |
| Residential | -30,000 to 162,000 | -18,000 to 18,000 | -18,000 to 18,000 |
| Residential $ | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Residential $$ | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Residential $$$ | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Total Co | -20,000 to 108,000 | -18,000 to 18,000 | -18,000 to 18,000 |
| Total Co$$ | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Total Co$$$ | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Total Commercial | -50,000 to 270,000 | -30,000 to 30,000 | -30,000 to 30,000 |
| Total Cs | -30,000 to 162,000 | -18,000 to 18,000 | -18,000 to 18,000 |
| Total Cs$ | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Total Cs$$ | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Total Cs$$$ | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Total I-D | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Total I-HT | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Total I-M | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Total I-R | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Total Industrial | -40,000 to 2,160,000 | -24,000 to 24,000 | -24,000 to 24,000 |
| Total Jobs | -18,000 to 72,000 | -18,000 to 18,000 | -18,000 to 18,000 |
| Total R$ | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Total R$$ | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Total R$$$ | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Total Residential | -30,000 to 162,000 | -18,000 to 18,000 | -18,000 to 18,000 |
| Regional Co | -20,000 to 108,000 | -18,000 to 18,000 | -18,000 to 18,000 |
| Regional Co$$ | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Regional Co$$$ | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Regional Commercial | -50,000 to 270,000 | -30,000 to 30,000 | -30,000 to 30,000 |
| Regional Cs | -30,000 to 162,000 | -18,000 to 18,000 | -18,000 to 18,000 |
| Regional Cs$ | -6,000 to -10,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Regional Cs$$ | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Regional Cs$$$ | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Regional I-D | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Regional I-HT | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Regional I-M | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Regional I-R | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Regional Industrial | -40,000 to 2,160,000 | -24,000 to 24,000 | -24,000 to 24,000 |
| Regional Jobs | -18,000 to 72,000 | -18,000 to 18,000 | -18,000 to 18,000 |
| Regional R$ | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Regional R$$ | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Regional R$$$ | -10,000 to 54,000 | -6,000 to 6,000 | -6,000 to 6,000 |
| Regional Residential | -30,000 to 162,000 | -18,000 to 18,000 | -18,000 to 18,000 |

## Simulators compared

Identical in the three controllers: Aura, Crime, Fire Protection, Flammability, Land Value, Main Simulator, Nation, Ordinance, Police, Utilities, Zone Manager, Parks Manager, the amenities, connections and neighbour deals settings, and every workforce, jobs and census total. Residential simulator: see the files.

| Exemplar | Property | CAM | CAM-SPAM and CAM-Vanilla |
| --- | --- | --- | --- |
| Budget Tuning Parameters | Budget: Initial Tax Rate | 9, 8.5, 8 | 9, 9, 9 |
| | Budget: Difficulty Tax Multiplier | 1.2, 1.0, 0.8 | 1.2, 1.1, 1.0 |
| | TaxRateOccWeight R$, R$$, R$$$ | 0.9 | 1.0 |
| | TaxRateOccWeight I Dirty, I Manufacturing, I High Tech | 1.2 | 1.0 |
| Building Development | Construction Resources Min/Max | 8,192 / 54,576 | 8,192 / 20,480 |
| Demand Simulator | Demand: Neutral Tax Rate vs. Population | 9 at 0, 8.69 at 150,000, 8.4 at 300,000, ... (falls with population) | 9 at 0, 8.9 at 150,000, 8.9 at 300,000, ... |
| | Demand: Tax Modifier vs. Rate Variance | 11-point curve, from +1 at 0 to −5 at 5 and 20 | 0.2, 0.3, 1.0, 0.0, 5.0, −3.5 |
| | Demand: Commercial Cap Relief for Connections | first value 100,000 | first value 10,000 |
| I-R Cap | Initial Supply | 14,000 | 30,000 |

The CAM Controller also gives regional residential demand half the weight of the city's (`Satisfies` 50 instead of 100 on Regional R$, R$$, R$$$ and on Residential $, $$, $$$), and connects the regional workforce sources (Regional WF EQ1 - EQ4) that are empty in the other two controllers.

### CAM-SPAM against CAM-Vanilla

CAM-SPAM differs from CAM-Vanilla only in farms:

| Exemplar | CAM-SPAM | CAM-Vanilla |
| --- | --- | --- |
| Industrial Resource developer | 5 stages (300, 1,114, 3,181, 5,376); power cap 2; desirability 18 / 18; softer land value, traffic, trip length, crime and pollution curves | 3 stages (300, 2,447); power cap 0; desirability 50 / 50 |
| Industrial Resource demand source | empty: no range, no Satisfies or Contributes | range ±6,000, Initial Demand 100 |
| IR Census | Drives R$ 50, R$$ 45, R$$$ 5, plus the four industrial caps | R$ 20 |
| Regional I-R | Satisfies the four regional industrial totals | Satisfies the regional I-R total |
| Total I-R Census | Sums the four industrial censuses | Sums the I-R census |

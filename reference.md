# Reference

Background material: terminology, ingredients, dosing method, the spreadsheet's other recipe tabs, a tap water data point, and further reading. See [README.md](README.md) for the project overview, [baseline.md](baseline.md) for the current recipe in use, and [experiments.md](experiments.md) for variations tried.

## Glossary

- **GH (general hardness)**: magnesium + calcium ions. Causes permanent hardness/scale, even after boiling.
- **KH (carbonate hardness / alkalinity)**: sodium/potassium bicarbonate ions. Acts as a buffer that smooths out acidity.
- Both are conventionally expressed in **ppm as CaCO3**.

## SCA Water Quality Standard (espresso vs. filter)

The Specialty Coffee Association's general water quality standard gives:

- **Total/calcium hardness (GH)**: 50–175 ppm as CaCO3.
- **Total alkalinity (KH)**: 40–70 ppm as CaCO3.

These bracket the crafter's default target (GH ≈ 87.5 / KH ≈ 40.5, or the Rao/Perger approximation GH 83.5 / KH 37.5 — see [Other Recipes](#other-recipes-in-the-crafter-tool-reference-not-currently-used) below).

For **espresso** specifically, the tolerance is wider: alkalinity can go as high as 150 ppm while hardness can drop as low as 20 ppm without hurting extraction. The reason is beverage ratio — espresso brews at roughly 2:1 versus filter's ~14.6:1, so per gram of coffee only about 10% as much alkalinity is available to buffer acids compared to filter. That lets espresso water carry much higher alkalinity before tasting flat, whereas **filter coffee** extraction is more sensitive and does best kept within the 40–70 ppm KH range to preserve acidity/brightness.

Source: [SCA Water Standard guide, thirdwavewater.eu](https://thirdwavewater.eu/blogs/news/what-is-sca-water-standard-complete-guide-to-coffee-brewing-water-quality).

## Available Minerals

| Ingredient | Formula | Contributes to | Molar weight (g/mol) |
|---|---|---|---|
| Epsom Salt (heptahydrate) | MgSO4·7H2O | GH (magnesium) | 246.47 |
| Magnesium Chloride Hexahydrate | MgCl2·6H2O | GH (magnesium) | 203.30 |
| Calcium Chloride, anhydrous | CaCl2 | GH (calcium) | 110.98 |
| Baking Soda | NaHCO3 (sodium bicarbonate) | KH (buffer) | 84.01 |
| Potassium Bicarbonate | KHCO3 | KH (buffer) | 100.12 |

Food-grade ingredients only — not lab/pharma grade. Watch for the correct hydrate form (anhydrous vs. hexahydrate etc.), since they dose very differently.

**Calcium: only anhydrous CaCl2 (no water of crystallization) is on hand — no dihydrate.** Most crafter recipes below already use anhydrous CaCl2. One tab uses the dihydrate (CaCl2·2H2O, 147.01 g/mol); to use anhydrous instead, multiply its CaCl2·2H2O mass by 110.98 / 147.01 ≈ 0.755. Anhydrous CaCl2 is strongly hygroscopic — keep the jar tightly closed and weigh quickly.

### NaHCO3 vs. KHCO3 (choosing a KH salt)

Both are monoprotic bicarbonate salts and contribute HCO3⁻ (buffering/alkalinity) identically per mole — the only difference is the counter-ion (Na+ vs K+):

- **Molar mass**: NaHCO3 84.01 g/mol vs. KHCO3 100.12 g/mol — KHCO3 needs ~19% more mass than NaHCO3 for the same KH ppm.
- **Taste**: sodium can read as flat/salty at higher concentrations; potassium is generally considered more taste-neutral for espresso, which is why the current baseline ([baseline.md](baseline.md)) uses KHCO3. Swapping one for the other at matched GH/KH can still shift taste slightly (see the note in [experiments.md](experiments.md) Experiment 1).
- **Solubility**: KHCO3 (~300+ g/L) is far more soluble than NaHCO3 (~90 g/L) at room temperature, so NaHCO3 is more likely to approach its solubility ceiling in a small, concentrated stock bottle.
- **When to use which**: default to KHCO3 for daily use (cleaner taste, no sodium buildup). NaHCO3 (baking soda) is fine for one-off comparisons/diagnostics, or if KHCO3 isn't on hand — cheaper and more widely available — but expect a possible subtle taste difference at an otherwise-matched GH/KH.

## Method: Concentrate + Dilution

The water crafter doesn't dose salts straight into the final brew water. Instead:

1. **Concentrate**: dissolve the salt masses from "Resulting Recipe" into a stated volume of water (the "Target Concentrate Volume") to make a stock solution.
2. **Dose**: add a stated mass of that concentrate ("Dose", in g per liter of final brew water — effectively mL/L since it's a dilute aqueous solution) into RO/distilled water to reach the target GH/KH.

The dose rate and concentrate volume vary per recipe/tab — always read them together, not just the salt masses.

## Other Recipes in the Crafter Tool (reference, not currently used)

The spreadsheet has multiple tabs for different combinations of available minerals, all targeting the same GH ≈ 87.5 / KH ≈ 40.5 ppm as CaCO3 brew water (a few default to the slightly different Rao/Perger approximation of GH 83.5 / KH 37.5):

| Minerals used | Concentrate volume | Dose | Resulting recipe (per concentrate) |
|---|---|---|---|
| Epsom, CaCl2, MgCl2·6H2O, NaHCO3, KHCO3 (all 5) | 200 mL | 4 g/L | Epsom 5.00g, CaCl2 1.29g, MgCl2·6H2O 2.00g, NaHCO3 1.46g, KHCO3 2.01g |
| Epsom, CaCl2·2H2O, MgCl2·6H2O, NaHCO3, KHCO3 (all 5, dihydrate CaCl2) | 500 mL | 4 g/L | Epsom 12.51g, CaCl2·2H2O 5.02g, MgCl2·6H2O 4.96g, NaHCO3 4.29g, KHCO3 5.01g |
| Epsom, CaCl2, MgCl2·6H2O, KHCO3 (no NaHCO3) | 500 mL | 4 g/L | Epsom 18.52g, CaCl2 3.79g, MgCl2·6H2O 4.96g, KHCO3 5.01g |
| Epsom, MgCl2·6H2O, CaCl2, NaHCO3 (no KHCO3) | 500 mL | 4 g/L | Epsom 12.51g, CaCl2 3.79g, MgCl2·6H2O 4.96g, NaHCO3 8.50g |
| Epsom, NaHCO3 (2 minerals) | 500 mL | 50 g/L | Epsom 2.15g, NaHCO3 0.67g |
| MgCl2·6H2O, NaHCO3 (2 minerals, no calcium) | 500 mL | 4 g/L | MgCl2·6H2O 22.22g, NaHCO3 8.50g |
| Epsom, KHCO3 (2 minerals) — **current baseline** | 1000 mL | 100 g/L | Epsom 2.15g, KHCO3 0.81g |
| MgCl2·6H2O, KHCO3 (2 minerals, no calcium) | 500 mL | 4 g/L | MgCl2·6H2O 22.22g, KHCO3 10.13g |
| CaCl2, KHCO3 (2 minerals, no magnesium) | 500 mL | 4 g/L | CaCl2 12.13g, KHCO3 10.13g |

## Barista Hustle Recipes (for comparison)

Barista Hustle publishes 8 named single-bottle concentrate recipes (Buffer = baking soda/NaHCO3, Mg = Epsom salt/MgSO4·7H2O, both dissolved with DI water into a ~1000 g batch, dosed at a fixed standard rate). Recipe 2 (WOC Budapest) states its target explicitly — 51 ppm GH / 40 ppm KH as CaCO3 — which lines up almost exactly with its 51.2 g Mg / 40.1 g Buffer, confirming that in this system grams-per-batch read directly as GH/KH ppm at the standard dose. That lets every recipe below be read straight off its grams:

| Recipe | Buffer (g) → KH ppm | Mg (g) → GH ppm | GH:KH ratio |
|---|---|---|---|
| 1 – Melbourne | 11.5 | 23.7 | 2.06 |
| 2 – WOC Budapest | 40.1 | 51.2 | 1.28 |
| 3 – SCA | 40.1 | 68.6 | 1.71 |
| 4 – Barista Hustle original | 40.1 | 80.7 | 2.01 |
| 5 – Rao Water | 50.1 | 75.7 | 1.51 |
| 6 – Hendon Water | 30.8 | 99.9 | 3.24 |
| 7 – Pretty Hard | 35.1 | 126.1 | 3.59 |
| 8 – Hard dot AF | 45.2 | 176.8 | 3.91 |

Source: Barista Hustle's DIY water recipes page (see [Sources / Further Reading](#sources--further-reading)). Used in [experiments.md](experiments.md) to find the closest named analog to E2-130/E3-KHCO3.

## Reference: Local Tap Water (Neustadt, for comparison only — not the brew base)

From a September 2020 Neustadt (West) drinking water analysis, in mg/L: Calcium 27.6, Magnesium 11, Sodium 12.1, Chloride 17.3, Sulfate 18.2, Aluminium/Ammonium/Iron/Manganese all below detection. Not used directly — RO water is the actual base — kept here in case it's useful for calibrating a tap-water-based crafter tab instead of the distilled-water default.

## Sources / Further Reading

- Water for coffee extraction (background on GH/KH): https://coffeeadastra.com/2018/12/16/water-for-coffee-extraction/
- SCA water quality standard, espresso vs. filter breakdown: https://thirdwavewater.eu/blogs/news/what-is-sca-water-standard-complete-guide-to-coffee-brewing-water-quality
- Custom brew water tool + videos: https://coffeeadastra.com/2019/08/23/a-tool-and-videos-for-crafting-custom-brew-water/
- Jonathan Gagné's water crafter (source of `Water_for_Coffee_Crafter.xlsx`): https://docs.google.com/spreadsheets/d/1o7h7NpuHZvlLtkPvn_rxFeNCGpw6aFQI
- Making RO/distilled-equivalent water: https://www.patreon.com/posts/27493575
- Barista Hustle — DIY water recipes (two-bottle method): https://www.baristahustle.com/diy-water-recipes-the-world-in-two-bottles/
- Barista Hustle — remineralizing water: https://www.baristahustle.com/what-can-we-use-to-remineralise-water/
- Barista Hustle web calculator: https://baristahustle.com/blog/diy-water-recipes-redux
- David Seng's water crafter tool: https://docs.google.com/spreadsheets/d/1Vk5TXlev-2tK0TJmfbrL6zTc82r8z_Cg4yD_ikvf8zg
- Chris Abney water calculator: https://docs.google.com/spreadsheets/d/14tPm_1ndQl90GxdWJw_u7-7_Lzg0tPiVDaMzWC3u6bQ
- Home-Barista direct dosing calculator: https://www.home-barista.com/water/water-direct-dosing-calculator-t94559.html
- kaffee-netz.de thread on ingredients for own water: https://www.kaffee-netz.de/threads/zutaten-fuer-eigenes-wasser.110839/post-1877048
- ppm ↔ °dH converter: https://www.fischlexikon.eu/mobile/rechner-chemie-dh-mmol-ppm.php

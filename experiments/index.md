---
title: Experiments
nav_order: 5
has_children: true
---

# Experiment Log

Track variations here as they're tried. Each recipe gets a unique **ID** (E0 = baseline; subsequent experiments number up as EN, with per-recipe suffixes like E1-LOW/E1-HIGH when an experiment has more than one variant) so it can be referenced unambiguously elsewhere in this project or on bottle labels. The pages under Experiments hold the full write-up behind each one (see [Recipes](../recipes/index.md) for all of them side by side as cards and on a chart), and [Baseline (E0)](../recipes/baseline.md) for E0's detailed recipe.

| ID | Date | Recipe | Concentrate | Dose | TDS | Notes | Comments |
|---|---|---|---|---|---|---|---|
| E0 | | Epsom_KHCO3 (baseline) | Epsom 2.15g + KHCO3 0.81g per 1000 mL | 100 g/L | | | |
| E1-LOW | | Low-End (two-bottle) | Bottle A: Epsom 2.45g/1000mL, Bottle B: Baking Soda 1.68g/1000mL | 51 mL/L (A), 40 mL/L (B) | | | |
| E1-HIGH | | High-End (two-bottle) | Bottle A: Epsom 2.45g/1000mL, Bottle B: Baking Soda 1.68g/1000mL | 175 mL/L (A), 75 mL/L (B) | | | More fruit and sweetness than E1-LOW, but a harshness at the back of the tongue |
| E2-130 | | GH step-down from E1-HIGH | Bottle A: Epsom 2.45g/1000mL, Bottle B: Baking Soda 1.68g/1000mL | 130 mL/L (A), 75 mL/L (B) | | Testing whether lowering GH (KH held fixed) removes E1-HIGH's back-of-tongue harshness while keeping more fruit/sweetness than E1-LOW | Loved it |
| E3-KHCO3 | | KHCO3 version of E2-130 (Bottle C) | Bottle A: Epsom 2.45g/1000mL, Bottle C: KHCO3 2.00g/1000mL | 130 mL/L (A), 75 mL/L (C) | | Same doses as E2-130, Bottle C (KHCO3) swapped in for Bottle B (NaHCO3); target GH ≈129.4 / KH ≈75.0 | |
| D1 | | Drop-dosed equivalent of E3-KHCO3 (post-brew, into finished shot) | Bottle D: Epsom 0.493g/100mL, Bottle E: KHCO3 0.400g/100mL | 22 drops (D) + 13 drops (E) per 17g shot | Concentrates measured 2026-10-03: D reads 140, E reads 224 (likely ×10 range → ≈1400 / ≈2240 ppm, consistent with expected ~1500–2100 / ~2100–2900 ppm EC-based; to confirm: ×10 indicator, or 1:10 dilution should read ~140–150 / ~220–230) | See [Drop Dosing](../methods/drop_dosing.md); espresso brewed from 2 ppm RO water, minerals added to the shot after brewing instead of into the brew water; 50 mg/drop assumed; **measured 2026-12-04: 58.8 mg/drop (17 drops = 1 g)** → 22+13 drops actually delivered ≈ 152 ppm GH / ≈ 90 ppm KH (~18% over target). Corrected for target: 19 (D) + 11 (E) drops, or 1.10 g + 0.64 g | |

## Open Questions / To Do

- Decide on target GH/KH/TDS ranges to aim for beyond the spreadsheet's Rao/Perger default (e.g. SCA guidelines, or personal taste calibration).
- Log measured TDS after dosing to verify recipe math against real results.
- Reconcile the "armse" 5-mineral personal recipe with the crafter tool's concentrate/dose model, if it's worth adopting.
- Taste E1-LOW / E1-HIGH with matched espresso parameters and log results; confirm whether the SCA range bounds (50–175 GH / 40–75 KH) actually bracket good taste for this setup, or need narrowing.
- Verify the real Barista Hustle "World in Two Bottles" article's exact worked examples once accessible (it's paywalled) — confirm the 2.45 g/L Epsom and 1.68 g/L baking soda concentrate figures, and their own stated low/high recipes, against the primary source.

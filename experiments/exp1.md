---
title: "Exp 1: Low vs. High"
parent: Experiments
nav_order: 1
---

# Experiment 1: Two-Bottle GH/KH Isolation (Barista Hustle "World in Two Bottles")
{: .no_toc }

<details markdown="block">
<summary>Contents</summary>
{: .text-delta }
1. TOC
{:toc}
</details>


Goal: taste the *low* and *high* ends of the accepted GH/KH range side by side, using only Epsom Salt and Baking Soda, by keeping each mineral in its own concentrate bottle instead of blending them into one. Brew both with identical espresso parameters (dose, ratio, temp, time) back-to-back to isolate the taste contribution of overall mineralization level.

Note: an earlier version of this plan zeroed out one axis entirely (e.g. GH 175 / KH 0) to isolate each variable in the purest sense. Dropped that — zero KH means no buffering against sourness, and zero GH means poor extraction, so neither end would taste like good espresso, just like a diagnostic edge case. Using the *low and high ends of the SCA-accepted range* (both axes nonzero) still lets you taste "more/less mineralized" side by side, without brewing something inherently bad.

Because each concentrate below is calibrated to ≈1000 ppm as CaCO3, dosing becomes very simple: **X mL of concentrate topped up with RO water to a total of 1 L of finished water ≈ X ppm** of that parameter. That also means the two bottles aren't just for these two extremes — dose *any* combination of A and B, topped up to 1 L, to hit *any* point on the GH×KH grid, so this doubles as your general-purpose two-bottle kit for future recipes.

**Important**: "X mL/L" means the concentrate is *part of* the finished liter, not added on top of an already-full liter of RO water — e.g. for a 175 mL/L dose, put 175 mL of concentrate in a 1 L jug, then top up with RO water to the 1 L mark (≈825 mL RO), not 175 mL concentrate + 1000 mL RO. That finished 1 L is the ready-to-brew water — use it directly in the espresso machine, no further dilution. Scale both the concentrate volume and the top-up target together for smaller batches (e.g. half of everything for a 500 mL batch).

## Bottle A — GH concentrate (Epsom Salt only)
- Epsom Salt (MgSO4·7H2O): **2.45 g**
- Dissolve into RO/distilled water, top up to **1000 mL**.
- ≈1000 ppm GH as CaCO3. Dose: *X* mL of Bottle A per liter of final water ≈ *X* ppm GH.

## Bottle B — KH concentrate (Baking Soda only)
- Baking Soda (NaHCO3): **1.68 g**
- Dissolve into RO/distilled water, top up to **1000 mL**.
- ≈1000 ppm KH as CaCO3. Dose: *Y* mL of Bottle B per liter of final water ≈ *Y* ppm KH.

## Bottle C — alternate KH concentrate (Potassium Bicarbonate)

Added in Experiment 3 as a drop-in swap for Bottle B — see the [NaHCO3 vs. KHCO3 note](../ingredients/minerals.md#nahco3-vs-khco3-choosing-a-kh-salt) for why you'd want potassium instead of sodium as the buffer:
- Potassium Bicarbonate (KHCO3): **2.00 g**
- Dissolve into RO/distilled water, top up to **1000 mL**.
- ≈1000 ppm KH as CaCO3, same calibration convention as Bottle B. Dose: *Y* mL of Bottle C per liter of final water ≈ *Y* ppm KH — **the same dose number as Bottle B would use for the same KH target**, since both bottles are calibrated to the same ≈1000 ppm reference. To swap sodium for potassium in any recipe below, just pour from Bottle C instead of Bottle B at the identical mL/L dose — no recalculation needed.

**Low-end and high-end recipes**, using the SCA 2009 Water Quality Standard's accepted range (hardness 50–175 ppm, alkalinity 40–75 ppm as CaCO3) — the same range Barista Hustle's recipes are tuned against. The low end also happens to match a documented Barista Hustle recipe (tuned for the World Brewers Cup Budapest target, GH 51 / KH 40); the high end is the SCA range's upper bound on both axes:

| ID | Recipe | Bottle A dose (GH) | Bottle B dose (KH) |
|---|---|---|---|
| **E1-LOW** | Low-End (≈ WBrC Budapest target — soft) | 51 mL/L | 40 mL/L |
| **E1-HIGH** | High-End (SCA upper bound — bold) | 175 mL/L | 75 mL/L |

(Exact resulting GH/KH, recomputed from these dose rates and confirmed against the targets above, are in the table under "Alkalinity (KH)" below — no need to restate them here.)

Both keep KH well above zero, so both should have normal buffering/acidity balance — the taste difference between them should read as "lighter/more delicate" vs. "heavier/more mineral-forward," not "sour" vs. "flat." The current Epsom_KHCO3 baseline (GH 87.5 / KH 40.5) sits between these, closer to the low end — so this pair also brackets what you're already drinking day to day.

Once you've tasted both ends, use the same two bottles to fill in the middle — e.g. dosing A=87 mL/L + B=40 mL/L approximates the current Epsom_KHCO3 baseline's GH/KH targets (note: this substitutes NaHCO3 for KHCO3 as the buffer, so sodium vs. potassium may shift taste slightly even at matched GH/KH — worth noting if it doesn't quite match the baseline by taste).

## Alkalinity (KH) — verifying the numbers from first principles

KH as CaCO3 follows directly from the bicarbonate salt mass — no measurement needed to know it in advance:

**KH (mg/L as CaCO3) = (mass of HCO3⁻ salt in g/L ÷ its molar mass) × 50,045**

(50,045 mg/eq is CaCO3's equivalent weight — its molar mass 100.09 g/mol ÷ 2, since CaCO3 carries 2 equivalents/mole; a monoprotic bicarbonate salt carries 1 equivalent/mole, so no factor of 2 on the salt side.) GH uses the same formula but ×2, since Mg²⁺ is divalent:

**GH (mg/L as CaCO3) = (mass of Mg salt in g/L ÷ its molar mass) × 2 × 50,045**

Recomputed precisely for the recipes on this page (vs. the rounded targets quoted above — they match, confirming the two-bottle concentrate calibration is sound):

| ID | Recipe | Final GH salt conc. | GH (ppm as CaCO3) | Final KH salt conc. | KH (ppm as CaCO3) |
|---|---|---|---|---|---|
| E0 | Epsom_KHCO3 baseline | Epsom 0.215 g/L | 87.4 | KHCO3 0.081 g/L | 40.5 |
| E1-LOW | Low-End | Epsom 0.125 g/L | 50.8 | NaHCO3 0.0672 g/L | 40.0 |
| E1-HIGH | High-End | Epsom 0.429 g/L | 174.2 | NaHCO3 0.126 g/L | 75.1 |

## pH — estimate, not exact (measure to confirm)

pH doesn't follow from salt mass alone the way alkalinity does — it depends on the carbonate/bicarbonate equilibrium and, in an unbuffered system, on trace CO2 exchange with air. For a solution where bicarbonate (HCO3⁻) is the dominant buffering species (true for the baseline and both Low-End/High-End recipes, since all three keep KH well above zero), pH settles near the amphiprotic estimate:

**pH ≈ (pKa1 + pKa2) / 2 = (6.35 + 10.33) / 2 ≈ 8.3**

— largely independent of concentration, so baseline, Low-End, and High-End should all land close to **pH 8.3**. Epsom salt (Mg²⁺/SO4²⁻) barely shifts this: Mg²⁺ hydrolyzes only very weakly (pKa ≈ 11.4) and sulfate is the conjugate base of a strong acid, so its effect on pH is small at these concentrations. The main practical difference between Low-End and High-End isn't pH, it's *buffer capacity* — High-End's higher KH resists pH drift from the coffee's own acids more strongly during extraction. (This is also why the earlier zero-KH version of this experiment was dropped: with no bicarbonate at all, there's no buffer, and pH becomes unpredictable and sensitive to CO2 pickup from the air — worth confirming any of these with a pH meter/strips rather than trusting the estimate outright.)


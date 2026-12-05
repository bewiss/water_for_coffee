---
title: Drop Dosing
parent: Methods
nav_order: 2
---

# Drop-Dosing: Adding Minerals Directly to a Brewed Beverage
{: .no_toc }

<details markdown="block">
<summary>Contents</summary>
{: .text-delta }
1. TOC
{:toc}
</details>


A different paradigm from every other recipe in this project. Everywhere else ([Reference](concentrate_dilution.md), [Bottles A/B/C](../ingredients/bottles.md)), minerals go into the *brew water* before it touches the coffee, at a concentrate strength meant for mL-into-a-liter dosing. Here, the espresso is pulled from plain RO water with no pre-dosing, and minerals are added **after brewing, directly into the finished shot**, a few drops at a time from a pipette.

## Why

Lets you dose per-cup, after the fact, with a tool (pipette) that's more precise at small scale than measuring out fractions of a liter of brew water. Tradeoffs:

- The added concentrate is itself a small amount of liquid, so it slightly dilutes the already-brewed coffee (see [Dilution caveat](#dilution-caveat) below) — unlike the normal method, where the dosed water *is* the brew water and there's no separate dilution step.
- Everything here is calibrated against one input: **the actual mass of a drop from your pipette**. That number should be weighed and confirmed on a scale (ideally averaged over several drops) before trusting any drop count below. **Measured 2026-12-04: 17 drops = 1.00 g → 58.8 mg/drop; one completely filled pipette = 1.5 g** (≈ 25–26 drops) (the concentrates were originally designed for an assumed 50 mg/drop; the concentrates are kept as-is and the drop counts below are corrected for 58.8 mg).

## Bottle D & E — Drops Concentrates

Far more concentrated than Bottles A/B/C, and **not interchangeable with them** — these are sized for drop-scale dosing, not mL/L dosing. Batched small (100 mL) since only a few mL will ever get used.

- **Bottle D — GH Drops Concentrate**: Epsom Salt (MgSO4·7H2O) **0.493 g**, dissolved in RO/distilled water, topped up to **100 mL**.
- **Bottle E — KH Drops Concentrate**: Potassium Bicarbonate (KHCO3) **0.400 g**, dissolved in RO/distilled water, topped up to **100 mL**.

## Calibration Convention

> **1 g of Bottle D or Bottle E, added to 100 g of beverage, ≈ 20 ppm GH (or KH) as CaCO3.**
>
> With the measured pipette (58.8 mg/drop): **1 drop into 100 g ≈ 1.18 ppm.** (Design value was 1 ppm at an assumed 50 mg/drop.)

The original design mirrors Bottle A/B/C's "X mL into 1 L ≈ X ppm" rule — just rescaled from a liter of brew water down to a drop into a shot-sized beverage.

**Derivation**, using the same GH/KH-as-CaCO3 formulas from [Experiment 1](../experiments/exp1.md#alkalinity-kh--verifying-the-numbers-from-first-principles):

```
GH (ppm as CaCO3) = (Epsom mg delivered / beverage g) ÷ 246.47 × 2 × 50045
KH (ppm as CaCO3) = (KHCO3 mg delivered / beverage g) ÷ 100.12 × 50045
```

Original design — solving for "N drops at an assumed 50 mg/drop, into 100 g of beverage, should read ppm = N" (salt per **gram** of concentrate is what's fixed; ppm per drop scales with the real drop mass):

- Epsom needed per drop = 0.2463 mg → at 50 mg/drop that's a 0.4926% w/w solution → **4.93 g Epsom per 1000 mL** of stock (0.493 g per 100 mL batch).
- KHCO3 needed per drop = 0.2000 mg → at 50 mg/drop that's a 0.4000% w/w solution → **4.00 g KHCO3 per 1000 mL** of stock (0.400 g per 100 mL batch).

## General Formula

For any beverage mass `M` (grams) and target ppm (GH or KH):

```
grams of concentrate = target_ppm × M / 2000
drops needed         = target_ppm × M / 117.6     (at 58.8 mg/drop)
```

Weighing grams on a 0.01 g scale is more reliable than counting drops. Reusable for any future GH/KH target and any shot size — not just the worked example below.

## Worked Example — E3-KHCO3 Equivalent in a 17 g Shot

Espresso brewed from 2 ppm RO water, shot weighs 17 g. Target: reproduce [Experiment 3](../experiments/exp3.md)'s GH ≈ 129.4 ppm / KH ≈ 75.0 ppm as CaCO3.

- **Bottle D (GH)**: 129.4 × 17 / 117.6 ≈ 18.7 → **19 drops** (= 1.10 g)
- **Bottle E (KH)**: 75.0 × 17 / 117.6 ≈ 10.8 → **11 drops** (= 0.64 g)

(Previously 22 + 13 drops at the assumed 50 mg/drop — with the real 58.8 mg/drop those actually delivered ≈ 152 ppm GH / ≈ 90 ppm KH, ~18% above target. See D1 in [Experiment Log](../experiments/index.md).)

**Sanity check against raw salt mass**: E3's final brew water carries Epsom 318.5 mg/L and KHCO3 150 mg/L (per [Experiment 3](../experiments/exp3.md)). Scaled to 17 g of beverage, that's 5.41 mg Epsom and 2.55 mg KHCO3 — matching 1.10 g × 4.93 mg/g ≈ 5.42 mg Epsom and 0.64 g × 4.00 mg/g ≈ 2.55 mg KHCO3. ✓

### Dilution Caveat

1.10 g + 0.64 g ≈ 1.75 g of liquid (30 drops at 58.8 mg) added to a 17 g shot — about a **10% mass increase**, which dilutes the coffee's own TDS by roughly that same fraction. If matching the final beverage mass/strength to a normal 17 g shot matters, consider pulling a slightly lighter shot (~15.25 g) so the total lands at 17 g after the drops are added.

## Open Question

- ~~Weigh the actual pipette's drop mass~~ — **done 2026-12-04: 17 drops = 1.00 g → 58.8 mg/drop.** Drop counts above are corrected. Drop mass can vary with pipette angle and squeeze speed; re-check occasionally, or weigh grams instead of counting drops.

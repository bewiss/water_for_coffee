# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a documentation/notes repository, not a software project — there is no code, build, lint, or test tooling. It's a personal knowledge base for formulating remineralized water recipes for espresso, starting from reverse-osmosis (RO) water at ~4 ppm TDS and dosing it with mineral salts to hit target hardness/alkalinity for espresso extraction.

The content that used to live in a single `water_recipes.md` is now split by topic:

- [README.md](README.md) — project overview, base water spec, and an index of the files below.
- [baseline.md](baseline.md) — the current baseline recipe in active use (Epsom_KHCO3, ID: E0).
- [reference.md](reference.md) — glossary, available minerals, the concentrate + dilution dosing method, the crafter spreadsheet's other recipe tabs, a local tap water reference, and further-reading links.
- [how_does_it_taste.md](how_does_it_taste.md) — per-mineral taste effects when added alone to the cup; "My notes" column is filled in by the user's own tasting.
- [cupping.md](cupping.md) — SCA cupping protocol for the user's setup (250 mL bowls, DF64V/SSP LSV3), calibration tables and session log.
- [experiments.md](experiments.md) — full write-ups of recipe variations tried (methodology, reasoning, taste notes).
- [experiment_log.md](experiment_log.md) — the running log table of every recipe tried by ID, plus open questions/to-dos.

## Domain Notes

- **GH (general hardness)**: contributed by calcium/magnesium salts (Epsom Salt, MgCl2·6H2O, CaCl2).
- **KH (carbonate hardness / alkalinity)**: contributed by bicarbonate salts (NaHCO3, KHCO3); buffers acidity and affects extraction.
- Recipes follow a **concentrate + dilution** model, not direct dosing: salts are dissolved into a stated volume of water to make a concentrate, then a stated mass (g, ≈ mL) of that concentrate is added per liter of final RO brew water. Concentrate volume and dose rate differ per recipe — always read both together, never infer one recipe's dose rate onto another's salt masses.
- The user's baseline in active use is "Epsom_KHCO3": a 1000 mL concentrate of Epsom Salt 2.15 g + KHCO3 0.81 g, dosed at 100 g/L into 4 ppm RO water — see [baseline.md](baseline.md) for the full recipe, [reference.md](reference.md) for the spreadsheet's other mineral-combo recipes, and [experiment_log.md](experiment_log.md) for the experiment log.

## Working Conventions

- When adding a new recipe or variation, append it to the table in [experiment_log.md](experiment_log.md) rather than overwriting [baseline.md](baseline.md) — keep prior recipes for comparison.
- Always record both the concentrate recipe (salts + water volume) and the dose rate together — a salt mass alone is meaningless without its concentrate volume and dosing rate.
- `sources/` holds original reference material dropped in by the user: `Water_for_Coffee_Crafter.xlsx` (Jonathan Gagné's water crafter spreadsheet, the source of the recipes in this project) and `water for coffee.docx` (personal notes and links). Each also has a `.pdf` copy for readability. Treat [reference.md](reference.md), [baseline.md](baseline.md), [experiments.md](experiments.md), and [experiment_log.md](experiment_log.md) as the distilled, current source of truth; consult `sources/` only when they lack a needed detail.

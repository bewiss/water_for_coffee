# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a documentation/notes repository, not a software project — there is no code, build, lint, or test tooling. It's a personal knowledge base for formulating remineralized water recipes for espresso, starting from reverse-osmosis (RO) water at ~4 ppm TDS and dosing it with mineral salts to hit target hardness/alkalinity for espresso extraction.

The notes are published as a GitHub Pages site at https://bewiss.github.io/water_for_coffee/ (repo: [bewiss/water_for_coffee](https://github.com/bewiss/water_for_coffee)), built by Jekyll with the Just the Docs remote theme. Pushing to `main` updates the site. [_config.yml](_config.yml) excludes `CLAUDE.md`, `README.md` and `sources/` from the site; `sources/` is gitignored (never pushed).

### Content layout (folder = site menu section)

- [index.md](index.md) — home page: base water spec, "where to start" table, note-keeping conventions. [README.md](README.md) is only a GitHub-facing pointer to the site.
- `recipes/` — [index.md](recipes/index.md) (GH/KH chart + recipe cards), [baseline.md](recipes/baseline.md) (E0, in active use), [crafter.md](recipes/crafter.md) (the crafter spreadsheet's other tabs), [barista_hustle.md](recipes/barista_hustle.md).
- `ingredients/` — [minerals.md](ingredients/minerals.md) (available salts, NaHCO3 vs KHCO3), [bottles.md](ingredients/bottles.md) (cards for concentrate Bottles A–H), [taste.md](ingredients/taste.md) (per-mineral taste effects; "My notes" column is the user's own tasting; also defines Bottles F/G/H).
- `methods/` — [concentrate_dilution.md](methods/concentrate_dilution.md), [drop_dosing.md](methods/drop_dosing.md) (Bottles D/E, pipette calibration), [cupping.md](methods/cupping.md) (SCA protocol for 250 mL bowls, DF64V/SSP LSV3).
- `experiments/` — [index.md](experiments/index.md) is the **Experiment Log** (running table of every recipe by ID + open questions); one page per write-up: [exp1.md](experiments/exp1.md) (defines Bottles A/B/C), [exp2.md](experiments/exp2.md), [exp3.md](experiments/exp3.md), [armse.md](experiments/armse.md).
- [calculator.md](calculator.md) — dosing calculator (brew water from Bottles A/B/C, drops from D–H into the cup, raw salt / new-concentrate masses). Logic in [assets/js/calculator.js](assets/js/calculator.js); bottle strengths from the `grams`/`volume_ml`/`molar_mass` fields in `_data/bottles.yml`, salts from [_data/salts.yml](_data/salts.yml), presets from `_data/recipes.yml`.
- `cupping/` — the **Cupping Log**: [index.md](cupping/index.md) (session cards), [new.md](cupping/new.md) (session form, `?edit=<id>`), [roasts.md](cupping/roasts.md) (roast table + form, `?edit=<logfile>`). Logic in [assets/js/cupping.js](assets/js/cupping.js), GitHub saving in [assets/js/github_store.js](assets/js/github_store.js).
- [reference.md](reference.md) — glossary, SCA water standard, local tap water, sources/further reading.

### Site mechanics

- Every page needs front matter: `title`, `nav_order`, and `parent: <section title>` for pages inside a section folder (section `index.md` has `has_children: true`).
- Link between pages with **relative `.md` paths** (e.g. `../methods/drop_dosing.md#dilution-caveat`); `jekyll-relative-links` converts them, and they also work in the editor preview.
- Recipe cards and the GH/KH chart on `recipes/index.md` are generated from [_data/recipes.yml](_data/recipes.yml); bottle cards from [_data/bottles.yml](_data/bottles.yml). **When a recipe or bottle is added or changed in the Markdown, update the matching `_data` file too.** Rendering lives in `_includes/` (recipe_cards, bottle_cards, gh_kh_chart, theme toggle), [assets/js/gh_kh_chart.js](assets/js/gh_kh_chart.js) and [_sass/custom/custom.scss](_sass/custom/custom.scss).
- **Cupping data is written by the site itself.** The Cupping Log forms commit JSON files straight to `main` through the GitHub API, using the user's fine-grained token (stored only in their browser's localStorage, repo set in `_config.yml` `cupping_repo`/`cupping_branch`). So **run `git pull` before editing locally**, or pushes will be rejected. Never put the token in any file; `.env` is gitignored and excluded from the site.
  - `_data/roasts/<logfile>.json`: `{logfile, country, bean, date YYYY-MM-DD, profile, fc_time "mm:ss", fc_temp, end_time, end_temp, dev_time "mm:ss", dev_percent, notes, updated}`.
  - `_data/cupping/<date>-<n>.json`: `{id, date, water, dose_g, water_g, temp_c, grind, rpm, notes, updated, bowls:[{roast (logfile), aroma, flavor, acidity, body, sweetness, overall (1–10, 0.5 steps), descriptors:[...], notes}]}`. Bowl score = mean of the six attributes.
- Local preview: `docker run --rm -v "$PWD":/srv/jekyll -p 4000:4000 jekyll/jekyll:pages jekyll serve --baseurl ""` (or just push and check the live site).

## Domain Notes

- **GH (general hardness)**: contributed by calcium/magnesium salts (Epsom Salt, MgCl2·6H2O, CaCl2).
- **KH (carbonate hardness / alkalinity)**: contributed by bicarbonate salts (NaHCO3, KHCO3); buffers acidity and affects extraction.
- Recipes follow a **concentrate + dilution** model, not direct dosing: salts are dissolved into a stated volume of water to make a concentrate, then a stated mass (g, ≈ mL) of that concentrate is added per liter of final RO brew water. Concentrate volume and dose rate differ per recipe — always read both together, never infer one recipe's dose rate onto another's salt masses.
- The user's baseline in active use is "Epsom_KHCO3": a 1000 mL concentrate of Epsom Salt 2.15 g + KHCO3 0.81 g, dosed at 100 g/L into 4 ppm RO water — see [recipes/baseline.md](recipes/baseline.md) for the full recipe, [recipes/crafter.md](recipes/crafter.md) for the spreadsheet's other mineral-combo recipes, and [experiments/index.md](experiments/index.md) for the experiment log.

## Working Conventions

- When adding a new recipe or variation, append it to the table in [experiments/index.md](experiments/index.md) (and to `_data/recipes.yml`) rather than overwriting [recipes/baseline.md](recipes/baseline.md) — keep prior recipes for comparison. A longer write-up gets its own `experiments/expN.md` page with `parent: Experiments`.
- Always record both the concentrate recipe (salts + water volume) and the dose rate together — a salt mass alone is meaningless without its concentrate volume and dosing rate.
- `sources/` holds original reference material dropped in by the user: `Water_for_Coffee_Crafter.xlsx` (Jonathan Gagné's water crafter spreadsheet, the source of the recipes in this project) and `water for coffee.docx` (personal notes and links). Each also has a `.pdf` copy for readability. Treat the Markdown pages above (especially the Experiment Log) as the distilled, current source of truth; consult `sources/` only when they lack a needed detail.

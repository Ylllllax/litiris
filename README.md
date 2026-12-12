# Litiris

**Read research in motion.**

Litiris is a Codex skill for transforming a supplied research-paper PDF or paper URL into an elegant, evidence-grounded, fixed-viewport HTML experience. Instead of reproducing a paper as a long scrolling page, it builds a cinematic reading experience with chapter navigation, traceable claims, interactive figures, and optional literature-history and 3D exploration.

## Highlights

- **Paper-shaped storytelling** — adapts the number and order of scenes to the paper's actual structure.
- **Interactive research history** — expands important Introduction citations into verifiable literature cards with stable source links.
- **Evidence-grounded narrative visuals** — turns suitable Background/Introduction and Discussion relationships into interactive timelines, flows, comparisons, and evidence maps without inventing unsupported causality.
- **Evidence traceability** — maps important claims back to sections, pages, figures, tables, or external sources.
- **English and Chinese support** — uses one shared scientific structure with localized interface and narrative copy; English is the default.
- **Presentation-style navigation** — uses discrete, full-viewport scenes with keyboard, wheel, touch, and chapter-spine controls.
- **Readable dense content** — allows vertical scrolling inside an individual scene without turning the whole site into a long page.
- **Natural scientific figure tools** — fits a standalone interaction component to the visible figure bounds, routes wheel zoom only through that component, and lets readers shrink, enlarge, and place it anywhere without a modal pop-out; persistent reset controls and calibrated coordinate readouts remain available when the axes can be mapped reliably.
- **Optional 3D viewing** — supports center-anchored orbit controls, pan, reset, and bounded cursor-centered zoom when genuine source geometry is available.
- **Zero-setup output** — generated sites are designed to open directly by double-clicking `index.html`.

## How it works

Litiris guides Codex through an evidence-first workflow:

1. Resolve the exact paper supplied by the user.
2. Extract its text, section hierarchy, captions, figures, tables, references, and source coordinates.
3. Build an evidence ledger before writing interface copy.
4. Translate the paper into an adaptive scene manifest.
5. Research selected historical citations when literature exploration is requested.
6. Design sourced narrative visualizations where they materially improve Background/Introduction or Discussion comprehension.
7. Generate the site from the bundled interactive template.
8. Add calibrated figure or 3D interactions only when the source material supports them.
9. Validate structure, provenance, accessibility, interaction, and offline behavior.

The result is a research experience rather than a decorated PDF: atmospheric backgrounds remain visually separate from the scientific foreground, while important claims remain inspectable and attributable.

## Installation

Clone this repository into your Codex skills directory.

### Windows PowerShell

```powershell
git clone https://github.com/Ylllllax/litiris.git "$env:USERPROFILE\.codex\skills\litiris"
```

### macOS or Linux

```bash
git clone https://github.com/Ylllllax/litiris.git ~/.codex/skills/litiris
```

Restart or refresh Codex after installation so the skill can be discovered.

## Usage

Invoke the skill explicitly with `$litiris`, then provide either a local PDF or a paper URL.

Example:

```text
Use $litiris to turn this paper PDF into an English/Chinese interactive website.
Default to English, include an Introduction-based research-history section,
and preserve the original figures with evidence links.
```

You can also describe visual direction, preferred language, the depth of historical-literature research, and whether a local/offline deliverable is required.

## Generated site

A completed site is expected to include:

```text
site/
├── index.html
├── styles.css
├── app.js
├── manifest-data.js
├── paper.manifest.json
├── paper.evidence.json
└── assets/
```

- `paper.manifest.json` stores scenes, localized content, navigation, prompts, and interactive media configuration.
- `paper.evidence.json` stores paper metadata, claim provenance, source anchors, asset provenance, and external literature records.
- `manifest-data.js` mirrors the manifest so the site can work when opened directly through `file://`.

## Helper scripts

Python 3 is required only when running the bundled helper scripts directly.

Create a new site from the template:

```bash
python scripts/scaffold_site.py \
  --output path/to/site \
  --title "Exact paper title" \
  --short-title "Short title"
```

Embed the current manifest for direct local opening:

```bash
python scripts/embed_manifest.py path/to/site
```

Validate a generated site:

```bash
python scripts/validate_site.py path/to/site
```

The validator checks structural and scientific-interaction invariants. It does not replace human review of scientific accuracy, source interpretation, or visual quality.

## Repository structure

```text
litiris/
├── SKILL.md
├── agents/
│   └── openai.yaml
├── assets/
│   └── site-template/
├── references/
│   ├── content-model.md
│   ├── figures-and-3d.md
│   ├── history-research.md
│   ├── narrative-visualizations.md
│   ├── pipeline.md
│   └── qa-checklist.md
└── scripts/
    ├── embed_manifest.py
    ├── render_figure_crop.py
    ├── scaffold_site.py
    └── validate_site.py
```

## Scientific and design principles

- Never silently substitute a similarly titled paper for the source requested by the user.
- Keep author claims, derived values, editorial synthesis, and external-literature claims distinguishable.
- Preserve uncertainty, units, sample sizes, null results, limitations, and conflicting evidence.
- Use original vector or embedded image assets where possible; do not present upscaled screenshots as high-resolution originals.
- Show scientific coordinates only after calibrating the plot area and both axis mappings; never substitute pixel coordinates when calibration fails.
- Preserve original white backgrounds and color relationships instead of recoloring figures to match the page theme.
- Label editorial synthesis diagrams explicitly, trace every node to evidence, and never promote association into causation.
- Do not fabricate a 3D model from a single 2D illustration.
- Embed historical images only when they aid understanding and their reuse terms are clear.
- Keep navigation accessible and honor reduced-motion preferences.

## Current scope

Litiris is intended for immersive, scene-based presentations of scholarly articles. It is not designed for ordinary PDF summaries, conventional scrolling article pages, or unbounded systematic literature reviews.

Some advanced features depend on the source paper and available assets:

- Coordinate readouts require reliable axis calibration.
- High-fidelity 3D interaction requires genuine geometry or an explicitly approved reconstruction.
- External historical literature may require network access, although embedded summaries and provenance remain available offline.
- Copyright or licensing restrictions may require linking to an asset instead of redistributing it.

## Contributing

Issues and focused pull requests are welcome. When changing the site template or content model, keep the evidence model, offline-opening behavior, bilingual structure, accessibility, and validator rules synchronized.

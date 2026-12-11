# Extraction and evidence pipeline

## 1. Resolve the source

Accept a local PDF or a paper URL. Record the resolved PDF URL, DOI, title, authors, venue, year, retrieval date, and local checksum. If the linked page offers multiple versions, prefer the version of record unless the user asks for a preprint.

Do not treat the abstract page, supplementary material, or a similarly titled work as the main paper. Keep supplements as separate sources.

## 2. Inspect before extraction

Determine whether the PDF has:

- a usable text layer;
- a tagged outline or reliable section headings;
- multi-column layout;
- embedded vector/raster figures;
- scanned pages requiring OCR;
- supplementary files or linked 3D data.

Use layout-aware extraction (`pdftotext -bbox-layout`, PDF.js text coordinates, or an equivalent parser) for multi-column papers. OCR only affected pages and retain page coordinates.

## 3. Extract into source artifacts

Create intermediate artifacts outside the final site:

- page-indexed text with heading candidates;
- section tree with page spans;
- caption list and figure/table references;
- embedded image inventory including dimensions, format, color space, and source page;
- reference list with DOI/URL when present;
- outbound data/code/model links.

Prefer the original embedded image stream. For vector figures, preserve SVG/PDF vector content when feasible. Page rendering is a fallback for compound figures whose drawing operations cannot be reconstructed reliably.

For a rendered page crop, use layout coordinates rather than visual guessing. Locate the caption's first-line bounding box, determine the union of the plot, panel labels, legends, axis titles, tick labels, and units, then add a small safety margin without crossing into the caption. Keep at least 3 PDF points of whitespace before the caption when the layout permits. Render with `scripts/render_figure_crop.py`, recording the page and crop rectangle in the asset provenance. Inspect the final crop at 100% and as a thumbnail: every outer axis title and unit must be present, no caption text may remain, and adjacent column text must be absent. If those conditions conflict, prefer the original embedded/vector object or revise the crop manually rather than sacrificing an axis label.

## 4. Build the evidence ledger

Write `paper.evidence.json` before the narrative manifest. Recommended structure:

```json
{
  "paper": {
    "title": "…",
    "doi": "…",
    "sourceUrl": "…",
    "sha256": "…"
  },
  "claims": [
    {
      "id": "claim-method-01",
      "kind": "method",
      "text": "Concise faithful paraphrase",
      "section": "Methods > Sampling",
      "pages": [4, 5],
      "anchors": ["paragraph-4.2", "fig-2-caption"],
      "confidence": "direct",
      "notes": ""
    }
  ],
  "assets": [
    {
      "id": "fig-2",
      "source": "paper",
      "page": 6,
      "caption": "…",
      "licenseStatus": "paper-use",
      "file": "assets/fig-2.svg"
    }
  ]
}
```

Use `confidence: direct` for explicitly stated claims, `derived` for transparent calculations, and `synthesis` for editorial synthesis. Never present `synthesis` as an author conclusion.

## 5. Use references selectively

The Introduction may cite the research history without explaining each milestone. When a historical scene needs detail from a cited work, retrieve that cited work if access permits and add it as a separate source in the ledger. If it cannot be verified, keep the claim at the level supported by the current paper.

When the user asks for interactive literature checking, resolve the milestone's primary cited work and any directly necessary companion paper. Follow [history-research.md](history-research.md). Store these records separately as `externalSources`; never merge their claims into the focal paper's direct evidence.

Do not expand into a general literature review unless the user requests it.

## 6. Write for the web without changing meaning

Use short scene copy, progressive disclosure, and captions. Preserve units, statistical qualifiers, sample sizes, conditions, and negative results. Avoid causal language when the paper reports association only.

For equations and symbols, use MathML or KaTeX/MathJax with accessible text. Preserve scientific italics and subscripts.

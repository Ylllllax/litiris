# Content and scene model

`paper.manifest.json` is the presentation source of truth. `paper.evidence.json` remains the scientific provenance source of truth.

## Required top-level fields

```json
{
  "meta": {
    "title": {"zh-CN": "论文标题", "en": "Paper title"},
    "shortTitle": {"zh-CN": "短标题", "en": "Short title"},
    "authors": ["Author A"],
    "year": 2026,
    "doi": "10.…",
    "languages": ["zh-CN", "en"],
    "defaultLanguage": "en"
  },
  "theme": {
    "ink": "#0b0d10",
    "paper": "#eef1f2",
    "accent": "#5dd6c0",
    "atmosphere": ["#09131a", "#17323a", "#667f88"]
  },
  "chapters": [],
  "researchHistory": [],
  "scenes": []
}
```

Each chapter has `id`, `label`, and ordered `sceneIds`. Each scene has:

- `id`: stable unique identifier;
- `chapterId`: parent chapter;
- `kind`: `opening`, `history`, `method`, `result`, `discussion`, `conclusion`, `figure`, or `model`;
- `eyebrow`, `title`, `body`;
- `evidenceIds`: claim identifiers from `paper.evidence.json`;
- `background`: palette/image/video and focal position;
- `prompts`: optional authored hover/focus buttons;
- `media`: optional figure, table, equation, audio, video, or 3D model.

Any user-facing string may be either a plain string for single-language output or a language map such as `{"zh-CN": "方法", "en": "Methods"}`. Localize chapter labels, scene titles and bodies, prompt labels/details, source labels, media alt text, and captions. Keep identifiers, evidence links, numbers, units, and calibration objects language-neutral.

Figure media retain the source asset's original background and colors. Scientific probing uses either one `calibration` object or a `calibrations` array for distinct panels. Omit `coordinateMode` when calibration is not reliable; pixel and normalized coordinate fallbacks are not part of the presentation model.

Structured narrative visualizations use `media.type: "visualization"` with a `variant` of `timeline`, `flow`, `comparison`, or `evidence-map`. They are especially useful in Background/Introduction and Discussion when the paper contains a relationship that prose alone obscures. Each visualization declares `provenance`, a visible localized `provenanceLabel`, accessible `ariaLabel`, and evidence-linked `items`; optional `connections` use explicit relation labels. Read [narrative-visualizations.md](narrative-visualizations.md) for the complete schema and scientific constraints.

## Adaptive scene planning

Do not create one scene per PDF page. Create one scene per meaningful narrative beat.

1. **Opening** — paper identity, research question, and why it matters.
2. **History** — three to seven milestones when the Introduction supports them. If chronology is weak, use a progression of competing ideas or unresolved constraints instead of inventing dates. Prefer a sourced timeline, comparison, or gap map when it materially clarifies the background.
3. **Methods** — enough scenes to explain the study design, data, apparatus/model, and analysis path. Let interactive diagrams replace dense prose where they improve comprehension.
4. **Results** — organize by the paper's stated research questions or experiments. Pair each claim with its most relevant figure/table.
5. **Discussion** — interpretation, comparison with prior work, limitations, and uncertainty. Consider an evidence map, mechanism flow, or competing-explanation comparison; include only links and strengths the paper supports.
6. **Conclusion** — authors' conclusion or a labeled editorial synthesis if no conclusion section exists.

Combine very short adjacent sections. Split dense sections into several scenes. Preserve the paper's causal and evidentiary ordering even when the visual order is simplified.

## Prompt buttons

A prompt is a compact interaction that exposes a relation rather than a generic link:

```json
{
  "id": "history-shift-02",
  "label": "The assumption breaks",
  "detail": "A later measurement removed the earlier ambiguity.",
  "backgroundState": "rupture",
  "targetSceneId": "result-01"
}
```

A history prompt may open an inspectable literature card instead of changing scenes:

```json
{
  "id": "history-1994",
  "label": {"zh-CN": "1994 · ROSAT发现", "en": "1994 · ROSAT discovery"},
  "backgroundState": "resolve",
  "historyCardId": "history-card-1994"
}
```

`historyCardId` must resolve to a unique object in top-level `researchHistory`. Each card contains localized `title`, `summary`, `contribution`, and `relevance`; optional `facts` and a rights-cleared `visual`; and at least one verified `source` with stable HTTPS access links. Read [history-research.md](history-research.md) before authoring these cards.

Hover and keyboard focus must produce equivalent foreground and background changes. On touch, the first tap reveals the state and the second activates navigation when a target exists.

## Citations

Display compact source markers such as `Paper p. 6 · Fig. 2` or `Smith et al. (2019)` and make full provenance available in an unobtrusive source drawer. Historical literature panels may cover atmospheric background but must not cover an active scientific figure; they open only from dedicated history prompts.

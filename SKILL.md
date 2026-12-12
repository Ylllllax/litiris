---
name: litiris
description: Turn a supplied research-paper PDF or paper URL into an evidence-grounded, fixed-viewport interactive HTML presentation with scene navigation, figure exploration, and optional high-fidelity 3D viewing. Use when the user wants an immersive web experience derived from a scholarly article; do not use for ordinary PDF summaries or conventional scrolling article pages.
---

# Litiris

Build a research experience, not a decorated PDF. Keep every scientific claim traceable to the paper while translating its structure into a cinematic, page-like website.

## Route the work

1. Acquire the exact paper the user supplied. For a URL, retrieve the publisher PDF or a lawful open-access copy; do not silently substitute a similarly titled paper.
2. Extract text, section hierarchy, captions, figures, tables, references, and page coordinates. Use OCR only where the text layer is missing or unusable.
3. Create an evidence ledger before writing UI copy. Record each claim's source page, section, and supporting excerpt or figure/table identifier. Read [references/pipeline.md](references/pipeline.md) for extraction and provenance rules.
4. Convert the paper into a scene manifest. Read [references/content-model.md](references/content-model.md) for the required data model and adaptive scene logic.
5. Resolve the Introduction's consequential historical citations into inspectable literature cards when research-history exploration is requested. Read [references/history-research.md](references/history-research.md) for source verification, card structure, link and image rules.
6. Look for relationships in Background/Introduction and Discussion that become materially clearer as a timeline, flow, comparison, or evidence map. Read [references/narrative-visualizations.md](references/narrative-visualizations.md) before authoring these diagrams; keep editorial synthesis visibly distinct from source-paper figures.
7. Copy `assets/site-template/` into the deliverable and replace the sample manifest and content. Adapt the visual system to the paper's subject; do not preserve sample copy or palette.
8. Add advanced viewers only when the paper contains suitable assets. Read [references/figures-and-3d.md](references/figures-and-3d.md) when figures, coordinate probes, or 3D content are present.
9. Validate content, interaction, accessibility, and performance using [references/qa-checklist.md](references/qa-checklist.md). Run `scripts/validate_site.py` against the generated site.

Deliver a zero-setup copy that opens by double-clicking `index.html`. Keep `manifest-data.js` synchronized with `paper.manifest.json`; run `scripts/embed_manifest.py` after every manifest edit. Do not require the recipient to start a local server unless the chosen advanced assets genuinely require one, and state that limitation before delivery.

## Narrative contract

- Open with the paper's research question and provenance, then present prior research as an interactive history derived primarily from the Introduction.
- When historical literature exploration is enabled, each meaningful history prompt opens a compact source panel with verified metadata, a faithful summary, its role in the current paper, and stable publisher/DOI/open-access links. Keep these external-literature claims separate from the focal paper's own results.
- Give each substantive paper section enough scenes to explain its role. Methods, results, and discussion must form a causally legible sequence rather than a list of summaries.
- In Background/Introduction, prefer a sourced chronology, conceptual progression, or comparison when it makes the research gap easier to see. In Discussion, prefer an evidence map, mechanism chain, or competing-explanation view when it clarifies the relation among results, interpretations, alternatives, limitations, and open questions.
- Do not force a visualization when prose or a source figure is clearer. Every editorial node and connection must map to evidence, and no diagram may invent chronology, magnitude, ranking, or causality.
- End with the authors' conclusion when one exists. If the paper ends in Discussion, write a clearly labeled synthesis and distinguish it from the authors' stated claims.
- Adapt scene count to the paper. Do not force a fixed chapter count, and do not omit limitations, null results, uncertainty, or conflicting evidence.
- Place citations in quiet, readable UI outside the main prose flow. A visitor must be able to map every important claim back to the PDF.
- When the user requests multiple languages, keep one scene/evidence structure and localize user-facing strings in the manifest. Do not maintain separate page trees that can drift scientifically.
- For Chinese/English output, default to English unless the user requests another default. Tune typography by language instead of forcing both languages through identical title sizes, tracking, and line height.

## Experience contract

- Use a fixed viewport stage (`100dvh`) with discrete scenes. The document itself must not become a long vertical page.
- Allow an individual scene to scroll vertically when its content exceeds the available viewport. Keep scrolling inside that scene: wheel and vertical touch gestures read the page first, while horizontal swipe, left/right keys, and the chapter spine change scenes. At a scene's vertical boundary, an additional wheel gesture may advance to the adjacent scene.
- Provide a persistent, visually coherent main spine that supports previous/next, direct chapter selection, keyboard navigation, touch swipe, and carefully throttled wheel navigation.
- For bilingual output, provide a persistent language switch that updates scene copy, prompts, captions, navigation labels, document language, and accessible labels without resetting the current scene.
- Treat hoverable narrative prompts as authored `button` moments: the prompt itself changes scale, opacity, or depth while the background responds meaningfully. Do not use generic rectangular cards or decorative hover effects disconnected from the content.
- Treat narrative-visualization nodes as accessible interactive explanations: hover, focus, click, touch, and arrow-key selection reveal equivalent detail. Show provenance in the foreground and let the background respond only as atmosphere.
- Historical-source panels must work offline for embedded summaries and provenance; only following an external literature link may require a network connection. Closing the panel returns focus to the originating history prompt.
- Keep text and images borderless. Prefer a strong sans-serif or a scholarly serif pairing, readable line lengths, and clear hierarchy.
- Never solve overflow by shrinking body text below a comfortable reading size. Verify the longest localized title, body, source line, figure caption, and controls at both wide and short viewports.
- Separate atmosphere from evidence: the background may be thematic and reactive, while scientific text, figures, and models remain optically distinct and legible.
- Transition in two phases: outgoing foreground defocuses toward the background, then scenes cross-dissolve; incoming content resolves from blur. Avoid hard cuts and avoid simultaneous heavy animations competing for attention.
- Keep pointer parallax and restrained ambient motion. Honor `prefers-reduced-motion` without removing navigation or information.
- Do not use scroll hijacking that traps the visitor. Debounce wheel gestures, preserve browser zoom shortcuts, and provide visible interaction guidance.

## Scientific-asset invariants

- Prefer original SVG/PDF vector paths or original embedded raster streams. Do not upscale a page screenshot and call it high resolution.
- A chart may show scientific coordinates only after its plot rectangle and both axis mappings have been calibrated. Support separate calibration objects for multi-panel figures. If reliable calibration is unavailable, omit the coordinate probe entirely; do not fall back to pixel or normalized coordinates.
- Right-click toggles the coordinate readout only while the pointer is inside a scientifically calibrated figure. Explain this control outside the figure so no data are obscured.
- Figure interaction is pointer-routed through a standalone component whose hit box matches the rendered raster/vector bounds, never the containing frame or `object-fit` letterbox. While the pointer is over that component, the wheel zooms at that point and direct dragging moves it across the viewport; leaving the component or continuing past a zoom limit returns wheel input to page navigation. Enter free movement without a click, modal, backdrop, or visual jump; allow useful down-scaling below 1x, and keep a persistent borderless reset control that returns the figure exactly to its inline home state.
- Preserve every figure's original background, colors, contrast, and pixel values. Do not remove white backgrounds or recolor axes and labels for theme matching; scientific fidelity takes priority over blending the figure into the page atmosphere.
- Never infer a genuine 3D model from a single 2D illustration without explicit user approval. If source geometry exists, preserve precision, coordinate handedness, units, materials, and attribution.
- 3D rotation must use a center-fixed orbit/arcball target with unrestricted azimuth, stable drag behavior, cursor-centered zoom from 0.5x to 10x, pan, and a reset control below the viewer. Verify the controls with real pointer input.

## Deliverables

Return a self-contained site folder with:

- `index.html`, CSS, JavaScript, and local assets;
- `paper.manifest.json` for scenes and calibrated interactive media;
- `paper.evidence.json` for claim-to-source traceability;
- an `assets/` directory containing extracted or generated media with provenance recorded;
- a directly openable `index.html`, an optional development-server command, and a validation report.

Keep external runtime dependencies local when the result must work offline. If licensing or access prevents embedding an asset, preserve the citation and render a clearly labeled alternative rather than fabricating it.

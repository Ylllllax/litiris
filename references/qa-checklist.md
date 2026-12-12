# Quality checklist

## Evidence

- Title, authors, DOI, venue, and year match the exact PDF.
- Every material claim resolves to an evidence-ledger entry and valid page/section.
- Author conclusions and editorial synthesis are visibly distinguished.
- Units, statistics, sample sizes, caveats, and null results are preserved.
- Asset provenance and usage status are recorded.

## Narrative

- The opening states the research question without overstating impact.
- Research history follows the Introduction or separately verified cited works.
- Methods lead causally to results; results lead to interpretation.
- Limitations and uncertainty receive a real scene or equivalent disclosure.
- Scene count reflects the paper rather than a template quota.

## Historical literature

- Every interactive history entry maps to a verified primary citation or is explicitly labeled as an unverified lead.
- Title, authors, year, venue, DOI, and access links agree across the focal paper's reference list and at least one authoritative bibliographic source.
- The card distinguishes what the historical paper found from why the focal paper cites it.
- Publisher, DOI, repository, and lawful open-access links are stable HTTPS URLs; no search-result URL is used as the destination.
- Embedded historical summaries remain available offline; external links are the only network-dependent action.
- Historical images have explicit provenance and reuse status. If reuse is unclear, omit the image and keep the source link rather than copying a figure.
- Closing a literature panel restores focus to its originating prompt; Escape, outside click, and the visible close control behave consistently.

## Narrative visualizations

- Background/Introduction and Discussion were reviewed for relationships that become materially clearer as a timeline, flow, comparison, or evidence map; no diagram was added only for decoration.
- Every node maps to valid evidence IDs and includes a readable source line; every connection uses a relation strength supported by the paper.
- Paper-authored visuals and editorial synthesis are visibly labeled and cannot be mistaken for one another.
- Chronology, ordering, quantities, rankings, causal arrows, and mechanism steps are never inferred beyond the source.
- Discussion visuals keep direct observations, author interpretations, competing explanations, limitations, and open questions distinguishable.
- Hover, focus, click, touch, arrow keys, Home, and End expose equivalent node content; the visual remains understandable without motion or color.
- The visualization has a localized accessible label, visible provenance, readable text fallback, and sufficient contrast in every reactive background state.

## Navigation and transition

- Double-clicking `index.html` from the extracted folder loads the complete experience without a local server.
- `manifest-data.js` and `paper.manifest.json` contain the same manifest.
- The browser document is not a long scrolling page.
- Overflow remains inside the active scene; every localized line can be reached by vertical wheel, touch, and keyboard scrolling.
- Previous, next, direct chapter, keyboard, wheel, and touch routes stay synchronized.
- Wheel navigation is debounced, does not fire while manipulating media, and does not change scene before the active scene reaches its vertical boundary.
- Outgoing content blurs, scenes cross-dissolve, and incoming content resolves without flashes.
- Deep links or URL state restore the intended scene when implemented.
- `prefers-reduced-motion` removes nonessential motion without removing information.

## Figures

- Highest-fidelity lawful source was used; labels and legends remain readable.
- Every crop includes complete axis titles, units, tick labels, panel labels, and legends, with no caption prose or adjacent-column text.
- The interaction component's hit box matches the visible media rectangle rather than the containing frame or letterboxed whitespace.
- Wheel input zooms only while the pointer is over that component; moving into prose/empty space or continuing past a zoom limit immediately restores page scrolling or scene navigation.
- The image enters free movement from its inline position without a click, backdrop, pop-out, or visual jump; zoom and pan are not clipped by the inline scene frame.
- While the image is free, its vacated inline frame is visually transparent and its caption is hidden without causing layout reflow; reset restores both.
- The point beneath the cursor remains stable during zoom, drag follows the pointer, and reset restores the exact inline home state while remaining visible throughout inspection.
- The figure can shrink below 1x, be parked beside prose, and still retain a reachable reset control and a visible edge at every scale.
- Scientific coordinate values match known ticks at plot corners and midpoints.
- Log/reversed/multi-panel axes are tested independently.
- Uncalibrated figures expose no coordinate readout and never report pixel or normalized coordinates.
- Right-click toggles the readout only in the figure.
- The displayed asset retains the source figure's original white background, colors, contrast, antialiasing, and pale marks.
- Cursor-centered zoom, pan, reset, and edge containment work at min/max scale on wide, tall, and short viewports.

## 3D

- Model checksum and conversion provenance are recorded.
- Center-fixed rotation is stable from every drag start point.
- Unlimited orientation, 0.5x–10x zoom, cursor-centered zoom, pan, and exact reset work.
- Clipping planes, lighting, materials, units, and handedness are correct.
- Large assets show progress and do not freeze navigation.

## Visual and accessibility

- Text and images are borderless and remain legible over every background state.
- UI labels are at least 14 px; body copy is at least 16 px.
- Chinese and English use language-appropriate title scale, tracking, line height, and line length; neither locale is clipped at the shortest tested viewport.
- Hover interactions have keyboard focus and touch equivalents.
- Focus is visible, semantic landmarks exist, and screen-reader order follows scene order.
- Contrast remains sufficient in all reactive background states.
- No control hint sits inside or covers scientific data.

## Performance

- Animate only transform, opacity, filter, or GPU-backed scene properties where practical.
- Avoid layout reads/writes inside pointer loops; batch updates through `requestAnimationFrame`.
- Pause hidden-scene animation and release unused textures/models.
- Test rapid navigation, resize, background-tab return, and WebGL context recovery.
- Record tested browser, viewport, input devices, and known limitations.

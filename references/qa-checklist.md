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
- Scientific coordinate values match known ticks at plot corners and midpoints.
- Log/reversed/multi-panel axes are tested independently.
- Right-click toggles the readout only in the figure.
- Cursor-centered zoom, pan, reset, and edge containment work at min/max scale.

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

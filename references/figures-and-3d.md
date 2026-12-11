# Figures, coordinate probes, and 3D assets

## Figure fidelity

Inventory the PDF objects before rendering pages. Prefer, in order:

1. original supplementary SVG/PDF/EPS;
2. embedded vector paths converted to SVG without changing geometry;
3. original embedded raster stream;
4. a high-resolution crop rendered from the PDF page.

Keep panel labels, legends, axis labels, units, error bars, annotations, the original background, and the original color relationships. Do not remove a white background, recolor neutral marks, or redraw a figure for theme matching. A figure may sit on its own white surface above the atmospheric page background; scientific fidelity takes priority over visual blending.

When a page crop is necessary, derive its bounds from the PDF layout: include the complete outer labels and a small safety margin, but stop above the caption's measured top edge. Visually inspect both the full-resolution crop and a thumbnail. A crop that loses an axis title, unit, panel label, or legend—or includes any caption prose—must be corrected before site assembly.

## Coordinate calibration

Scientific coordinate readout requires a calibration object:

```json
{
  "plotRect": {"left": 0.13, "top": 0.08, "right": 0.96, "bottom": 0.86},
  "x": {"min": 0, "max": 120, "scale": "linear", "unit": "ms"},
  "y": {"min": 0.001, "max": 10, "scale": "log10", "unit": "a.u."}
}
```

The rectangle uses fractions of the untransformed media bounds. Convert pointer coordinates through the inverse pan/zoom transform before mapping into the plot rectangle. Implement linear, log, reversed, categorical, and date axes explicitly; never approximate a log axis as linear.

If a multi-panel figure has different axes, define a calibration per panel and activate only the panel under the pointer.

Store a single panel as `media.calibration` or multiple panels as `media.calibrations`. Each multi-panel calibration uses the same structure and may include an `id` or localized `label`. Do not create approximate calibration merely to enable the interaction. When any required axis, panel boundary, tick interpretation, or log mapping remains uncertain, omit `coordinateMode` and all calibration fields; the viewer must not display pixel or normalized coordinates as a fallback.

The in-figure pointer becomes a small dot. The readout follows beside it but flips sides near the edges. Right-click toggles readout visibility and suppresses the native context menu only inside the figure. Place the control hint and reset control below the figure.

Figure zoom must:

- preserve the media point under the pointer while scaling;
- use a standalone interaction component whose rectangular hit box is fitted to the actual rendered media bounds rather than its layout frame or transparent/letterboxed area;
- route the wheel to figure zoom only while the pointer is over that transformed component; leaving it or scrolling farther at a zoom boundary immediately restores page scrolling or scene navigation;
- enter a freely positioned viewport layer directly from the inline image without a click, modal backdrop, automatic pop-out, or visual jump;
- make the vacated inline frame transparent and temporarily fade its caption so no pale placeholder rectangle remains; keep the layout footprint stable to avoid reflow, and restore both on reset;
- constrain scale to a documented range appropriate to resolution, including a useful value below 1x so the figure can be parked beside the prose;
- pan by direct pointer-following drag across the full viewport at any active scale;
- allow the inspected figure to cover narrative text temporarily;
- keep the reset control visible while the figure is free and restore scale, translation, probe state, and inline placement predictably;
- never allow the figure to disappear irretrievably offscreen.

## 3D source handling

Look for publisher supplements, repositories, data/code availability statements, embedded 3D annotations, PDB/mmCIF, glTF/GLB, OBJ, STL, PLY, VTK, volumetric data, or domain-specific formats. Record checksums and attribution.

Prefer a lossless or well-documented conversion into glTF/GLB for the browser. Preserve units, vertex precision, normals, material channels, animation, hierarchy, and coordinate handedness. Use Draco or mesh quantization only when the error is measured and acceptable for the scientific purpose.

## 3D interaction contract

Use a proven arcball/trackball-style controller or a custom controller with equivalent tests. Required behavior:

- rotation target is the model's computed center and does not jump to the initial pointer location;
- repeated drag allows unrestricted orientation, including upside-down inspection when scientifically appropriate;
- zoom is 0.5x–10x relative to the fitted home view and keeps the point under the pointer visually stable;
- pan uses a distinct, conventional gesture and does not change the rotation target accidentally;
- pointer capture prevents drag loss outside the canvas;
- resize does not alter orientation or clipping unexpectedly;
- double-click or the control below the viewer returns to the exact home transform;
- loading, unsupported format, and WebGL-loss states are visible and recoverable.

Use level of detail, progressive loading, GPU-friendly materials, and worker-based decoding for large models. Do not decimate a scientific surface merely to meet an arbitrary mobile budget; provide a deliberate quality mode or a static fallback.

Test with mouse, precision touchpad, and touch when those inputs are in scope. Confirm that page navigation does not trigger while the pointer is actively manipulating a figure or model.

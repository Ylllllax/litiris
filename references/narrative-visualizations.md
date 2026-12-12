# Narrative visualizations

Use a narrative visualization when a relationship is materially easier to understand visually than through another paragraph. Background/Introduction and Discussion are the highest-value locations, but visualization is not mandatory when the paper provides only a single claim or the prose is already clearer.

## Choose the smallest useful form

For Background or Introduction, prefer:

- `timeline` for dated milestones or a clearly supported conceptual progression;
- `flow` for a sequence of observations, changing assumptions, or a research pipeline;
- `comparison` for schools of thought, populations, instruments, or competing prior findings;
- `evidence-map` for a research gap emerging from several constraints.

For Discussion, prefer:

- `flow` for a mechanism or interpretation chain explicitly supported by the paper;
- `comparison` for competing explanations or agreement/disagreement with prior work;
- `evidence-map` for results, interpretations, counterevidence, limitations, and open questions;
- `timeline` only when the Discussion itself makes an important temporal sequence.

Do not use a diagram merely to decorate a scene. A single fact, a simple definition, or a result already carried by a source figure normally needs no editorial visualization.

## Provenance and scientific restraint

Every structured visualization must declare `provenance` as either `paper-authored` or `editorial-synthesis` and display a localized `provenanceLabel`. Use `paper-authored` only for a faithful reconstruction of an explicit diagram in the source. Use `editorial-synthesis` for any structure assembled from prose, even when every node is individually sourced.

For every node:

- include one or more `evidenceIds` that resolve to `paper.evidence.json`;
- provide a human-readable source line such as `Paper p. 4 · Discussion, para. 2`;
- preserve uncertainty, exceptions, null results, and limitations;
- use only relationship strength supported by the source.

Never invent dates, ordering, rankings, quantities, effect sizes, causal arrows, or mechanism steps. Prefer relation labels such as “is associated with,” “is consistent with,” “supports,” “challenges,” or “constrains” when causality is not established. External-literature claims need their own verified evidence entries and must remain distinguishable from the focal paper's results.

## Manifest form

```json
{
  "type": "visualization",
  "variant": "evidence-map",
  "provenance": "editorial-synthesis",
  "provenanceLabel": {"zh-CN": "编辑性综合", "en": "Editorial synthesis"},
  "ariaLabel": {"zh-CN": "讨论证据关系图", "en": "Discussion evidence map"},
  "items": [
    {
      "id": "observed-result",
      "label": {"zh-CN": "观察结果", "en": "Observed result"},
      "title": {"zh-CN": "论文直接报告的结果", "en": "What the paper directly reports"},
      "body": {"zh-CN": "简洁解释。", "en": "Concise explanation."},
      "source": {"zh-CN": "论文第 6 页 · 图 3", "en": "Paper p. 6 · Fig. 3"},
      "evidenceIds": ["claim-result-03"],
      "tone": "discovery"
    }
  ],
  "connections": [
    {
      "from": "observed-result",
      "to": "author-interpretation",
      "relation": {"zh-CN": "支持", "en": "supports"}
    }
  ],
  "caption": {"zh-CN": "关系图说明。", "en": "Relationship-map note."}
}
```

Supported variants are `timeline`, `flow`, `comparison`, and `evidence-map`. Supported atmospheric tones are `discovery`, `tension`, `constraint`, and `synthesis`; tone is expressive UI metadata, not scientific encoding. Do not rely on color alone to convey meaning.

## Interaction and accessibility

- A node must reveal the same content on pointer hover, keyboard focus, click, and touch selection.
- Arrow keys move between nodes; Home and End jump to the first and last node.
- Keep node labels readable without interaction and expose the selected detail as live text.
- Provide a localized `ariaLabel`, visible provenance, and a prose-equivalent caption or relation list.
- Background response may reinforce the selected node, but must not reduce contrast or replace the foreground explanation.
- Honor `prefers-reduced-motion`; selection and information must remain intact when transitions are removed.

## Layout guidance

Keep editorial visualizations borderless and typographic so they remain distinct from source figures. Prefer a small number of meaningful nodes: three to seven for a timeline or flow, two to six for a comparison, and three to eight for an evidence map. Split larger arguments across scenes rather than shrinking text or building an unreadable graph.

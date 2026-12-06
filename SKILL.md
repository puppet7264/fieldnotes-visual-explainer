---
name: fieldnotes-visual-explainer
description: Create grounded interactive visual explanations from a topic using either a physical-object or abstract-system route. Produces portable standalone HTML with a deterministic model, storyboard, controls, and model-verified prediction checks. Use when asked to visualize or explain how an object, machine, phenomenon, algorithm, protocol, or system works.
license: MIT
compatibility: Node.js 18+, no npm dependencies.
metadata:
  version: "1.0.0"
---

# Fieldnotes Visual Explainer

This is an original Agent Skill, not a port of another project's source. Its implementation, schemas, runtime, scripts, templates, examples and illustrations are independently authored. The broad workflow idea is to route a topic, couple a model to an explanation, and validate the artifact.

## Workflow

1. Identify the topic and audience. Ask only if ambiguity would change the factual or visual model. For named real machines/biology, verify important physical layout and quantities against authoritative sources; cite material claims in `sources`. State assumptions and uncertainty; never invent measurements.
2. Route to `physical` for objects, machines, organs or observable physical phenomena; route to `concept` for algorithms, data structures, protocols, software, math or abstract systems. For mixed topics choose the user's emphasis and say why.
3. Scaffold in the requested output folder (do not overwrite): `node scripts/new-lesson.mjs <slug> --topic "<prompt>" --dir <folder> [--engine physical|concept]`. If omitted, inspect the suggested deterministic route and correct it when context warrants.
4. Read `references/lesson-contract.md` and `references/visual-grammar.md`. Build one pure `simModel(params,variant,t)` used by the scene, telemetry and challenge. Author 5–7 causal storyboard beats. Use original SVG diagrams and source factual claims.
5. Run `node --test <folder>/model.test.mjs`, `node <folder>/build.mjs`, and `node scripts/validate-lesson.mjs <folder>`. Fix errors. Inspect rendered HTML in a browser where available; static checks alone are not visual QA.
6. Report output, route, model, controls, assumptions, sources, validation/inspection status and limitations honestly.

## Quality bar

- Prefer an explanatory scene that changes with the story and meaningful controls, not a static infographic.
- Use bounded parameters with units; model output must be deterministic, finite and JSON-compatible.
- Include a prediction challenge checked from the model, not a DOM guess.
- Report 2–4 telemetry values computed from that same model. Do not hardcode conflicting numbers.
- Label qualitative illustrations as such; they are not engineering or scientific simulations.
- Keep controls keyboard operable, include accessible labels, honor reduced motion, and handle missing data safely.
- Do not copy another project's code, images, prose, or distinctive branding.

## Commands

```sh
node scripts/new-lesson.mjs help
node scripts/validate-lesson.mjs <lesson-folder>
node --test <lesson-folder>/model.test.mjs
```

See `examples/lru-cache/` for a complete example.

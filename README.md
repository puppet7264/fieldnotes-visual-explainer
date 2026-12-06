# Fieldnotes Visual Explainer — Agent Skill

An original skill repository for generating grounded, step-through visual explanations from a topic prompt. It routes a topic, encourages research for material facts, builds a pure explanatory model, authors an interactive storyboard, then validates and delivers a standalone HTML lesson.

Inspired by the general problem-solving goals of [Aaryan1524/Visualize](https://github.com/Aaryan1524/Visualize)—topic routing, model-driven visuals and stepwise teaching—but independently implemented. No upstream source code, images, or distinctive branding are included.

## Use as a Skill

Copy this repository folder into the skills directory supported by your coding agent, or direct the agent to `SKILL.md`. Invoke naturally, e.g. “Explain TCP handshaking as an interactive visual lesson.” Requires Node.js 18+; no npm packages.

## Generate and validate

```sh
node scripts/new-lesson.mjs tcp-handshake --topic "TCP three-way handshake" --dir /tmp/tcp-handshake --engine concept
# Have the agent fill the model, scene and lesson contract.
node --test /tmp/tcp-handshake/model.test.mjs
node /tmp/tcp-handshake/build.mjs
node scripts/validate-lesson.mjs /tmp/tcp-handshake
```

Open the generated `dist.html` in a modern browser. Output is a single self-contained HTML file with no remote requests.

## Included runnable example

```sh
node --test examples/lru-cache/model.test.mjs
node examples/lru-cache/build.mjs
node scripts/validate-lesson.mjs examples/lru-cache
```

See `SKILL.md`, `references/lesson-contract.md`, and `references/visual-grammar.md`.

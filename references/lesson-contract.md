# Lesson data and model contract

Each lesson folder has `lesson.json`, `model.mjs`, `scene.mjs`, `build.mjs`, `runtime.mjs`, and `model.test.mjs`.

`lesson.json` fields: lowercase slug `id`; user topic; `engine` (`physical`/`concept`); title/audience; explicit assumptions and `sources:[{title,url,claim}]`; numeric defaults in `params`; bounded controls `{id,label,min,max,step,unit}`; optional variants with named default patches; 5–7 beats `{tab,title,narration,focus,sim,challenge?}`; and 2–4 telemetry formatters `{id,label,formatSrc}`. Challenge shape: `{prompt,options,answerIndex,checkSrc,successText}`. The check function is `(sim,params,variant)=>boolean`, and the builder derives which option is correct from the model result and answerIndex.

`model.mjs` exports pure `simModel(params,variant,t=0)`. No DOM, mutation, random, fetch or wall clock. It returns plain JSON-compatible values. Compose defaults → selected variant → control values → beat patch. Do not override variant-specific values with beat-specific state.

`scene.mjs` exports `renderScene(sim,params,variant,beat,theme)` and returns inline SVG markup. Escape user-derived text. No scripts, handlers, `foreignObject`, or remote resource links.

The build embeds lesson, model and scene into one self-contained HTML file. Controls, scene, telemetry and prediction use the same computed model. The artifact is explanatory, not a professional engineering simulation.

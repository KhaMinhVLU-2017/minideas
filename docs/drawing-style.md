# How Minideas drawings look

Every panel has a drawing: a 320 × 220 picture, turned into a pencil sketch on paper at build time, with real text on top. The sketch gives it the look, so don't aim for a polished infographic: dense icons, gradients and exact charts look wrong once they're pencilled. What makes a drawing work is the idea it shows and the shared vocabulary below. Readers meet the same colours, shapes and characters on every shelf.

The models to copy are **Building with Claude** for showing tools and code, **AI Fundamentals** for a picture that builds up over an idea's panels, and **Outliers** for books. Drawing names below are in each topic's `draw.js`; the code side (helpers, `max`, `halo`, `on`) is in [adding-content.md](adding-content.md). The pictures on this page are rendered from the real drawings by `node tools/drawing-examples.mjs`; re-run it after changing one of them.

## One point, shown

- A drawing shows the panel's one point as a scene; the text explains it. Don't repeat the heading inside the picture.
- The drawing must agree with the text. If the text says a query finds everyone in Toy Story, the query in the drawing names Toy Story.
- The first panel is also the home tile and the link preview, so its drawing has to make sense without the rest.

## Show the real thing

- **Tools and code:** a terminal or editor window with the three dots, a file under its path, the real command, JSON or frontmatter, with the line that matters highlighted in yellow (`agTerminal`, `skillFile`, `ccAgentFile`, `ccHookJson`).
- **Data:** a table with real-looking rows (`table` in AI Fundamentals), a chart whose axes say what they measure, with error shown as red segments between point and line (`errPlot`).
- **Books:** the book's own numbers, drawn faithfully (`outBirthMonths`, `outHours`, `outIQ`).

![A skill file with its description line highlighted, a hooks settings file, and a table of messy data with the bad cells outlined](drawing-style/real-thing.webp)

## A cast, and a running example

- **Claude** is the blue robot with a red spark (`bot` in Building with Claude). A model or "the AI" in general is a blue box or a blue brain.
- **People:** stick figures (`fig`) when they're doing something, a plain head and shoulders when they're the user or the reader, a row of coloured busts for a crowd.
- **Running examples** come back across panels and ideas: the shop with a discount applied twice in `cart.js`, order 418, error E-1042; the house prices; "Con mèo nằm trên…"; Tom Hanks and Toy Story. A new idea in a topic reuses its examples before inventing new ones.
- **In Vietnamese, localise rather than translate:** names, places and money the reader knows (Alice becomes Lan; the made-up book "The Slow Drip" by Anna Kessler becomes "Giọt đắng" by Trần Minh Khang).

![Claude as a blue robot in a tool-use loop with a customer, stick figures walking, running, cycling and playing golf, and one writer against a crowd of readers](drawing-style/cast.webp)

## Colours mean something

| Fill | Text | Means |
| --- | --- | --- |
| coral `fc` | `cor` | wrong, blocked, an error, a removed line, the costly way |
| mint `fm` | | right, allowed, passed, done |
| yellow `fy` | | the focus: the key line, the current step, the result |
| blue `fb` | `blu` | Claude, the model, a prediction; in a comparison, the better way |
| tint `ft`, paper `fk` | `mut` | containers, and everything else |

In a comparison, the worse side's label is coral and the better side's blue ("dài: bị đọc lướt" against "ngắn: được làm theo"). When nothing is better or worse, colours can tell kinds apart (the three built-in subagents in `ccAgentKinds`), as long as one thing keeps one colour across panels.

![Permission rules in mint, yellow and coral for allow, ask and deny, and a short CLAUDE.md marked followed in blue against a long one marked skimmed in coral](drawing-style/colours.webp)

## Layouts that recur

- **Two halves:** a faint dashed line down the middle (`L(160, 12, 160, 208, "dash thin faint")`), each half with a bold coloured label and a small grey line under it (`agRules`, `skillDesc`, `readMore`, `agPlug`).

![A vague skill description marked too vague against a specific one marked gets matched, and nine tangled connectors against six through MCP](drawing-style/two-halves.webp)
- **A flow** left to right with arrows; **a loop** as a cycle around whoever runs it (`agLoop`, `mlLoop`); **numbered steps** with small circled numbers (`mcpBuild`, `toolEditor`).

![The agent loop as a cycle around Claude, the machine-learning lifecycle with the train and test steps highlighted, and three numbered steps to build an MCP server](drawing-style/flows.webp)
- **A picture that builds up:** one drawing with a step argument, used for every panel of an idea; each panel highlights its step and leaves the rest dashed or pale, so the eye goes to what changed (`nested`, `errPlot`, `fitPlot`, `table`, `mlLoop`, `pyramid`). Use it when an idea walks through the stages of one thing.

![The same house-price plot four times: the points, then the model's line, then the errors as red segments, then the errors as squares](drawing-style/build-up.webp)
- **Verdicts:** a coloured chip in a corner ("học vẹt", "học hiểu" in `fitPlot`), a tilted stamp ("bịa ra" in `madeUp`), a strikethrough for what's rejected (the last `table`).

![A wiggly fit tagged too fussy, a chatbot's made-up book recommendation stamped made up, and a data table with a doubtful row struck through](drawing-style/verdicts.webp)

## Words in a drawing

- Labels are short; the panel's text does the explaining. A drawing can end with a one-line takeaway along the bottom (small and grey, or small and bold) when the picture needs it. A picture that builds up usually doesn't.
- **No bullet lists.** A list of points inside a drawing reads like a slide (`shlPaperKindle`, `adapt`). Put the list in the text and draw one of its items as a scene.
- `max` only estimates width, at about half an em per character. Bold labels and Vietnamese run wider, so leave about a tenth of the space spare, and look at the rendered sketch in both languages: labels have run into each other or across a divider in drawings that set `max`.

## Books

- Draw the reviewer's own images: the captain and the co-pilot (`outPlanes`), the herders and the farmers (`outHonor`).
- Where the author drew something, show their picture as a photo rather than redrawing it (Steal Like an Artist's good theft and bad theft chart).
- A drawing adds no claim the reviewer didn't make.

![From Outliers: a captain and a first officer in a cockpit, hockey players by birth month, and herders against farmers](drawing-style/books.webp)

## Check it

Put every drawing of the stack on one contact sheet and look at it in light and dark, in each language. The `review-stack` skill checks drawings against this page.

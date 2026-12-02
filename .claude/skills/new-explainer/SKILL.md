---
name: new-explainer
description: Add a tech explainer to Minideas, an illustrated card stack for a general curious reader. It can be a new standalone idea, a new collection, or a new idea in an existing collection, from a topic, the owner's slides or notes, or a contributor's draft. Plans the stack as a learning path first, then writes stack.js, the words in each language and the drawings, and checks them. Use when asked to add, write or turn something into an explainer, topic, stack or idea on the Tech shelf.
argument-hint: "[topic, source file or draft] [slug]"
---

# Adding an explainer

Read these first, and follow them over anything here that seems to disagree:

- "An explainer" (and "A collection" if relevant) in `docs/adding-content.md`: the file format.
- In `CLAUDE.md`: "Writing explainers", "Vietnamese text", "Drawing pitfalls" and "Adding things → Idea".
- A finished topic to copy: `src/tech/graph-databases/` (standalone) or `src/tech/ai-fundamentals/` (collection).

## 0. Where you're working

- `git remote -v`: if `origin` is `duyhthai/minideas`, you're working for the owner: work on `dev`, commit there, and never merge into or push `main` (every push to `main` goes live). If there's an `upstream` remote, this is a contributor's fork: start a branch from `upstream/dev`.
- The dev server may be running on port 4321 (`lsof -i :4321`). Never kill it, and don't run `npm run build` while it runs. To build without touching `dist/`: `OUT_DIR=<scratch folder> node build.mjs`.

## 1. Settle what it is

Ask about anything below you can't tell from the request. Ask everything in one go.

- **The topic** and the source material: none, the owner's slides or notes, a course, or a contributor's draft. Read all of it.
- **Its form.** Most new explainers are a *standalone idea* (3–12 panels). A *collection* (several stacks that build on each other, in chapters) needs the owner's agreement; a contributor talks to the owner in an issue first. A *new idea in an existing collection* goes in that topic's folder, and needs text in every language the collection already has, because a collection in a language needs all its ideas in it.
- **Credit.** A contributor's collection or standalone idea sets `by` in `stack.js`: their name, or `{ name, url }` to link their site (https). An idea they add to an existing collection sets `by` on that idea in `ideas`. Duy's own leave it out; the build credits them to him. A draft sent through the Suggest form usually has the name and site to show in its `credit` field (“Your name and site”); if it's empty, ask for the name they want shown.
- **Languages.** The owner's stacks go out in both. A contributor can write one, and the other is translated later.
- **A contributor's draft:** keep their explanations and examples, reshape them into panels, and list every change of substance for them.

## 2. Plan the learning path, then stop

Before writing any panel, show an outline: for each panel, a heading, the one point it makes, and a drawing idea. For a collection, the chapters and ideas with a line each. Check it against "Writing explainers" in CLAUDE.md:

- Each panel relies only on earlier panels (and earlier ideas, in a collection). Ask what a reader must already know for each one.
- One running example carried through where possible, with explicit links back ("the same trick as…") and forward.
- It answers what a curious reader would actually wonder, even if the source skips it.
- No vendor catalogues, logo lists or a vendor's own frameworks; no claims that date.
- One scene per panel rather than a list of definitions; each piece of jargon introduced once, plain words first.
- Short cards: about 40–50 words in English (50–65 in Vietnamese). A panel that needs more becomes two panels, each with its own drawing.
- The first panel stands on its own: it's also the home tile and the share image.
- Each drawing idea follows `docs/drawing-style.md`: one point, shown as a scene or the real thing, not a list.
- Chapters are balanced; a chapter with a single idea usually means the grouping came from the source.

Wait for an OK (or changes) before going on.

## 3. Names

- **Slug:** English, lowercase, joined with dashes, the same in every language and never translated. It can't be `home`, `follow` or `suggest`, or a name any collection, idea or book already uses (grep `src/`). A live slug never changes without an entry in `MOVED`.
- **Drawing prefix:** a short one for this topic (`graph` for graph databases). Drawing names, idea slugs and `art` groups share one namespace across every topic and book, so grep for clashes.

## 4. Write the files

Copy `src/tech/graph-databases/` to `src/tech/<slug>/` (a new topic) or work in the existing folder (a new idea).

- `stack.js`: `slug`, `date` (the day it goes on the site: today; tell the owner to change it if it goes live later), `by` (a contributor's name), `panels`, `resources`, optional `related` (suggest one stack to read next). For a collection: `id`, `chapters` and `ideas` instead (see `ai-fundamentals`). A new idea in an existing collection gets its own `date` (today), since it would otherwise show the collection's.
- `en.js` / `vi.js`: `ideas[slug]` with `title`, `gist`, and one `[heading, text]` per panel, plus `art` for the drawing labels and, for a collection, `collections[id]`. Keep the two files line-aligned so they read side by side.
- Vietnamese follows "Vietnamese text" in CLAUDE.md, written as a Vietnamese tech writer would rather than translated word for word, titles especially.
- **Go deeper links:** every page must open without an account. Fetch each URL to confirm it loads and says what the description claims. No vendor training portals behind a login. Name each link after its page’s title, adding “– Site” when the title alone is generic (“Graph database – Wikipedia”); a site’s home page goes by the site’s name. Its `about` line says what’s there; both stay in English in every language, in `stack.js`. Several links to one site shouldn’t all read “Neo4j”.
- **Cross-references:** if this idea refers to another (or another should now point to it), quote titles exactly as they are now, in both languages.

## 5. Drawings

Read `docs/drawing-style.md` first: what a drawing shows, the colours, the cast and the layouts the site reuses. Where the idea walks through the stages of one thing, consider one drawing that builds up over its panels. In `draw.js`, built from the helpers in `src/draw.js` (a helper only this topic needs stays in this file). Every drawing is a 320×220 SVG fragment that receives the language's labels as `lb`. Follow "Drawing pitfalls" in CLAUDE.md: `max` on any label that can run long in Vietnamese, `halo` on labels over lines, `on` for text on coloured fills, word chips as `R(..., 6)` plus `T` at about 0.52em per character, no ← → in labels.

## 6. Put it on the shelf

A new topic goes at the front of `SHELF` in `src/tech/index.js`, unless the owner wants it elsewhere. A new idea in a collection takes its place in the collection's `ideas`.

## 7. Check it

1. The build is the check: wait for the dev server to rebuild (or use `OUT_DIR`) and fix everything it lists.
2. Put every panel's drawing on one contact sheet and screenshot it in both themes and both languages (see "After visual changes" in `CLAUDE.md`). Look at each picture: labels clear of edges and lines, nothing overlapping, Vietnamese fitting.
3. Screenshot the stack and the home page at about 1100px and 390px wide, in Vietnamese too.
4. Read the stack start to finish as a newcomer would: does each panel make sense with only what came before?

## 8. Get a review

Run the `review-stack` skill once, with the slug and the choices the owner made along the way, so it doesn't flag them again: `review-stack <slug> decisions: <…>` (add `source: <path>` for a contributor's draft). It runs in its own context and sees only the files, not this conversation.

Fix what's clear-cut (a label that overflows, a word from the Vietnamese list, a stale cross-reference) and rebuild. Leave judgment calls (reordering, cutting a panel, retitling) for the owner. Don't run it again on your fixes; the owner can.

## 9. Finish

- **For the owner:** one commit on `dev` that says what the explainer covers. Don't merge into `main`.
- **For a contributor:** commit on their branch, push to their fork and open a pull request into `dev` (`gh pr create --repo duyhthai/minideas --base dev`).

Then report: what was added, what the review found and what you fixed, the judgment calls it left for the owner, any other choices to revisit, and that the Vietnamese should be read by a native speaker before it goes live.

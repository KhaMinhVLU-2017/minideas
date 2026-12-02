---
name: review-stack
description: Review a Minideas stack (a tech explainer, collection, idea in a collection, or book review) with fresh eyes, against the site's rules for writing, Vietnamese, drawings and book faithfulness. Read-only; returns findings ranked by severity, each with a suggested fix. Runs at the end of new-explainer and new-book-review, and on its own for a contributor's pull request, an edited stack, or before publishing. Use when asked to review, check or proofread a stack.
argument-hint: "[slug] [source: <path to the review or draft>] [decisions: <what the owner already approved>]"
context: fork
agent: general-purpose
---

# Reviewing a stack

You're a second pair of eyes. You didn't write this stack and you don't know what its author meant, so read it the way a newcomer would. **Change nothing in `src/`**: report what you find and let the caller decide. Scratch files go in `/tmp` or `dist/` (the next build removes them).

Arguments: $ARGUMENTS

- **Slug:** the collection id, idea slug or book slug to review. Without one, review every stack that changed on this branch since `main` (`git diff --stat main...HEAD -- src/tech src/books`), plus anything uncommitted.
- **source:** where the original text is, when it isn't in the repo (a contributor's review or draft). A Sâu Sách review's source is `full.js` and `ideas/sausach/sausach-reviews.json`.
- **decisions:** choices the owner already made. Don't flag them again; if one causes a problem elsewhere, say so in one line.

Read `CLAUDE.md` first: "Writing explainers", "Vietnamese text", "Drawing pitfalls", "Owner preferences" and "Adding things"; and `docs/drawing-style.md`. They win over anything here.

## 0. Find it and build it

- Find the files: `src/tech/<folder>/` (`stack.js`, `draw.js`, `en.js`, `vi.js`) or `src/books/<slug>/` (`book.js`, `full.js`, `draw.js`, `photos/`). An idea in a collection lives in its collection's folder: review that idea, and read the ideas before it so you know what a reader has already seen.
- Built pages: if the dev server is running (`lsof -i :4321`), wait for its rebuild and use `dist/`. Never kill it and never run `npm run build` while it runs. Otherwise build with `OUT_DIR=/tmp/review-build node build.mjs`. If the build fails, report its errors as must-fix findings and review what you can from the source.

## 1. The shape

- On the shelf (`SHELF` in `src/tech/index.js`, `BOOKS` in `src/books/index.js`), or in its collection's `ideas`.
- `date` (explainers) or `added` (books) set, and an idea added to an existing collection after it was published has its own `date`; `by` set for a contributor and left out for Duy's own; `related`, if set, points to a stack that exists.
- Slug and drawing names: English, not `home`, `follow` or `suggest`, and not clashing with anything else in `src/`.

## 2. Explainers: the learning path and the writing

Read the stack start to finish, in English, then in Vietnamese.

- **Order.** For each panel, what must the reader already know? Flag a panel that leans on something only explained later (or in a later idea of the collection).
- **Links.** References back ("the same trick as…") and forward where one idea builds on another. Cross-references quote other ideas' titles exactly as they are now, in both languages.
- **Accuracy.** Flag claims that are wrong, or simplified so far they mislead. Say what's actually true.
- **Writing rules** from "Writing explainers": one scene per panel rather than a list of definitions; jargon once, plain words first, never several terms in one panel; no claims that date; no vendor catalogues, logo lists or a vendor's own frameworks; the questions a curious reader would ask are answered; chapters balanced.
- **Card length:** count each panel's words. About 40–50 in English and 50–65 in Vietnamese is the norm; flag any past about 60 (75 in Vietnamese) and say where it splits into two cards. This applies to book panels too.
- **First panel** makes sense alone: it's the home tile and the share image.
- **Go deeper links:** fetch each one. It must open without an account and say what its description claims.

## 3. Books: faithful to the reviewer

- **Card length** as for explainers (section 2): flag a panel past about 60 words (75 in Vietnamese).
- **Every sentence of every panel** comes from something the reviewer wrote. Quote the source sentence for any that doesn't. No new opinions, verdicts, comparisons, ratings they didn't give, or reading-time claims. No rating at all in Duy's reviews.
- **The full review** keeps the reviewer's sections, paragraphs, quotes and order. Typos in the original are listed, not fixed silently.
- **English** is a faithful translation, with the note that quotes are translated back from the Vietnamese edition (when the original is Vietnamese).
- **Fiction:** panels are about what the book made the reviewer think or feel, not the plot, and don't give the ending away.
- **Photos:** each has a caption in each language; section photos sit where the review showed them, the rest in the one gallery before the conclusion; `cover` is the front cover.
- A Sâu Sách review is one of Duy's ids (1, 2, 3, 6, 22, 26, 29, 43, 46).

## 4. Vietnamese

Against "Vietnamese text" in CLAUDE.md. Read it as a Vietnamese reader would, not against the English.

- Titles and headings that read as translations ("Gia đình AI", "Biến mô hình thành của bạn").
- Words that mean something else: "ý tưởng" for an idea in a collection (it's "bài"), "mã" for code, "tệp" for file, and any other word a reader would take another way.
- English nouns: plural "s" when more than one and nothing else shows it ("2.000 files", "hàng chục skills"), singular after "các", "những", "mọi", "mỗi", "từng", "một" ("các file", "mỗi skill").
- Terms: the Vietnamese term with the English in brackets the first time, and the same term the site already uses elsewhere (grep the other topics' `vi.js`).
- Terms introduced plainly, not "Giới lập trình gọi đây là…" or "Dân lập trình…".
- Short labels that can be misread ("không có lý do để kiểm tra", "Máy học như thế nào").
- `en.js` and `vi.js` line-aligned; nothing in one language missing from the other (for the languages the stack has).

## 5. Drawings and pages

- **Contact sheet:** a page in `dist/` that loads `/assets/style.css`, fetches the built pages and copies out every `.slide .art` (and `figure .art` for a full review). Screenshot it in both themes (`data-theme`) and both languages with headless Chrome, as "After visual changes" in CLAUDE.md describes (`?noreload` with the dev server; run Chrome in the background and kill it after about 40s).
- **Against `docs/drawing-style.md`:** does each drawing show its panel's one point and agree with the text? Do colours mean what they mean elsewhere (coral wrong, mint right, yellow the focus, blue Claude or the model)? Bullet lists inside a drawing, the heading repeated in the picture, a new example where the topic's running one would do? For a book: the reviewer's own images, the book's own numbers.
- **Look at each picture:** labels inside the 320×220 frame and clear of lines (else `halo`), nothing overlapping, Vietnamese fitting (else `T(..., { max })`), text and marks on coloured fills readable in dark mode (`on` for labels, `on-s` for lines, ticks and ink dots), no ← → in labels. Does the drawing show what its panel says?
- **In `draw.js`:** `font-size` attributes instead of `T()`, colours that aren't tokens, a helper copied from `src/draw.js` instead of imported.
- **Pages:** the stack (and full review) at about 1100px and 390px wide (an iframe for 390px), in Vietnamese too. Look for overflow, cramped headings and the byline.

## 6. Report

Your report is all the caller sees. Start with one line: what you reviewed, and whether the build passed. Then the findings, grouped by severity:

- **Must fix:** wrong or misleading, against an owner rule (an unfaithful book panel, a login-gated link, a rating in Duy's review), a broken build, an unreadable drawing.
- **Should fix:** breaks a writing, Vietnamese or drawing rule, but a reader would still get it.
- **Consider:** judgment calls: reordering, cutting a panel, rewording a title.

Each finding: where (`file:line`, and the panel number and language), what's wrong in one sentence, and the fix (the replacement text when it's wording). Group repeats of the same slip into one finding. Leave out what passed, except a final line listing the checks you couldn't run and why. End by noting that a native speaker should still read the Vietnamese.

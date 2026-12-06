# Research Notes

My research journal, published at **https://aysilacengiz.github.io**.

## Run it on your computer

```bash
npm install      # first time only
npm run dev      # then open http://localhost:4321
```

## Write a new post

1. Make a new file in `src/content/notes/`, for example `my-new-post.md` (no spaces in the name).
2. Paste this at the top and fill it in:

```markdown
---
title: My new post
date: 2026-12-06
status: Draft
topics: [Cryptography]
abstract: One or two sentences shown on the homepage.
---

Write your post here.
```

`status` must be one of: `Draft`, `Working Note`, `Progress Update`, `Published`.

## Useful syntax

| What | How to write it |
| --- | --- |
| Maths | `$x^2$` in a sentence, or `$$ ... $$` on its own lines |
| Numbered equation | add `\label{eq:name}` inside `$$ ... $$`, link to it with `$\eqref{eq:name}$` |
| Definition / theorem / proof box | `:::definition[Title]{#def-name}` … `:::` |
| Link to a box | `:ref[def-name]` |
| Footnote | `text[^1]` and, at the end, `[^1]: the note` |
| Citation | list the paper under `references:` at the top, then write `:cite[key]` |

## Publish

```bash
npm run build                      # check the site builds
git status                         # check what will be uploaded
git add .
git commit -m "Describe the change"
git push                           # GitHub builds and publishes the site
```

## Change my name, links or intro text

Edit `src/site.config.mjs`.

---
# 1. Copy this file into src/content/notes/ and rename it, e.g. my-new-post.md
#    (the file name becomes the web address: /notes/my-new-post/).
# 2. Fill in the lines below. Lines starting with # are notes to you; delete them.

title: My New Post
date: 2026-12-10              # today's date, YYYY-MM-DD
# updated: 2026-12-20         # remove the # when you revise the post later
status: Draft                 # Draft | Working Note | Progress Update | Published
topics: [Cryptography]        # one or more, e.g. [Cryptography, Number Theory]
abstract: One or two sentences that say what this post is about.

# While hidden is true the post is NOT on the live site, but you can still
# see it with `npm run dev`. Change it to false when you want it published.
hidden: true

# Papers you cite with :cite[key]. Delete this block if you cite nothing.
references:
  - key: gordon1984
    authors: J. Gordon
    title: Strong Primes are Easy to Find
    venue: Advances in Cryptology — EUROCRYPT ’84, Lecture Notes in Computer Science 209, Springer
    year: 1985
    url: https://doi.org/10.1007/3-540-39757-4_19
---

## Introduction

Write normal text here. Cite a paper like this :cite[gordon1984].
Inline maths goes between single dollars: $n = pq$.

## A definition and a theorem

:::definition[Name of the definition]{#def-example}
A **word in bold** is what you are defining.
:::

:::theorem[Name of the theorem]{#thm-example}
The statement goes here.
:::

:::proof[]
The proof goes here. It ends with ∎ by itself.
:::

Link to a box by its id: :ref[def-example].

## A numbered equation

$$
a^{p-1} \equiv 1 \pmod{p}
\label{eq:fermat}
$$

Refer to it with $\eqref{eq:fermat}$.

## A side note

This sentence has a note in the margin.[^1]

[^1]: The note text goes here.

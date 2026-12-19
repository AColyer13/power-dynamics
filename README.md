# Architecture of Influence

A library on power dynamics, Machiavellian literature, and strategic influence, edited for Adam Colyer. The site treats influence as something to decode and defend against: historical texts, game-theoretic mechanisms, and psychological research, in a clinical voice.

The homepage headline and manifesto are fixed copy. Every analysis uses the same four parts: The Principle, The Mechanism (Why it Works), The Historical / Real-World Case Study, and The Defense (The Antidote).

## Run locally

```bash
npm install
npm run dev
```

The dev server listens on [http://127.0.0.1:4317](http://127.0.0.1:4317).

```bash
npm run lint:content
npm run build
```

`npm run build` runs the content lint before the Next.js build. Articles are MDX files in `content/articles`, read at build time and statically generated.

## Add an article

1. Create `content/articles/your-slug.mdx`. The filename is the URL slug.
2. Add frontmatter:

```yaml
---
title: "A precise title"
description: "One or two sentences a reader can use as a standfirst."
category: canon
published: "2026-11-11"
sources:
  - id: short-id
    citation: "Full citation, at least a sentence long, with edition and page or locator when you have one."
    url: "https://example.org/the-source"
---
```

`category` is one of `canon`, `playbooks`, `defense`, or `sources`. `published` is `YYYY-MM-DD` in quotes, so it stays a string. Include at least two sources. Use `url` only for a real `https` link.

3. Write the body as exactly these four headings, in this order, with nothing else at heading level 2:

```markdown
## The Principle

## The Mechanism (Why it Works)

## The Historical / Real-World Case Study

## The Defense (The Antidote)
```

Use `###` for any smaller heading. Each part needs real prose (the lint rejects a section under 80 words). Link other analyses with root-relative paths such as `/articles/anchoring-1974`.

4. Tone. Clinical and observational. Do not use the words alpha, mindset, or matrix. Do not use exclamation points. The lint checks articles, the homepage copy, the category descriptions, and user-facing strings in the interface.

5. Evidence. Quote The Prince and Gracián only from a public-domain edition you have open, and cite it. Paraphrase copyrighted books such as Greene's. Do not invent quotations, dates, or statistics. Put the works you actually used in `sources`.

6. Run `npm run lint:content` and `npm run build`.

## The seeded library

| Article | Category |
| --- | --- |
| Law 3: Conceal Your Intentions | The Canon |
| The Prince, Chapter XVIII: Faith, the Fox, and the Lion | The Canon |
| Gracián: Intentions in Cipher | The Canon |
| Anchoring: The Number That Moves the Estimate | Behavioral Playbooks |
| Auditing Manipulative Framing | Defense & Counter-Strategies |
| Axelrod and Hamilton, 1981: What the Tournament Showed | Primary Sources & Research |

## Stack

Next.js (App Router), TypeScript, Tailwind CSS, and shadcn/ui. MDX is compiled on the server with `next-mdx-remote`. Search is a static shell plus a request-time filter over the generated library. Dark appearance is the default. A header control switches to light. Both palettes are built for WCAG AA text contrast.

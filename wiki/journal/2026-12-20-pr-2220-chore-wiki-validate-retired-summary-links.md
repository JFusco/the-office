---
pr: 'https://github.com/jfusco/the-office/pull/2220'
issue: 'https://github.com/jfusco/the-office/issues/2219'
issues: ['https://github.com/jfusco/the-office/issues/2219']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2220: chore(wiki): validate retired summary links

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- chore(wiki): validate retired summary links
- fix(wiki): parse retired links as Markdown
- fix(wiki): handle retired link edge cases
- chore(graphify): exclude bundled parser

## Files

- `.graphifyignore`
- `scripts/wiki/check.cjs`
- `scripts/wiki/lib/retired-links.cjs`
- `scripts/wiki/lib/vendor/markdown-it-LICENSE.txt`
- `scripts/wiki/lib/vendor/markdown-it.cjs`
- `scripts/wiki/lib/wiki-graph.cjs`
- `wiki/.wiki-kit.json`
- `wiki/INDEX.md`
- `wiki/topics/context-wiki-and-ci.md`

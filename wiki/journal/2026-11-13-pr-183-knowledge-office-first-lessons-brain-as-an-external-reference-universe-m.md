---
pr: 'https://github.com/jfusco/the-office/pull/183'
topics: []
plans: []
draft: github-reconciliation
---

# PR #183: Knowledge: Office-first lessons, Brain as an external reference, universe Map, smooth load-in

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(knowledge): keep general Brain guidance out of Office lessons
- feat(knowledge): open on Lessons and show Brain as an external reference
- feat(knowledge): draw the Map as a small universe
- feat(knowledge): ease content in instead of popping it onto the screen
- fix(knowledge): address implementation review findings
- test(knowledge): let entry fades finish before accessibility scans
- fix(knowledge): keep the Brain opt-in on refresh and cluster by top-level domain
- chore(graph): refresh the code map for the knowledge rework
- Merge origin/main into knowledge/universe-map
- chore(graph): rebuild the code map after merging main

## Files

- `docs/knowledge-loop.md`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/cli.ts`
- `server/knowledge/activity.ts`
- `server/knowledge/brain-overlap.ts`
- `server/knowledge/knowledge-outbox.ts`
- `server/knowledge/lesson-brain-audit.ts`
- `server/knowledge/lesson-commands.ts`
- `server/knowledge/retrospective-facts.ts`
- `server/knowledge/retrospective-prompt.ts`
- `server/knowledge/run-retrospective.ts`
- `server/knowledge/weekly-rollup.ts`
- `src/knowledge/Activity.tsx`
- `src/knowledge/ActivityTimeline.tsx`
- `src/knowledge/BrainWorkspace.tsx`
- `src/knowledge/LessonCard.tsx`

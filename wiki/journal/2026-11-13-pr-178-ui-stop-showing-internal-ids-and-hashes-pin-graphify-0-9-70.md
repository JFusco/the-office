---
pr: 'https://github.com/jfusco/the-office/pull/178'
topics: []
plans: []
draft: github-reconciliation
---

# PR #178: UI: stop showing internal ids and hashes; pin Graphify 0.9.70

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(ui): stop showing internal ids, commit hashes and session ids
- chore(graph): pin Graphify 0.9.70 and re-baseline the map

## Files

- `.agents/skills/graphify/SKILL.md`
- `AGENTS.md`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `src/conversations/Conversation.tsx`
- `src/health/ITFollowUps.tsx`
- `src/health/ServiceHealthPanel.tsx`
- `src/knowledge/ActivityTimeline.tsx`
- `src/knowledge/AssignmentKnowledge.tsx`
- `src/knowledge/BlockerFollowups.tsx`
- `src/knowledge/LessonsPanel.tsx`
- `src/knowledge/Library.tsx`
- `src/knowledge/TechnicalDetail.tsx`
- `src/knowledge/content/EvidencePacket.tsx`
- `src/knowledge/content/RecordedEvidence.tsx`
- `src/knowledge/map/MapView.tsx`
- `src/office/Inspector.tsx`

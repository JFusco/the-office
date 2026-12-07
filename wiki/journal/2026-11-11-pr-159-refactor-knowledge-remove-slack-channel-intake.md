---
pr: 'https://github.com/jfusco/the-office/pull/159'
topics: []
plans: []
draft: github-reconciliation
---

# PR #159: refactor(knowledge): remove Slack channel intake

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- refactor(knowledge): remove Slack channel intake from the Office
- merge: bring Harper teaches (with main) into the Slack intake removal
- test(knowledge): move the exits and brief tests onto the source fixture
- merge: bring main into the Slack intake removal
- refactor(knowledge): delete the one-time lesson migrations
- test(knowledge): cover link-read outcomes and drop unused bindings
- Merge remote-tracking branch 'origin/main' into knowledge/g-remove-slack-intake

## Files

- `docs/slack-intake.md`
- `server/cli.ts`
- `server/conversations/slack.ts`
- `server/knowledge/activity/intake-status.ts`
- `server/knowledge/activity/page.ts`
- `server/knowledge/artifacts/upload.ts`
- `server/knowledge/assignment-view.ts`
- `server/knowledge/brain/note-page.ts`
- `server/knowledge/brain/reader.ts`
- `server/knowledge/digest.ts`
- `server/knowledge/digests/authorship.ts`
- `server/knowledge/digests/independent-evidence.ts`
- `server/knowledge/digests/intake-authorship.ts`
- `server/knowledge/digests/outbound-body.ts`
- `server/knowledge/digests/outbound.ts`
- `server/knowledge/digests/private-body.ts`
- `server/knowledge/digests/reconcile-authorship.ts`
- `server/knowledge/drop-lesson-grading.ts`
- `server/knowledge/knowledge-snapshot.ts`
- `server/knowledge/lesson-rewrites.ts`

---
topics: [delivery-and-recovery]
plans: [2026-12-02-qualify-ui-design-brain-numbered-wiki-prs-ea5c47054d.md]
issue: 'https://github.com/JFusco/the-office/issues/1055'
---

# UI Design Brain numbered wiki PRs

The UI Design Brain generator puts the merged parent number in the branch, PR title and body. It stages wiki Markdown and its own catalog graph at `scripts/graph/data/graph.json`. The Office now recognizes that combination for numbered PRs in this repository. It verifies the source merge, bot identities, exact head, complete changed paths and ownership of any linked tracking issue before adoption. Both sides of a rename must qualify. The catalog graph follows ordinary tree comparison during supersession.

The generator logs record parent #110 producing PR #165 at `7ccb685` and parent #108 producing PR #166 at `b3d8595`. Isolated tests reproduce those two shapes through adoption and merge qualification. The project and release owners check each original outbox after deployment. [Run for PR #165](https://github.com/JFusco/ui-design-brain/actions/runs/46907075358) · [Run for PR #166](https://github.com/JFusco/ui-design-brain/actions/runs/46907196690)

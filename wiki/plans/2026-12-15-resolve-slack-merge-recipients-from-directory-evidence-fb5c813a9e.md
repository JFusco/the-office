---
status: "partial"
executed: true
evidence: ["server/conversations/slack/resolve-recipient.ts"]
source_tool: "codex"
source: "JFusco/the-office#2006"
topics: ["delivery-and-recovery"]
digest: "fb5c813a9e84bc5ea64530950a4cca3c13aee69b28df68ba0ab1f971f03f7a41"
---

# Resolve Slack merge recipients from directory evidence

1. Confirm read-only access to workspace, user search and profile data without sending a message.
2. Resolve uniquely verified first-time and returning GitHub and Jira recipients in the merge queue. Keep the sender, delivery identity and recovery independent. Preserve settings checks, duplicate suppression and evidence for safe read-only retries.
3. Review the implementation, exercise injected directory and sender fixtures, and run the Office gates.
4. Deliver the reviewed candidate through the issue branch. Measure service coverage separately before rollout. Keep later Office experiments separate.

---
status: "implemented"
executed: true
evidence: ["server/conversations/prompts/slack.ts"]
source_tool: "codex"
source: "Office issue 1285 independent plan review"
topics: ["delivery-and-recovery"]
digest: "46235f74bfa8a6528ae091fa044754c7095860f6a6526525d3362ec54f8690b9"
---

# Verify a flattened Slack message through concise history

- [ ] Limit the production edit to `slackVerifyPrompt` in `server/conversations/prompts/slack.ts:13`. Use a complete, separately exposed detailed body directly. When either detailed channel history or a thread flattens the body and preview, direct the existing read-only `slack-verify` worker to call `slack_read_channel` with `response_format=concise`. Pass the verified recipient U ID as `channel_id` for a DM and the exact channel ID for a channel.
- [ ] Use the saved `messageTs` or the provider timestamp established by the existing missing-receipt lookup for a unique message in the delivery window. Set `oldest` and `latest` to narrow timestamp strings strictly before and after it. Select exactly one entry whose `ts` equals the original string, including all fractional digits. An unavailable read, missing match or ambiguous match returns `found=false`.
- [ ] Bind the concise body to the authenticated connected sender, verified destination, workspace, actual conversation ID, exact timestamp and provider permalink. Use metadata from the detailed read only when it identifies that same conversation and timestamp in the same workspace. For a DM, return the verified U ID as `targetId` and the observed D ID as `channelId`. If identity or completeness is uncertain, return `found=false` and leave unavailable fields empty.
- [ ] Return the entire observed body verbatim in `text`, including expanded mentions and the attribution footer. Put only separately observed preview text in `preview`. If the sole observation is still flattened, return the whole string in `text` with `preview` empty. Prohibit splitting or trimming by saved wording or link appearance. Leave normalization and full-body comparison to `comparableSlackText` and `SlackMessages.verify`. Changed, truncated or ambiguous evidence keeps the delivery uncertain without a resend.
- [ ] Update only the `slackVerifyPrompt` entry in `tests/fixtures/cec-prompts.golden.json:32`. Inspect the rendered wording for both fallback triggers, tool arguments, exact timestamp selection, identity binding and uncertain outcomes. Require the `slackSendPrompt` entry at line 31 to match its baseline byte for byte. Run `pnpm build` and `pnpm test` locally or through hosted Quality. `tests/unit/cec/prompts/cec-prompts-golden.test.ts` pins the rendered instructions. The existing cases in `tests/unit/conversations/prompts/slack.test.ts` must confirm a complete matching body with a separate preview and keep appended preview text, sender additions and identity mismatches uncertain.
- [ ] After implementation, follow `wiki/MECHANICS.md` to archive the executed plan under `wiki/plans/`, update its ledger, add a dated entry under `wiki/journal/` and update `wiki/topics/delivery-and-recovery.md`. Record the actual verification results. Cite the supplied CMS #247 match and Office #1277 confirmation only as historical context. Run `node scripts/wiki/build-graph.cjs` followed by `node scripts/wiki/check.cjs`.

---
status: "implemented"
executed: true
evidence: ["src/contracts/office-time.ts"]
source_tool: "codex"
source: "JFusco/the-office#1291"
topics: ["office-ui-and-telemetry"]
digest: "4a41bf12d5bae308645fc73dc0e2121890bf2df91d14ee43a15b784f03fe49d3"
---

# Show local dates and times throughout the Office

1. Share one America/New_York formatter between browser and server code. Distinguish exact instants, local calendar dates and recurring schedules.
2. Use it in Office-authored UI, messages, reports and CLI prose while preserving machine-readable timestamps, provider receipts and quoted history.
3. Show package eligibility before long check details. Keep old diagnoses readable and show the observed cutoff when eligibility is unknown.
4. Verify deadline precision, DST, day boundaries, stale diagnoses and the rendered queue and ticket.

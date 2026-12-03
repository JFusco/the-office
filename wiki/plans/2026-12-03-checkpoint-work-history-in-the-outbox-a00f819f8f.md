---
status: "implemented"
executed: true
evidence: ["JFusco/the-office#1155, src/conversations/Outbox.tsx"]
source_tool: "Codex"
source: "Office #1155 Outbox checkpoint work history"
topics: ["delivery-and-recovery"]
digest: "a00f819f8f1d78d0ed97f21e63635539a458c40f99ac9efbc0d73ff23d17b906"
---

# Checkpoint work history in the Outbox

- Locate an open PM follow-up by its full checkpoint action ID in the existing Outbox. Read the matching stopped checkpoint from the full project snapshot, including older checkpoints that the Daily checkpoints panel does not display.
- Use the existing follow-up summary and detail. Keep the saved stop in its existing detail position. Show the visible maintenance linkage or describe its absence as unverified work history. An unavailable linked record also leaves history unverified. Keep rendering read-only.
- Verify the existing Outbox with an open checkpoint older than five newer records. Branch two histories from the same synthetic file-backed Store, save a linked worker in one, then cold-restore it. Require the same open, unverified presentation when the current evidence matches. Cover positive linkage and missing linked rows.
- Review the isolated candidate independently and verify through the serialized local gate and hosted Quality. The historical checkpoint remains with Morgan under the existing hold in JFusco/the-office#1132.

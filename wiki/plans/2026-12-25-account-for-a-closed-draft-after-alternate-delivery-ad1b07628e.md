---
status: "implemented"
executed: true
evidence: ["tests/unit/delivery/recovery/owner-completion/alternate-publication.test.ts"]
source_tool: "codex"
source: "Office issue #2356"
topics: ["delivery-and-recovery"]
digest: "ad1b07628eb1bc041376ac41b4a9667a309867698bfdd147be4a276528e347f8"
---

# Account for a closed draft after alternate delivery

Support alternate-publication only on an explicit source-closed preparation decision. Match the published draft and its two verified publication effects against the retained candidate. Read both PR identities and the latest closing event twice. Preserve the checkout and reject uncertain or competing work.

Preserve existing holds and local work. Use isolated fixtures, review the scoped diff and require green checks before merge.

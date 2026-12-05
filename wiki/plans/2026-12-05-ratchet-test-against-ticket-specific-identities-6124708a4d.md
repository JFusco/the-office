---
status: "implemented"
executed: true
evidence: ["JFusco/the-office#1333; tests/unit/tooling/ticket-identity-ratchet.test.ts"]
source_tool: "repository"
source: "Issue 1333 implementation plan"
topics: ["delivery-and-recovery"]
digest: "6124708a4d7e8d7b519364fc31f8fe31f7a8e7ec3f6639c69eab4e9e4dd8e743"
---

# Ratchet test against ticket-specific identities

Add one unit test that pins, per `server/` file, the count of UUID literals, literal
ticket keys and comparisons of a project id against a string literal, together with
the field count of `TicketJob` and the keys of `RESUME_ROUTES`. The test fails when a
count rises or a new file gains one, and passes when a count falls. Keep the pins in a
JSON file beside the test so a change to them shows in review. State the rule in
`AGENTS.md` under the file standards. Change no file under `server/` or `src/`.
Prove each kind of addition fails before delivery.

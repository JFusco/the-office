---
status: "implemented"
executed: true
evidence: ["tests/unit/triage/change-reply.test.ts"]
source_tool: "repository"
source: "https://github.com/JFusco/the-office/issues/1344"
topics: ["releases-and-incidents"]
digest: "d3b2ac5c6950a4953b99e8fc4003a1380a9439658aef2aed56914578d19e3ed2"
---

# Send Morgan's reply schema in a form the provider accepts

## Problem

Every chat with Morgan failed before the model started. `ReplySchema.pickupChange` was a
discriminated union of objects, which converts to JSON Schema `oneOf`. The provider's strict
response schema refuses `oneOf`. The local guard that exists to catch such a schema checked only
that every property is required, so its test passed.

## Change

1. `server/triage/settings.ts`: `TriageChangeReply`, one flat strict object, and `triageChange`,
   which turns a reply into the stored change.
2. `server/conversations/conversations.ts`: `ReplySchema.pickupChange` uses the flat object.
3. `server/conversations/team-conversation-pump.ts`: converts before `configureTriage`.
4. `server/delivery/intake/pickup.ts`: the triage chat instruction names the flat shape.
5. `server/workers/structured-output.ts`: `assertStrictOutputSchema` refuses `oneOf`.

## Not in this change

The five-minute retry of a failure that cannot change, and the IT investigation opened for
each one.

## Verification

Type-check, the triage, conversation and worker unit suites, and hosted PR Quality.

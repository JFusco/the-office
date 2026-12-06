---
title: Morgan's reply schema was refused by the provider
date: 2026-12-05
topics: [releases-and-incidents]
plans: [2026-12-05-send-morgan-s-reply-schema-in-a-form-the-provider-accepts-d3b2ac5c69.md]
issue: 'https://github.com/jfusco/the-office/issues/1344'
issues: ['https://github.com/jfusco/the-office/issues/1344']
---

Every chat with Morgan failed on Dec 5 before the model started. The provider answered
`'schema.properties.pickupChange.anyOf.0.oneOf' is not permitted when strict is true`.
Commit `6a2d8f29` that morning had made `ReplySchema.pickupChange` a discriminated union
of two objects, and a discriminated union converts to JSON Schema `oneOf`.

One project recorded 286 failed `conversation-readback` runs that day, about one every
five minutes, and more than 400 IT investigations in the same hours. Nothing in the failure could change
between attempts.

`assertStrictOutputSchema` (`server/workers/structured-output.ts`) exists to fail such a
schema locally. It checked only that every property is required, so `ReplySchema` passed
its test. It now also refuses `oneOf` and names the path.

The reply now carries one flat object with both fields present,
`{enabled, assignee}` (`TriageChangeReply` in `server/triage/settings.ts`). The pump turns
it into the stored `TriageChange` before `configureTriage`, which still refuses an enable
without an account. The stored rule and the Settings route are unchanged.

Review run `59530b11` added two things. An enable with a blank account is refused when the
reply is parsed, as the union did, so no part of that reply is saved first. The GitHub chat
prompt (`server/github/github-context.ts`) still told Morgan to return `{enabled,status}`,
the shape the triage change retired that morning; it now gives the same instruction and
current selection as the Jira chat.

Left alone: the retry of a failure that cannot change, and the investigation opened for
each one. The provider's refusal of `format: uri` on Dec 1 was the same class; the guard
does not check formats, because many schemas that never reach a model use them.

Issue: [JFusco/the-office#1344](https://github.com/JFusco/the-office/issues/1344).

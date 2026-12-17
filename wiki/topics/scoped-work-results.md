# Read-only work results

A paired local viewer can request recorded outcomes for one selected GitHub project. The [route](../../server/office/http/work-results.ts) checks the explicit selectors against the resolved store. It never returns a dashboard, chats, worker descriptions, arbitrary error text or links. The existing loopback listener, same-origin rule and local-account trust boundary remain in place. Another process on this machine can also make local reads. The project selectors identify a scope and confer no authenticated identity.

Delivery jobs and explicit maintenance ancestry establish incident identity. A worker report, a review finding, and a hosted check on a matching commit remain distinct. None establishes that the underlying behavior was fixed. Routine successes are suppressed. Older history, unresolved ancestry and incomplete scans may leave gaps. The result covers up to 90 days, 100 incidents and 128 KiB. Checks require recent observations within 15 minutes.

The route has no scheduling or delivery effects. Removing the route makes clients display an unavailable feed. No stored state needs to be reverted.

An active retry can retain its queue time after work starts. A source diagnosis alone cannot establish that a replacement was accepted. The [repair projection](../../server/office/work-results/repair.ts) checks attempt identity, candidate and chronology before reporting a recovery event.

The [worker timeline](../../server/office/work-results/worker.ts) starts no earlier than the job request. A job update time by itself cannot establish when a writer completed a fix. A scheduled retry needs a compatible lifecycle and dated evidence before it can count as recovery.

A maintenance incident keeps its checkpoint identity. If a retry would move an already independent failure under a different incident, the projection excludes the ambiguous history and its dependents and marks coverage incomplete. A backdated retry cannot use its timestamp to overrule its own recorded ancestry. Explicitly linked retries can continue at the same instant a prior stop ended. Unrelated incidents remain visible.

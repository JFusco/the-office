# Feature planning and engineering lessons

Feature Discovery produces a reviewable brief. Feature Planner turns an approved brief into implementation-ready tickets with acceptance and verification requirements. The original two-stage model landed in PR #39.

Harper's knowledge loop began as a broader continuous-learning plan. Later deliveries reduced it to demand-driven lessons, retained evidence, and explicit curation outcomes. Use the knowledge-loop document for the current contract and the archived plan for the historical proposal.

Harper reviews intake blockers and changes to prior decisions. Ordinary first pickups remain in the listener history. [Intake learning](../journal/2026-12-03-routine-intake-learning.md)

Harper hands each blocker follow-up to Morgan as one read-only diagnosis at a time, and sends another only when what is due changes. A stopped maintenance run is keyed on its own stop (status, stage and end time), not on its error text: each read-back rewrote that text in new words and earned another paid diagnosis of the same block. Joe chose one diagnosis per stopped run on 2026-11-25, even when a later read-back finds a different write unverified: Morgan's read-back is that diagnosis. A changed prerequisite reaches Morgan through the run that replaces it ([maintenance stop key](../journal/2026-11-26-maintenance-handoff-stop-key.md)).

Harper's maintenance retrospectives use the original request ID to read project session inventory. The worker retains the daily or weekly maintenance label for display. Project coverage supplies context while assignment ownership remains unverified ([maintenance retrospective inventory](../journal/2026-12-01-maintenance-retrospective-inventory.md)).

Ellis reads Morgan's operational handoffs on the IT lane with a claim of his own. His reply returns to Morgan's original conversation. A positively identified historical lane refusal uses one exact-message operator admission. [Ellis handoff decision](../journal/2026-12-05-ellis-conversation-handoff.md)

Brain’s nightly author and independent reviewer apply the current public-note rule even when a retained handover permits historical accounts. [Publication rule](../journal/2026-12-04-brain-publication-scope.md)

The Office uses the assignment scope and question to select advice. A citation records what a worker named. Only an independent check of accepted evidence can establish a confirmed method. A second repository with distinct inputs and a verified workflow is required for sharing. [Learning and retrieval decisions](../journal/2026-12-13-office-learning.md)

Employees investigate opportunities in quiet time and can hold project discussions. Personal observations stay scoped. Independent evidence supports growth, and a separate future grant controls limited delivery. [Employee memory and project discussions](../journal/2026-12-13-employee-initiative.md)

## Routine completions and blocked maintenance

[Issue 2011](https://github.com/JFusco/the-office/issues/2011) groups compatible completions when they are already due. A shared call keeps two distinct evidence catalogs and two results. A blocker still gets its own brief. Morgan's next maintenance check starts from the last conclusion and open effects. Historical conclusions cannot authorize a write or substitute for fresh provider evidence.

## Evidence

- [Feature planning](../../docs/feature-planning.md) and [knowledge loop](../../docs/knowledge-loop.md)
- [Feature planning rollout](https://github.com/JFusco/the-office/pull/39), [initial Harper rollout](https://github.com/JFusco/the-office/pull/102), and [demand-driven revision](https://github.com/JFusco/the-office/pull/177)

[Harper’s private Brain suggestions](../journal/2026-12-18-harper-preview.md) use fictional engineering work. The demo has no path to publish advice. Run `pnpm exec vite build --mode harper-preview --outDir .qa/harper`, then `node --import tsx tests/browser/fixture-server.ts --port 46271 --dist .qa/harper`. In the synthetic Office, open Brain → Lessons → Brain suggestions. Never serve that build from the installed Office. The default build omits the preview.

The [isolated retrospective preview](../journal/2026-12-18-harper-retrospectives.md) uses the same commands. Its fixture server runs one retrospective per sample in a temporary Office store. Only accepted, matching engineering evidence qualifies. Separate synthetic observations support verified outcomes. The preview holds incomplete searches, sets aside exact matches and never puts suggestions into active lessons or Brain. The preview accepts new wording through the existing model call. Tests inject simulated responses, so live suggestion quality remains untested.

[Private feedback and evidence](../journal/2026-12-18-harper-feedback.md) stay in disposable project databases across reloads. Filter by project to change its preview setting. All six switches start off. Open Evidence and coverage to compare the suggested check with any independent observation on the merge. The candidate can differ from the delivered revision. Delivery counts cover the latest 100 retained records per project. Text screening and matching terms alone cannot establish technical relevance or privacy on real work.

[Accepted delivery evidence](../journal/2026-12-18-harper-delivery-evidence.md) now supports the private suggestions panel through ordinary Office handlers. The server and project switches default off. The pilot keeps proposals separate from project lessons and Brain publication.

[Private proposal staging](../journal/2026-12-26-private-harper-proposals.md) requires a separate operator grant. Eligible new previews can stage a bounded reference without a feedback click. The staging operation grants no right to send or publish anything.

[Automatic private submission](../journal/2026-12-26-harper-private-inbox.md) requires independent sender permission when a new eligible proposal is staged. Receipt checks recover interrupted transfers without resending an uncertain write. Brain retains all publication decisions.

[Harper authorization](../journal/2026-12-27-harper-authorization.md) can live outside Git independently of the project databases. An explicit service root selects one project directory for both grants and the signing key. Missing files cannot trigger a fallback to the store.

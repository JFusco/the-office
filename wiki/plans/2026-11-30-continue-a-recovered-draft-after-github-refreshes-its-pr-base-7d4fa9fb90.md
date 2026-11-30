---
status: "implemented"
executed: true
evidence: ["server/delivery/recovery/unsent-draft/continue-published.ts", "tests/unit/delivery/recovery/unsent-draft/continue-published.test.ts"]
source_tool: "codex"
source: "issue 882 reviewed recovery plan"
topics: ["delivery-and-recovery"]
digest: "7d4fa9fb902a27f52f75fe2697d4b8e065df77cbe911d5c041231d4b3af5704f"
---

# Continue a recovered draft after GitHub refreshes its PR base

Office #882 covers CMS #189 incident inc-9c9ad2ce0c21d8c3. The published PR and branch are at Sam's reviewed head 20859fa3, and exactly one verified push matches the integrated candidate. GitHub updated the PR's base observation to the authorized current target 1fa64158. The existing job stopped on its original In progress field revision before creating a final board intent.

1. Reuse the publication guard on a verified registered push. Require unmodified PR/repository/branch identities, actual live candidate and target, current card revision, worker proof and job ownership. Accept either the original PR observation or the exact authorized current target after publication.
2. Provide a single explicit release-bound recovery admission for the existing blocked historical job after a corrective release. Retain original inputs and receipts, restrict to this precise failure with a retired claim, and preserve rollback fences. No writer, model verdict, fresh push or revised target is authorized.
3. Resume via the original scheduler and normal retained publication. Revalidate just before final card mutation; reconcile any attempted board write only through its original mutation identity and provider field revision. Exercise later human edits and changed refs. Let ordinary readiness own subsequent decisions.
4. Use reopened isolated fixtures for publication with a base refreshed after push, restart, one final verified field write, missing evidence and later ref/human movement, and actual progress into normal PR preparation/readiness. Independently review implementation and verify type-check, focused suites and hosted build/unit CI before merge. Require actual activated release, live fresh refs and settled Effects before crediting production.

## Accepted independent review

On c58a15b0 the independent Codex plan reviewer identified two blockers in the draft: historical binaries could qualify their original release after rollback, and an uncertain final board Effect could otherwise lack correlated read-back. Bind the effective loaded hash to the replacement, keep the old hash and immutable grant, and require the new release. If an attempted final board write has a saved correlated mutation reply, use only the original Effect read-back interface to settle its exact field revision. An absent mutation reply or changed revision stays held; do not repeat dispatch.

After the push, validate refs at the final possible asynchronous point before board mutation and before crediting an already-written or no-op move. Check claim, evidence and authority again after awaits. Bind the exact old failure/time, original push and retired claim, no other attempts, unsettled Effects or competing requests; recheck in a transaction after provider reads. Repeating the same admission returns the original disposition without requeuing failed work. Fixtures cover positive and negative outcomes, resumed historical store, one push and final move, rollback, uncertain board response, human and ref races, then normal prepare-pr and lead-pr readiness with an independent result. Preserve original final readiness checks. Quota cutover required separate recorded non-Claude reviews; the configured Claude helpers did not run.

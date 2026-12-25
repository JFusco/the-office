# Which Office runs could use a subscription?

**No live route has been verified by this report.** It uses the [reviewed inventory](model-launches.md) and synthetic evidence. Every row has `authorized: false`. Nothing here changes the scheduler, a worker, an account or an external write.

The [manual subscription command](manual-subscription.md) performs its own checks. It does not accept this report as permission. The manual pilot requires spending controls and omits per-request billing attribution.

## Run locally

From the Office checkout with the pinned Node and pnpm versions, run the [report](../scripts/model-launches/subscriptions.ts).

```sh
pnpm exec tsx scripts/model-launches/subscriptions.ts
pnpm exec tsx scripts/model-launches/subscriptions.ts --trace --examples --summary
```

The first command lists reviewed source sites. A site is a location in code, so several sites can participate in one launch. Unobserved sites, including delegated review, QA, Brain and automation paths, remain **unknown**. The inventory must reconcile before the report runs.

The second command requires the macOS isolation checks. Omit `--summary` to see each site. The trace compares eleven adapter requests with inert commands in a disposable checkout. Two injected queries exercise inventory and model selection. A mismatch or unavailable isolation fails the requested trace. Neither command reads provider accounts or Office job stores.

`--examples` adds a separate `syntheticExamples` section. Each client gets nine examples, including an explicitly simulated positive case, a missing model, stale and malformed checks, a conflicting model, possible paid overage, scheduled work, quota substitution and a helper. These examples never launch a client.

## Read a result

| Result | Meaning |
| --- | --- |
| **Eligible for pilot** | The hypothetical manual, tool-free request and its synthetic checks agree. This is a retrospective comparison. It cannot start a pilot. |
| **Excluded** | A known conflict or disallowed condition exists. Examples include a changed command, a different native model, an API login or a missing provider hard stop recorded as false. |
| **Unknown** | An observation is unavailable, stale, malformed or insufficient. A stub matching the expected command tells us nothing about the native model or login. |

Read `requestedModel` and `requestedEffort` alongside `observedModel` and `observedEffort`. A null value means missing, contradicted or outside the safe display list. The two adapter samples using the invented model name `fixture` exercise selection only. No model performance claim follows from an unverified effort. The login class and age of the overage evidence in milliseconds belong to the matched attempt. The existing estimate in micro-USD, when available, does not establish a charge or a subscription balance.

## Evidence and limits

The [comparison](../server/telemetry/subscription/boundary.ts) snapshots selection before handoff. It uses the final executable, full argument sequence, pinned model and effort, working directory and child environment. It returns limited facts and discards raw values. For the positive example it also checks the reference discussion arguments. Effective configuration and account findings are explicit simulated inputs. The report cannot discover a real binary's hidden defaults, tool access or billing route.

The [projection](../server/telemetry/subscription/report.ts) checks the existing launch-policy receipt against the worker and compares the native settings with the request. It requires a completed diagnostic and matching evidence for permission, an approved trigger, provider-enforced cost controls, model pinning or refusal, and attribution. Checks expire at their stated expiry or after 24 hours, whichever comes first. They must cover the Eastern calendar day of launch. A different client, account, configuration, terms or execution context invalidates the match.

The [parity test](../tests/unit/telemetry/subscription/parity.test.ts) uses the existing worker request check, a claimed readback, an injected command runner and one fake external effect. [Case 20](../tests/unit/telemetry/subscription/compatibility.test.ts) reopens a disposable store, reads an old receipt in both orders and checks that a projected result cannot grant authority. No schema migration or additional receipt is required.

A separate operational decision is required before observing service runs. The account owner must review each provider and each use independently before any live test. The evidence here leaves both real clients unverified.

Roll back by reverting the report, trace comparison, tests and accompanying documentation together. No service or data rollback is needed.

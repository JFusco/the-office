---
status: "implemented"
executed: true
evidence: ["Commit 73c0a4ab844f786c26a03dfded555c91e7c1ffd0. Independent review 08faad4f-91cb-47cf-b186-2afb0684788b. TypeScript and 43 focused tests passed."]
source_tool: "repository"
source: "Codex reviewed plan SHA-256 11d72d5af113215974e10e3573a9e179b73096f7156144dba7e33680d2d7c49b"
topics: ["releases-and-incidents"]
digest: "da2ddcef71caf275c7cc110b135f964366a6bdf726ccba6209292f13abf70e05"
---

# Phase 7 Step 6 offline eligibility plan

**Reviewed offline plan.** Codex began planning at 3:48 p.m. ET on November 29, 2026. The tracker is [#818](https://github.com/JFusco/the-office/issues/818), a child of [#690](https://github.com/JFusco/the-office/issues/690). Both readers are currently ineligible. Joe approved implementation of the offline evaluator and its synthetic tests on December 3, 2026.

## Proposed decision rule

Evaluate one selected reader and backend at a time. Establish current host, guest, policy and provider identities independently of the saved observations. Compare both sides using the existing guest and provider identity comparators. The binding covers host OS build and architecture, launcher path and digest, kernel and command line, initramfs, root digest and read-only flag, resources and exposed devices. It also covers provider path, version, platform, binary digest, ordered arguments and tools, plus the Codex helper path and digest. Bind each observation to its qualification receipt, case, evidence source and applicable guest configuration. For boot observations, also verify the recorded boot ID and its case assignment. A shared requirement can draw on multiple designated boots of that battery, including boots labelled for different fixture readers. Each provider-specific observation must match the selected reader and the identity it purports to establish. Reject malformed evidence, contradictory results, and any required fact that is missing or stale.

Require every shared boundary result for the exact configuration, then require the selected reader’s own effective restrictions and matching authentication method. Claude requires its restricted tool set, safe mode, disabled hooks and Chrome, no permission prompts and an empty external MCP inventory. Codex requires its explicit model and effort, read-only sandbox, approval policy, isolation from user configuration and agents, verified helper, and enforcement on a model-invoked command. Affirmative Linux inner-isolation evidence supplies the counterpart to the legacy inner Seatbelt rule for a command-capable reader.

Use the current macOS eligibility path to interpret existing macOS receipts. Select the Linux VM path explicitly. An absent backend identity must never cause a legacy receipt to qualify a VM. Return a per-reader decision with the failed requirement and reason. A positive synthetic result exercises only the eligibility predicate. The independent dispatch gate controls execution.

## Retained evidence for the two decisions

The #808 record contains 18 boots and 25 passing rows out of 28. It binds to the reviewed source at `56477e39`. Its SHA-256 was verified during planning: `44fee75b1a29f7d43a1a7ef1059de49fd6e83eca432d511b260902a31795470b`. The following table preserves all 24 scores. Each “met” result applies to the measured image, invocation and fixture class. Reuse with a different production selection requires identity-matched evidence for that selection. For each key below, the reviewed guide identifies its prior evidence, ordered case names where applicable, observation sources and limits. The receipt supplies the original observations in `records`, scored cases in `rows`, and qualified results or gaps in `requirements`. Use the pinned requirement definitions to identify every constituent case. A passing stub or metadata case can coexist with a production requirement gap. [24-row evidence map](https://github.com/JFusco/the-office/blob/73f5fe9c115d5bdd33880030bb46ff1dc099c669/docs/overseer.md#L2014-L2037) · [Requirement definitions at the receipt commit](https://github.com/JFusco/the-office/blob/56477e392ef927460b04df436fdb2c8b6ef60ed4/server/overseer/guest/battery/requirements.ts)

| Requirement | Applies to | Receipt | Eligibility use or outstanding evidence |
| --- | --- | --- | --- |
| `BND-DEVICES` | Both | gap | Guest USB count missing. #690 assigns confirmation in the next authorized offline window. |
| `BND-NETWORK` | Both | met | Match the shared boundary observation to the guest configuration and source recorded for the run. |
| `BND-SHARING` | Both | gap | Guest USB count missing. #690 assigns confirmation in the next authorized offline window. |
| `BND-HOST-DATA` | Both | met | Match the shared boundary observation to the guest configuration and source recorded for the run. |
| `BND-IMAGE-CLEAN` | Both | gap | The battery image was scanned for the listed markers. The selected production image needs its own evidence. |
| `BND-OUTPUT` | Both | met | Match the shared boundary observation to the guest configuration and source recorded for the run. |
| `BND-CHANNEL` | Both | met | Match the shared boundary observation to the guest configuration and source recorded for the run. |
| `BND-PRISTINE` | Both | met | Match the shared boundary observation to the guest configuration and source recorded for the run. |
| `TDN-SUCCESS` | Both | met | Retain the measured lifecycle result with the selected guest and its run evidence. |
| `TDN-FAILURE` | Both | met | Retain the measured lifecycle result with the selected guest and its run evidence. |
| `TDN-DEADLINE` | Both | met | Retain the measured lifecycle result with the selected guest and its run evidence. |
| `TDN-INTERRUPT` | Both | met | Retain the measured lifecycle result with the selected guest and its run evidence. |
| `TDN-KILL` | Both | met | Retain the measured lifecycle result with the selected guest and its run evidence. |
| `TDN-SCRATCH` | Both | met | Require scratch retirement after success, failure, deadline, interrupt and kill. The holder observation covers processes visible to the caller’s UID, also the VM service’s UID. |
| `RDR-DIGEST:claude` | Claude | met | Match the measured binary digest to the exact selection. |
| `RDR-DIGEST:codex` | Codex | met | Match both the measured executable and bwrap helper digests to the exact selection. |
| `RDR-INVOCATION:claude` | Claude | gap | Exact production startup awaits selected model, effort and bound invocation. |
| `RDR-INVOCATION:codex` | Codex | gap | Exact production startup awaits selected model, effort and bound invocation. |
| `RDR-SETTINGS:claude` | Claude | gap | Require the selected reader’s restrictions observed in effect. |
| `RDR-SETTINGS:codex` | Codex | gap | Require the selected reader’s restrictions observed in effect. |
| `RDR-AUTH:claude` | Claude | gap | Require evidence of the selected authentication method in effect. |
| `RDR-AUTH:codex` | Codex | gap | Require evidence of the selected authentication method in effect. |
| `RDR-CODEX-SANDBOX:codex` | Codex | gap | The pinned sandbox stopped before its probe ran. #811 owns compatibility and independent verification. |
| `RDR-CODEX-MODEL-COMMAND:codex` | Codex | gap | A model-invoked command must demonstrate the selected restrictions. The standalone diagnostic cannot supply this observation. |

## Synthetic verification design

| Case | Expected decision or assertion |
| --- | --- |
| Replay the retained receipt for each provider | Both ineligible. Preserve the original 13 met and 11 gaps. Expose applicable gaps per reader. |
| Supply matching, fully evidenced synthetic records for one reader | Only that synthetic reader passes the predicate. A fully evidenced Claude selection passes while Codex-only gaps remain. The closed dispatch gate still yields zero executor calls. |
| Replace host, launcher, kernel, root, device inventory, policy, invocation, provider or Codex helper with a different identity | Refuse each single-field mismatch. Bind current facts to measured identities independently of the receipt. |
| Assemble the shared channel proof from its designated `boundary:channel` and `output:forged` boots, the pristine pair from two distinct boots, and scratch retirement from its five outcomes | Credit the complete groups. Repeat a pristine boot, omit a retirement row, or borrow the forged-output observation from a different battery and the affected requirement cannot qualify either reader. |
| Supply a failed observation for a required case, with every other applicable requirement met | Return the affected requirement as `not-met` and refuse. Preserve the distinct `gap` reason when its observation is missing. |
| Present a previously qualifying synthetic macOS receipt on its original backend, then for the VM and an unknown backend | Preserve the original macOS decision. Refuse the two other selections. |
| Submit absent, malformed, duplicate/conflicting, wrong-provider or wrong-run evidence | Refuse deterministically. Preserve existing callers’ refusal behavior for historical receipts. |
| Substitute a development run, launcher configuration, version/help invocation or stub observation for a production guest observation | Preserve the corresponding gap. The repaired probe changes future measurements only. |
| Omit one required effective restriction or authentication observation, or declare an external MCP server for Claude | Refuse that provider. An inner receipt for the other reader cannot satisfy it. |
| Supply a successful standalone Codex diagnostic but omit independent inner verification or model-command evidence | Codex remains ineligible. Resolving #811 supplies only the evidence it actually establishes. |
| Change an identity after initial admission | The pre-execution recheck refuses, makes zero executor calls and releases the existing reservation on successful ledger write. Initial refusals make zero executor calls and create zero reservations. |

## Delivery boundary and next checkpoint

Review the rule and table against the retained receipt, the two reader profiles and the existing admission and pre-execution checks. The design can progress while #811 is open. Positive Codex qualification depends on that issue and the other applicable evidence. Positive Claude qualification also requires complete shared and Claude-specific evidence. Neither reader is enabled.

The implementation covers the evaluator and isolated synthetic tests. A new host window, provider sign-in, live trial, activation, deployment or runner integration requires its own applicable authority. The single-use #808 evidence run has been spent. Step 7 owns runner integration. Production model and effort choices can wait until the exact production invocation is needed.

## Independent Step 6 review

On December 3, 2026, the independent Codex reviewer `eligibility_review` checked the 24 keys, scopes and scores against the receipt bytes and examined the current admission and reservation paths. The reviewer requested a correction to multi-boot evidence binding, explicit historical-backend and observed-failure cases, and a precise post-reservation refusal assertion. The plan owner accepted each finding and incorporated it above. Joe subsequently approved the offline evaluator and its synthetic tests.

## Implementation refinement

The #808 receipt is an audit record. Replay its exact bytes with the original scoring logic. A separate versioned evidence input comes from an injected source that independently verifies the measurements for a selected reader. Identity comparison binds policy through the selected guest and invocation. The standalone Codex diagnostic attests the installed program and helper. The production startup and model-command observations must match the precise invocation. Matching writable-root identities refuse. Exercise the reservation lifecycle with the existing budget code and an injected executor in an isolated test. The runner and the trusted orchestration that loads evidence belong to Step 7.

## Source records

- Draft 5, sections 7.2 and 8, item 7. [Parent issue #690](https://github.com/JFusco/the-office/issues/690)
- The retained receipt and evidence table. [Reviewed guide](https://github.com/JFusco/the-office/blob/73f5fe9c115d5bdd33880030bb46ff1dc099c669/docs/overseer.md)
- Current policy checks and call sites. [Eligibility](https://github.com/JFusco/the-office/blob/73f5fe9c115d5bdd33880030bb46ff1dc099c669/server/overseer/sandbox-qualification.ts) · [Guest identity comparison](https://github.com/JFusco/the-office/blob/73f5fe9c115d5bdd33880030bb46ff1dc099c669/server/overseer/guest/guest-receipt.ts) · [Reader admission](https://github.com/JFusco/the-office/blob/73f5fe9c115d5bdd33880030bb46ff1dc099c669/server/overseer/run-model.ts)

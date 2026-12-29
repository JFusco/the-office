# Offline release comparison

A project can import its pinned plugin and pass its tests while the configured release host runs an older nested copy. This Office pilot demonstrates how to distinguish those outcomes. It uses disposable local fixtures, has no publisher or provider connection and grants no delivery authority.

## Repeat the pilot

With the Office dependencies already installed, run from the repository root.

```sh
pnpm exec vitest run tests/unit/tooling/release-comparison --maxWorkers=1 \
  --reporter=default --reporter=json --outputFile.json=.local/offline-release-comparison.json
```

Expect 13 pairs and 26 passing cases. For each started test, `meta` in its JSON assertion records the simulation label, relative test file, exact case, side, fixture and lock digest, invoking package manager and running Node, even if the trial fails. For host comparisons, `lastResolution` keeps the host, loader and plugin paths and versions from the latest successful load, even if a later assertion or plugin call fails. The `observations` field is added only after the trial succeeds. Keep the full Vitest report local because it includes machine paths. Check the run status, unique file and case matches, both sides and matching fixture digests before comparing observations. Discard partial, stale or mismatched evidence.

The pilot used pnpm 12.29.0 and Node 24.15.0 for both sides. The release hosts, plugins, actions, dependency graphs and historical runtime checks are **simulations**. Node really resolves files, checks signatures and reads and writes a temporary cache. The recorded historical outcomes below come from the December clearance review. These tests exercise the comparisons and cannot establish the state of a publisher, an installed historical package or a hosted runner.

## What the controls showed

The configured host loads a named plugin from its own dependency tree in the model. Both versions can do the requested work, so the test also checks the executing module against the manifest pin. The candidate fails that assertion even when the direct import succeeds. Replacing the observed nested copy with the intended version repairs named lookup. An explicit project path stays correct when the unused nested copy changes. Replacing the active copy fails the same assertion and restoring it passes.

| Historical upgrades | Original verdict | Paired observation or control |
|---|---|---|
| Accessibility Standards #247 and UI Design Brain #230 | Changes required | The modeled host loaded GitHub 12.0.11 against 13.0.0. Both accepted the expected repository and rejected the wrong one. |
| UI Design Brain #232 and Accessibility Standards #248 | Changes required | The host loaded npm 13.2.0 against 14.0.0. Both prepared a private package offline, suppressed publication and rejected a missing manifest. |
| Accessibility Standards #258 | Changes required | The candidate engine excludes consumer Node 24.14.0 but permits publisher Node 26.15.1. The publication-run check rejected a validly signed envelope for a different run, and local signature verification rejected an altered signature. This exercises a synthetic envelope without the original Sigstore publication. |
| UI Design Brain #235 | Unchanged | Notes kept visible work and suppressed marked commits. |
| Accessibility Standards #256 | Unchanged | Host 25 and the host 26 model with a separate core loader handled fixes, features, breaking and mixed histories with frozen tags. |
| Accessibility Standards #249 | Unchanged | The pinned setup-python fixtures selected a complete cached tool and refused an incomplete one. |
| UI Design Brain #238 | Unchanged | Cache action fixtures handled a miss, redundant save, unavailable service and missing key. |
| UI Design Brain #239 | Unchanged | Checkout fixtures selected an exact SHA over main, rejected an outside destination and removed synthetic authorization. |
| UI Design Brain #241 | Unchanged | Setup-node fixtures read 24, 26 and 24 from a version file and rejected a missing file. All four action pairs also rejected the opposite bundle pin. |
| Accessibility Standards #250 | Unchanged | Real Office cacache retained two live entries, reclaimed one orphan once, rejected a missing key and cleared the cache. The base used installed glob 14.0.9. The candidate used a labeled Node glob adapter because historical glob 15 was unavailable. |
| Accessibility Standards #252 | Unchanged | In the simulated frozen graph a matching 13.0.6 request moved from 14.0.9 to 15.0.17. An excluded 14.0.9 request stayed put. |

Ten historical attempts stopped during case selection. UI Design Brain #230 and #235 and Accessibility Standards #248 reached a sandbox failure. Those stops alone establish neither a defect nor success. Five upgrades ultimately needed changes and eight were cleared unchanged. The pilot preserves those verdicts and makes no inference about the original sandbox cause.

## Apply the comparison to separately authorized work

Keep ordinary `verify:ci` discovery for all seven GitHub projects. For each approved disposable revision, inspect the package manager pin, frozen install, release workflow and configuration. Record the actual command, runtime and observed host, loader, plugin path, version and digest. Keep packed consumer and release results separate. Check the installed action bundle or consumer dependency on both sides and prove that the negative control fails for the expected reason. Never publish during comparison.

Reuse the four importers and their pinned `scripts/release/contract-v1.mjs`, `successor-contract.mjs` and `attestation-contract.mjs` cases. Preserve release triggers and inspect the current config on each revision. The December inventory gives starting points.

| Project | Existing suite | What to preserve |
|---|---|---|
| CMS Field Vocabulary | `tests/npm-release.test.mjs` | Main push, explicit npm path and packed consumer coverage |
| Accessibility Standards | `tests/unit/npm-release.test.mjs` | Existing release workflow, explicit plugin paths and distinct scan, package and publisher checks |
| UI Design Brain | `scripts/tests/npm-release.test.mjs` | Quality completion and explicit plugin paths |
| Module Catalog | `test/npm-release.test.mjs` | Main push and observation of both named plugins |

Keep Brain’s knowledge and viewer checks. Brain UI publishes npm from main separately from its manual release. Respect Context Wiki’s distinct pnpm pin. CEC continues to use its Jira and Azure ticket, build, staging and approval process.

## What Harper can share

Share the misleading direct import, the host observation that exposed it, the successful correction and the negative control. Apply this lesson wherever a tool resolves dependencies on behalf of a consumer. Agents can choose another method that demonstrates the same behavior.

If test selection omits an expected file, case or revision, coverage is missing. If an interruption prevents either run from finishing, the comparison stays inconclusive until the cause is known.

Check both revisions in the same environment. An unavailable tool or a sandbox denial that prevents both runs from starting points to an environment problem. If the base passes and only the candidate repeatedly fails to install or load, investigate a possible compatibility regression, such as a higher minimum Node version. A repeatable, unexpected candidate failure at the intended assertion (such as `loaded plugin differs from project pin`) with a passing base and the expected control results demonstrates a regression in the tested scenario.

Missing coverage calls for a relevant test. Environment failures belong with IT. A reproduced defect goes to the PM for an authorized repair. For a future supplemental comparison, retain the original stop and bind identical fixture inputs, exact file and case results, both revisions, worker and independent review to the current candidate. A simulation alone cannot clear a major upgrade.

Keep holds, prerequisites, independent review and merge settings intact. Publisher edits require a successful project pilot and separate approval. This guide approves no new execution capability or lesson. Duplicate proposals and the deferred Accessibility decision remain separate.

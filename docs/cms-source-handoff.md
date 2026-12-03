# Verified CMS source handoff

The Office can record an independently verified CMS 12 release-index gap against an existing source repair issue. The Maintenance drawer shows the registered source, the existing issue, the GitHub assignment at the time it was checked, and the capture times contributing to the handoff. Weekly reports keep their own status and evidence.

The command is disabled unless the CMS GitHub project's startup policy explicitly sets `cmsSourceHandoff`. Its five fields are `repositoryId`, `workflowId`, `producerCommit`, `issueNumber`, and `issueNode`. The policy binds the fixed source to that exact issue in the configured repository and pins an independently vetted evidence producer. The CLI selects only a run and attempt within that policy.

```sh
pnpm office verify-cms-source-handoff --project cms-field-vocabulary --run RUN --attempt ATTEMPT
```

Both selectors use canonical positive decimal text. The direct Office command accepts the same values as JSON strings. Each successful request performs a fresh read of the exact open issue, requires one complete GitHub User assignment, and rechecks the issue hold and project state before writing its local receipt. A retry validates the evidence again and returns the original dated receipt if everything matches. An expired artifact, changed assignment or ambiguous receipt holds the retry and preserves the earlier record. The recorded assignment describes what GitHub returned at that time. The command has no provider write or scheduling action.

## Proposed capture interface

The proposed producer is a dedicated job named `CMS source capture` in `.github/workflows/vendor-doc-freshness.yml`. A successful `Capture CMS source pair` step must come from the vetted workflow commit. The GitHub artifact is named `cms-source-capture-v1-RUN-ATTEMPT-CHECK_RUN_ID` and contains only `cms-source-capture-v1.sealed`.

The producer must verify its actual scanner checkout and obtain its repository, workflow, attempt and check-run identities from the GitHub Actions execution context. It must retain the two approved exact HTTPS responses with their original bytes, request and effective URLs, status, redirect chain, capture time, and SHA-256. The supported pair is the registered Optimizely CMS 12 release-notes index and its 2026 dated release-notes page. The proof requires direct HTTP 200 at both exact URLs with an empty redirect chain and timing within the capture step.

Only the vetted capture job creates and uploads the archive, using the responses from its own approved bounded requests in that attempt. It refuses caller-supplied response bodies and reused archives. The job reports success only after both captures and their attribution to the verified execution complete and the job uploads the resulting archive.

The entry is JSON with `version: 1`, the recipient's SHA-256 fingerprint of its DER SPKI public key, and base64 `key`, `nonce`, `tag` and `ciphertext` fields. The key is RSA-OAEP SHA-256 encrypted to the CMS recipient. AES-256-GCM protects the gzipped UTF-8 payload `{origin, registered, comparison}`. The AAD is the JSON array with these values in order:

```text
"office-cms-source-capture-v1", repository, repositoryId, workflowId,
workflowRef, workflowSha, scannerCheckout, run, attempt, checkRunId, recipient
```

The origin object carries those repository, workflow, checkout and attempt fields. Each response object carries `requestedUrl`, `effectiveUrl`, `status`, `redirects`, `capturedAt`, `sha256` and `html`. Capture timestamps are UTC ISO strings with milliseconds. Each UTF-8 body is at most 2 MiB. The Office opens the envelope only with its separate, owner-only `cms-source-evidence.pem` under the configured CMS project data root.

Office independently verifies the GitHub workflow attempt and check run, artifact identity, download digest and execution window. It confirms the registry, reviewed lock and supported extractor are regular Git blobs at the same verified checkout. A bounded local replay must find a version support policy with zero release identifiers in the registered response and every reviewed identifier on the dated page. Archive encryption keeps bodies confidential. Transport provenance depends on the independently approved producer implementation and verified GitHub execution.

The fixtures exercise the Office contract in isolation. Live use requires Alex's approval of the actual producer and exact source-to-issue association, the approved capture route and separately provisioned CMS recipient. The current workflow retains scan reports and logs. A vetted producer must supply the sealed capture pair. The original weekly observations and holds keep their original dispositions.

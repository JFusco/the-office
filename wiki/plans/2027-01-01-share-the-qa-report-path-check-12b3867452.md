---
status: "implemented"
executed: true
evidence: ["server/store/artifact-containment.ts", "tests/unit/store/artifact-containment.test.ts", "tests/unit/qa/report-evidence.test.ts", "tests/unit/qa/sign-in-wait.test.ts"]
source_tool: "codex"
source: "JFusco/the-office#2725"
topics: ["context-wiki-and-ci"]
digest: "12b3867452290a87acbfde094fc13b81a458240635ae6b00b465dc99191faca4"
---

# Share the QA report path check

## Decision and scope

At 83030776 the report writer and validator duplicate the same physical containment decision. Consolidating it reduces the opportunity for maintenance drift. No incorrect outcome has been reproduced, and the change makes no claim of improved runtime performance or stronger filesystem protection.

The Jira/Azure workflow already exports the equivalent `containedFile` function and imports the QA validator. A reverse import would introduce a cycle. The store domain owns evidence artifacts, so move the existing function unchanged into `server/store/artifact-containment.ts`, importing only `node:fs` and `node:path`. Keep its name and briefly document that it accepts existing descendant paths, including directories. Preserve the workflow's named export and its 22 server importers, including delivery, HTTP and Jira/Azure. Static file serving also uses this comparison. Containment alone does not authorize access.

Share only the physical containment decision. Keep assignment, report retention, authorization, stronger ownership checks, recovery, dispatch and other path policies with their current owners. Introduce no dependency or general filesystem abstraction.

## Implementation checklist

- **Complete independent review before editing code or tests.** Obtain both Opus and Fable reviews and recheck the integrated plan. Confirm the imports and establish the existing QA, workflow and recovery test baseline. Use disposable local directories with guaranteed cleanup and no live providers.

- **Characterize the existing predicate through the workflow export.** Use one matrix in `tests/unit/store/artifact-containment.test.ts`, first through the workflow export, then directly through the owner. Cover nested files and directories, empty and missing candidates, a missing root, the root itself, a same-prefix sibling, broken links, links resolving inside and outside the root, and a linked root. Preserve path-first evaluation, short-circuiting, realpath exceptions and the exact separator comparison, including existing filesystem-root and relative-path behavior.

- **Characterize report saving and validation with the existing QA fixtures.** Reuse the typed fixture in `tests/unit/qa/report-evidence.test.ts` for both operations and the existing retention tests in `tests/unit/qa/save-report.test.ts`. Use an ordinary assigned directory and otherwise valid results. Point `report.json` at existing targets containing the same serialized worker report, first inside and then outside the artifact root. The inside link must allow idempotent saving and validation. The outside link must produce the writer's existing prior-report refusal and the gate's `Saved Office QA report is missing` refusal. Verify that the link and target bytes survive unchanged. For a dangling report link, verify a save throws without creating the missing target. Avoid pinning the operating system error text. Retain the distinct assignment-mismatch, escaped-directory and prior-report checks.

- **Isolate evidence refusals.** Preserve acceptance of valid evidence under the artifact root outside the report directory. An outside artifact cited by a case must produce `Each QA case needs saved current-head evidence`. For the independent-check route, keep all cases backed by valid in-root evidence of another kind and make the only current-head checks artifact resolve outside the root. Expect `Saved focused check output is required`. For the browser route, retain valid case evidence, setup, actor, resources and browser observation, with only the screenshot resolving outside the root. Expect `Real browser, actor, resource and screenshot evidence is required`.

- **Characterize sign-in separately.** In `tests/unit/qa/sign-in-wait.test.ts`, use a valid record target inside the assigned run directory and artifact root. Confirm the ordinary file is accepted and a symlink to that valid record is rejected. Both containment comparisons would allow the target, isolating the regular-file requirement.

- **Move the existing function.** In `server/jira-azure/workflow.ts`, import and re-export the same store binding for local and external callers. In `server/qa/save-report.ts` and `server/qa/report-evidence.ts`, replace the local predicates with direct store imports. In `server/qa/sign-in-wait.ts`, replace only the two `inside` calls on the already resolved filename. Drop `existsSync`, `realpathSync` and `sep` from the workflow and evidence validator. The writer still needs `existsSync` and `sep`. Sign-in still needs `existsSync`. Remove each unused import. Keep the sign-in regular-file check, 20,000-byte limit, both roots, strict schema and error handling.

- **Preserve caller behavior.** Keep the writer's lexical assignment check before directory creation, physical directory check after creation, existing-report check before reading, previous-byte preservation and exclusive creation. Keep report containment outside the JSON-read catch. Preserve case and route-specific evidence roots, comparative validation, refusal text and evaluation order. Add no caching, normalization, exception swallowing or extra I/O. Leave delivery, HTTP, recovery and stronger artifact readers unchanged.

- **Verify the extraction.** Put direct predicate tests in `tests/unit/store/artifact-containment.test.ts` and verify that the workflow exports the same function binding. Rerun the characterization tests and affected suites, including v1 and v2 reports, Jira/Azure and GitHub acceptance and recovery. Check for duplicate QA predicates, new static cycles, changed public consumers or altered ownership checks. Correct or revert the bounded change if any accepted or refused outcome changes.

- **Complete repository verification.** Run TypeScript, `pnpm audit:architecture`, `pnpm check:architecture` and the required wiki discovery and validation sequentially. Document the decision in the wiki, record implementation review and require successful hosted build, architecture and unit checks before merge. No deployment.

The existing checks observe a mutable filesystem at separate instants. This consolidation does not make checking and subsequent file operations atomic. Investigate any independent safety change separately.

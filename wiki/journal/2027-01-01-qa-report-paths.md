---
topics: [context-wiki-and-ci]
plans: [2027-01-01-share-the-qa-report-path-check-12b3867452.md]
issue: 'https://github.com/jfusco/the-office/issues/2725'
issues: ['https://github.com/jfusco/the-office/issues/2725']
---

# One path check for QA reports and evidence

[Issue 2725](https://github.com/JFusco/the-office/issues/2725) followed
the [file organization review](../guides/architecture-audit.md#review-ownership-across-the-project).
The QA writer and validator had separate copies of a rule that could drift.
No incorrect verdict was observed. Opus 5.6 and Fable 5.2 reviewed the
[plan](../plans/2027-01-01-share-the-qa-report-path-check-12b3867452.md) before implementation.

## Where the rule belongs

[The store](../../server/store/artifact-containment.ts) owns the existing
`containedFile(path, root)` comparison. An existing file or directory must
resolve strictly below the resolved root. The [workflow](../../server/jira-azure/workflow.ts)
retains the same export for its 22 existing server importers. QA uses the
store directly because the workflow already imports the QA gate.

[Saving](../../server/qa/save-report.ts) still checks the assigned directory
and preserves existing reports. [Validation](../../server/qa/report-evidence.ts)
still decides which evidence and commit count. The [sign-in reader](../../server/qa/sign-in-wait.ts)
shares only the path comparison. Its regular-file, size, schema and two
root checks remain in place.

A path comparison cannot grant access or guarantee that a later read will see
the same file. Keep the stronger [owned artifact reader](../../server/store/owned-artifact.ts)
for operations that require it.

## Verification

- [Path cases](../../tests/unit/store/artifact-containment.test.ts) ran first
  against the original workflow export and then against the extracted
  function. The [workflow test](../../tests/unit/jira-azure/workflow.test.ts)
  checks that callers receive the same function.
- [Report cases](../../tests/unit/qa/report-evidence.test.ts) used matching
  bytes inside and outside a root and isolated case, check and screenshot
  refusals. [Sign-in cases](../../tests/unit/qa/sign-in-wait.test.ts) verified
  that a link to a valid record in the run directory is still refused.
- The moved function matched the original source exactly. The final focused
  run passed 278 tests in 37 files. TypeScript and architecture checks
  passed. No live QA assignment or provider call was required.

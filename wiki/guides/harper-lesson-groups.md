# Grouping Harper's lessons

The Lessons and Library views, Harper's active list, assignment guidance and lookup catalog group equivalent instructions before applying their limits. Exact matches include the situation, instruction, check, detail, scope, origin, tier, kind, implementation, paths, stages and expiry. Commands are case-sensitive. Membership alone proves neither reuse nor success.

Harper sees relevant project guidance and observations even when many shared lessons exist. The packet lists its highest priorities last so they survive trimming. The assignment prompt shows the number of omitted lessons. Its exposure records distinguish grouped revisions from omissions due to size. Workers still receive only eligible guidance. Each citation identifies the actual revision supplied.

## Optional local map

Review variants of approved Office guidance against their original evidence. Verify that the problem, target, prerequisites, action and success check agree. Different ways of diagnosing a failure and different decisions about who acts belong in separate groups. Leave uncertain cases separate. A shared error message or ticket alone does not establish equivalence.

To group reviewed paraphrases, set `OFFICE_LESSON_GROUPS` to an absolute path to a local UTF-8 JSON file before starting the service. Keep the file private and outside the repository. Its format is illustrated with synthetic digests below.

```json
{
  "version": 1,
  "groups": [
    [
      "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"
    ]
  ]
}
```

Compute each lowercase SHA-256 digest with `digest(lessonIdentity(lesson))`. The identity in `src/knowledge/lesson-groups.ts` uses the UTF-8 bytes of the following expression. An absent optional field in the array becomes `null`.

```ts
JSON.stringify([
    lesson.scope, lesson.originProjectId, lesson.tier, lesson.kind, lesson.implementationRef,
    [...lesson.paths].sort(), [...lesson.stages].sort(), lesson.validUntil,
    lesson.when, lesson.statement, lesson.check, lesson.detail,
])
```

Every group needs at least two digests. Each digest may appear only once. An unreadable or invalid file, or a file over 64 KiB, leaves exact grouping in place. Restart after changing the file. Only active shared guidance qualifies for reviewed grouping. Changing any reviewed field breaks the digest match. The worker's stage filter runs before grouping, even when two approved variants differ in the stages that use them.

Remove a digest or split a group to correct an erroneous association. Remove groups that would contain fewer than two digests. Unset the variable and restart to disable all reviewed associations. To restore the earlier ungrouped behavior, roll back the projection code. Retain the map locally. The view never edits the source records. Each available source keeps its own revision, dates, evidence and controls. Other projects see approved wording with the existing privacy restrictions. If a historical report is no longer retained, grouping cannot recover its text.

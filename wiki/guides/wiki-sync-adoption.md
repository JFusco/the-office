# Wiki automation adoption

The Office no longer takes up wiki PRs. Each wiki repository merges its own
canonical `bot/wiki-sync/<merged PR>` and `bot/wiki-maintenance` pull requests
with its own `.github/workflows/wiki-sync-merge.yml`, installed by the wiki skill,
which rebuilds a conflicting PR and then merges it once the checks that workflow
names have passed on its head.

Neither poll adopts wiki-sync PRs. A `"wiki-sync"` entry in a project's
`autoAdopt` is still accepted, so an older local config starts, and adopts
nothing. The default list is Dependabot and pin-courier
(`server/delivery/intake/dependency-bots/effective-auto-adopt.ts`).

Earlier wiki adoptions, their tracking issues and delivered jobs are kept as
history. Their qualification, workflow redo, superseded close and refusal memo
were removed from the Office with this change; a stored `bot: "wiki-sync"`
adoption still reads, but has no automation merge policy and no bot redo.
Before deploying a release without that code, confirm that no project has a
live delivery job for a wiki PR, no wiki-sync adoption other than `adopted`,
and no open wiki-sync tracking issue that an open wiki PR still closes:
linked pickup would admit that pair as ordinary existing-PR work. Remove the
`Closes` line from such a PR and close its tracker, or hold or finish the job. Rolling back to an older release
restores its own wiki adoption for projects that still list or default to it.

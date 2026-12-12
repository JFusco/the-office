---
title: "Read the monitor's open issues on its first PR inventory page"
date: 2026-12-12
topics: [office-ui-and-telemetry]
plans: [2026-12-12-issue-656-first-reduction-read-the-monitor-s-open-issues-on-its-first-pr-2d49d5ee8b.md]
issue: 'https://github.com/jfusco/the-office/issues/1685'
issues:
  [
    'https://github.com/jfusco/the-office/issues/1685',
    'https://github.com/jfusco/the-office/issues/656',
  ]
---

On every refresh the GitHub monitor read a repository's open issues with a REST
list request and its open pull requests with a GraphQL inventory request. The
first page of the inventory request now also asks for the open issues, and the
monitor uses that page when it proves the list complete. This is the first
reduction delivered for
[issue #656](https://github.com/JFusco/the-office/issues/656), which stays open.

A page proves its list when it is the last page, its count equals the nodes it
holds, and every node is a distinct open issue of the configured repository with
a title and an update time in the REST list's form. A complete empty page is an
empty list. Any other page gives no list at all. The monitor then reads the REST
list as before, once the inventory and the Actions runs read have both succeeded
and the quota check admits it. Rows from the two sources are never mixed and
nothing is kept between refreshes.

A row from the page can only say open. An issue that left the list is still
settled by its own read by number, and closeout, merge and every Effect
read-back keep their own live reads.

One behavior changed on purpose. A provider error for the issue selection now
fails the whole inventory request, where the two reads used to fail
independently. The observation is blocked with that error. There is no retry
without the selection and no REST fallback in that case. A failed or held
inventory also takes precedence over a list failure, because the list is no
longer sent beside it.

The evidence before delivery was one day's read-only probes: the same GraphQL
cost with and without the issue list on seven repositories, and published rows
equal to the REST list's on nineteen issues. The isolated fixtures in
`tests/unit/github/monitor-open-issues.test.ts` cover the complete page, the
fallback and its ordering, holds, and the failure paths. The saving is confirmed
only by a measured hour after deployment, which the archived plan describes and
this delivery does not include.

The [interface and telemetry topic](../topics/office-ui-and-telemetry.md) records
the decision.

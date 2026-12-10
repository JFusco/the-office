---
title: A Jira/Azure ticket timeline shows its blocker once
date: 2026-12-10
topics: [office-ui-and-telemetry]
plans: []
issue: 'https://github.com/jfusco/the-office/issues/1505'
issues: ['https://github.com/jfusco/the-office/issues/1505']
---

When a Jira/Azure stage's worker returns no verified result, the stage runner saves one blocker text
three ways: as the ticket's blocker, as the stage's blocked result and as a `stage-blocked` event. The
ticket timeline showed all three. The status box showed the blocker as the cause, then the history repeated it in the event row's
label and in the result row's detail. One stop could put the same text on screen three times.

GitHub timelines already dropped sentences the status box shows from a row's detail. Jira/Azure
timelines dropped nothing, and no timeline removed shown text from a row's label.

## What changed

- A blocked Jira/Azure history row now leaves out the sentences the status box already shows: the
  cause, and the Next line. Matching works per sentence, as the GitHub rows already did, and also
  catches the shortened first-line copy that a history row records. A row whose recorded text is cut
  at 240 characters still matches the full blocker.
- The row keeps its own event, mark and time. A `stage-blocked` label left with no text of its own
  reads "Blocked" after the role name, and the result row keeps its stage and outcome.
- A sentence the status box does not show stays in the row. Rows that are not blocked are unchanged,
  and blocked rows whose text differs from the cause keep that text.
- GitHub timelines are unchanged.
- The new `src/work/timeline/shown-blocker-once.ts` holds this. `ticket-history.ts` records which part
  of an event row's label is the recorded event text, so the role name is never trimmed.

## Why per sentence and not per row

Removing a whole row would lose when the stop happened and who reported it, and the issue asked for
both to stay. A row can also hold more than the cause, such as a later failure the worker reported.
Comparing sentence by sentence removes only the repeat.

## Left open

A blocked row from an earlier stop whose text equals the current cause is also trimmed. The cause on
screen still carries the text, but the earlier row no longer repeats it. The issue left open whether
a row should keep a shortened form of the blocker. This change keeps none.

## Evidence

`tests/unit/ui/timeline/shown-blocker-once.test.ts` renders a blocked Jira/Azure ticket with the
blocker saved as its cause, a `stage-blocked` event and a blocked result, and finds the blocker once,
with each row at its own time. The runner saves that result with no evidence, so outside the test its
row has no time and sits after the dated rows, as before. The test also covers extra sentences, rows
that differ, a row cut at 240 characters the way the history cuts it, and a GitHub timeline that
keeps its label.

Issue: [JFusco/the-office#1505](https://github.com/JFusco/the-office/issues/1505). It came from the
review of [JFusco/the-office#1500](https://github.com/JFusco/the-office/issues/1500), which moved the
blocker from the Next line to the cause line.

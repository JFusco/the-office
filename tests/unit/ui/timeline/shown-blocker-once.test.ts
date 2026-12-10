import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { createFixtureState } from '../../../browser/fixtures/office-data';
import { TicketTimeline } from '../../../../src/work/timeline/TicketTimeline';
import { withoutShownBlocker } from '../../../../src/work/timeline/shown-blocker-once';
import type { TimelineEntry } from '../../../../src/work/timeline/ticket-history';
import { shortSummary } from '../../../../src/work/work-summary';

const now = new Date('2026-12-10T12:00:00Z');
const at = (seconds: number) => new Date(now.getTime() + seconds * 1000).toISOString();
const blocker = 'Interrupted stage; external effects require reconciliation. Error: Push refused by the remote.';

/** A Jira/Azure ticket stopped the way the stage runner records it: the blocker, a stage-blocked event and a blocked result. */
function blockedJira() {
    const { cec } = createFixtureState(now.getTime()).snapshots;
    const ticket = cec.tickets[1];
    cec.jiraQueueProgress = [];
    cec.pmQueue = [];
    Object.assign(ticket, { stage: 'implement', activity: 'blocked', blocker, parked: undefined, qaHistory: [], skippedStages: {},
        results: { implement: { ...ticket.results.implement!, outcome: 'blocked', summary: blocker, blocker,
            evidence: [{ ...ticket.evidence[0], observedAt: at(2) }] } } });
    cec.events = [
        { id: 1, kind: 'stage-started', at: at(0), role: 'developer', ticket: ticket.key, message: 'Building the fix' },
        { id: 2, kind: 'stage-blocked', at: at(1), role: 'developer', ticket: ticket.key, message: blocker },
    ];
    return { cec, ticket };
}

const occurrences = (html: string, text: string) => html.split(text).length - 1;

it('shows a Jira/Azure blocker once while its stage-blocked event and blocked result keep their own rows and times', () => {
    const { cec, ticket } = blockedJira();
    const html = renderToStaticMarkup(createElement(TicketTimeline, { snapshot: cec, ticket, reduced: true }));
    expect(occurrences(html, 'Push refused by the remote.')).toBe(1);
    expect(occurrences(html, 'Interrupted stage; external effects require reconciliation.')).toBe(1);
    expect(html).toMatch(new RegExp('<span>Alex · Blocked</span><time datetime="' + at(1) + '"', 'i'));
    expect(html).toMatch(new RegExp('<span>Building the fix · blocked</span><time datetime="' + at(2) + '"', 'i'));
});

it('drops a blocker shown on the cause line from the blocked rows of the same stop', () => {
    const cause = blocker;
    const event: TimelineEntry = { id: 'event:2', at: at(1), label: 'Alex · ' + blocker, said: blocker, mark: 'blocked' };
    const result: TimelineEntry = { id: 'result:0', at: at(2), label: 'Building the fix · blocked', detail: blocker, mark: 'blocked' };
    expect(withoutShownBlocker(event, [cause, ''])).toEqual({ label: 'Alex · Blocked', detail: undefined });
    expect(withoutShownBlocker(result, [cause, ''])).toEqual({ label: 'Building the fix · blocked', detail: undefined });
});

it('keeps a row text the status does not show, and the sentences a blocked row adds beyond the shown blocker', () => {
    const extra = 'The worker reported a second failure.';
    const event: TimelineEntry = { id: 'event:2', label: 'Alex · ' + blocker + ' ' + extra, said: blocker + ' ' + extra, mark: 'blocked' };
    expect(withoutShownBlocker(event, [blocker])).toEqual({ label: 'Alex · ' + extra, detail: undefined });
    const passed: TimelineEntry = { id: 'event:3', label: 'Alex · ' + blocker, said: blocker, mark: 'passed' };
    expect(withoutShownBlocker(passed, [blocker])).toEqual({ label: passed.label, detail: undefined });
    const other: TimelineEntry = { id: 'event:4', label: 'Alex · Another stop.', said: 'Another stop.', detail: 'Another stop.', mark: 'blocked' };
    expect(withoutShownBlocker(other, [blocker])).toEqual({ label: other.label, detail: 'Another stop.' });
    expect(withoutShownBlocker(other, [undefined, ''])).toEqual({ label: other.label, detail: 'Another stop.' });
});

it('matches a row the history cut at 240 characters against the whole shown blocker', () => {
    const long = 'Error: ' + 'the remote refused the push because the protected branch rules rejected it '.repeat(4).trim() + '.';
    const said = shortSummary(long);
    expect(said.endsWith('…')).toBe(true);
    const event: TimelineEntry = { id: 'event:2', label: 'Riley · ' + said, said, mark: 'blocked' };
    expect(withoutShownBlocker(event, [long])).toEqual({ label: 'Riley · Blocked', detail: undefined });
});

it('leaves a GitHub ticket timeline stage-blocked label unchanged', () => {
    const { brain } = createFixtureState(now.getTime()).snapshots;
    const ticket = brain.tickets[0];
    brain.events = [{ id: 9, kind: 'stage-blocked', at: at(1), role: 'developer', ticket: ticket.key, message: 'Push refused by the remote.' }];
    const html = renderToStaticMarkup(createElement(TicketTimeline, { snapshot: brain, ticket, reduced: true }));
    expect(html).toContain('<span>Alex · Push refused by the remote.</span>');
});

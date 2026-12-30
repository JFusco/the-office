import { describe, expect, test } from 'vitest';
import { nextLine, readableBlocker, readableCause, readablePreview, recordedAction, remainingEvidence } from '../../../../src/work/readable-blocker';
import { shortSummary } from '../../../../src/work/work-summary';

// One stopped CMS draft (GH-268): the job's detail, the scheduler's 240-character copy and the old view's 240 summary,
// which is whole now that the full commit reads as "a commit".
const sha = 'b11350821899bbba8497ef76025fc834a3d8335f';
const detail = `Error: A [skip release] commit could not be shown to leave the npm package unchanged: incomplete coverage: the remote boundary ${sha} is not in this repository; nothing is fetched to decide. Nothing was pushed; a person decides.`;
const schedulerCopy = `Blocked: ${detail.slice('Error: '.length, 'Error: '.length + 240)}…`;
const summaryCopy = shortSummary(detail);
const cause = 'A [skip release] commit could not be shown to leave the npm package unchanged: incomplete coverage: the remote boundary a commit is not in this repository; nothing is fetched to decide. Nothing was pushed; a person decides.';

describe('readableBlocker', () => {
    test('classifies the saved wording before translating the displayed sentences', () => {
        const cause = 'Verification stopped because ' + 'the local checks did not provide a result '.repeat(3).trim() + '.';
        expect(readablePreview(cause + '\nRead back the saved card before resuming.', 160))
            .toBe(cause + ' Check the saved card before resuming.');
        expect(readableCause(['Effect unconfirmed; read back, never resent', 'Push refused.'])).toBe('Push refused.');
    });
    test('three copies of one stop, one of them cut, read as the cause once and the next owner', () => {
        expect(schedulerCopy.endsWith('a …')).toBe(true);
        expect(summaryCopy).toBe(`Error: ${cause}`);
        expect(readableBlocker({ causes: [summaryCopy, detail, schedulerCopy], owner: 'Morgan' }))
            .toEqual({ cause, action: '', next: 'Next owner: Morgan' });
        // A cut copy seen first gives way to the whole sentence that follows it.
        expect(readableCause([schedulerCopy, detail])).toBe(cause);
    });

    test('Error and stopped-status labels are removed; a bare status gives way to a real cause', () => {
        expect(readableCause(['Error: Push refused.', 'Failed, not retried: Push refused.'])).toBe('Push refused.');
        expect(readableCause(['Effect unconfirmed; read back, never resent: The comment may have posted.'])).toBe('The comment may have posted.');
        expect(readableCause(['Interrupted, waiting for recovery: Worker exited.', 'Stopped (parked): Worker exited.'])).toBe('Worker exited.');
        // The current interrupted label, and a bare one, go too; the word inside a sentence stays.
        expect(readableCause(['Interrupted: Worker exited.', 'Interrupted'])).toBe('Worker exited.');
        expect(readableCause(['Interrupted: The run was Interrupted by a restart.'])).toBe('The run was Interrupted by a restart.');
        expect(readableCause(['Interrupted by a restart.'])).toBe('Interrupted by a restart.');
        expect(readableCause(['Saved blocker (Oct 31, 2026 at 12:17:18 PM EDT): Waiting for stable SDK'])).toBe('Waiting for stable SDK');
        expect(readableCause(['Checks running', 'Work is watching'])).toBe('Checks running');
        expect(readableCause(['', 'Blocked'])).toBe('Blocked');
        expect(readableCause(['Checks running', 'Waiting for verified completion of upstream'])).toBe('Checks running. Waiting for verified completion of upstream');
    });

    test('a recorded action appears once, on the Next line, without its label or a repeated owner', () => {
        const readiness = readableBlocker({
            causes: ['PR #272 has conflicts and remains draft.', 'Work is watching'], owner: 'Morgan',
            next: 'Next needed: Alex resolves the branch conflicts; Morgan then marks the PR ready.',
        });
        expect(readiness).toEqual({
            cause: 'PR #272 has conflicts and remains draft.',
            action: 'Alex resolves the branch conflicts; Morgan then marks the PR ready.',
            next: 'Next: Morgan · Alex resolves the branch conflicts; Morgan then marks the PR ready.',
        });
        const parked = readableBlocker({ causes: ['Waiting for stable SDK. Morgan rechecks current upstream evidence.'], owner: 'Morgan', next: 'Morgan rechecks current upstream evidence.' });
        expect(parked).toEqual({ cause: 'Waiting for stable SDK.', action: 'Morgan rechecks current upstream evidence.', next: 'Next: Morgan rechecks current upstream evidence.' });
        expect(nextLine('Mor', 'Morgan rechecks.')).toBe('Next: Mor · Morgan rechecks.');
        expect(recordedAction('Next owner: Morgan rechecks.')).toBe('Morgan rechecks.');
    });

    test('a standalone historical interruption label renders as Interrupted and keeps a recorded recovery action', () => {
        const historical = 'Interrupted, waiting for recovery';
        expect(readableCause([historical])).toBe('Interrupted');
        expect(readableCause([`${historical}.`, 'Interrupted'])).toBe('Interrupted');
        expect(readableBlocker({ causes: [historical], owner: 'Morgan', next: 'Resume the saved run.' })).toEqual({
            cause: 'Interrupted', action: 'Resume the saved run.', next: 'Next: Morgan · Resume the saved run.',
        });
    });

    test('with no recorded action only the owner is named; nothing is invented', () => {
        expect(readableBlocker({ causes: ['Release marker unproven.'], owner: 'Morgan' }).next).toBe('Next owner: Morgan');
        expect(nextLine('', '')).toBe('');
        expect(nextLine('', 'Retry at noon.')).toBe('Next: Retry at noon.');
    });

    test('whole sentences up to the limit; one long sentence stays whole and the decision sentence is kept', () => {
        const long = 'The stable SDK prerequisite has not been verified against the official release notes and package registry '.repeat(6).trim() + '.';
        expect(readableCause([long], 120)).toBe(long);
        const text = 'First cause sentence. Second detail sentence. Third detail sentence. Nothing was pushed; a person decides.';
        expect(readableCause([text], 70)).toBe('First cause sentence. Nothing was pushed; a person decides.');
        expect(readableCause([text], 90)).toBe('First cause sentence. Second detail sentence. Nothing was pushed; a person decides.');
        expect(readablePreview(detail, 160)).toBe(cause);
        expect(readablePreview([long, 'Review reduction refused.', 'No eligible new board decision.'].join('\n'), 240))
            .toBe(long + ' The Office kept the required checks. No eligible new board decision.');
    });

    test('identical causes collapse to one, and a preview reads only the first line with links named', () => {
        expect(readableCause(['Same cause.', 'Same cause.', ' Same   cause. '])).toBe('Same cause.');
        expect(readablePreview('PR #270 is waiting for its parent PR.\nExact technical evidence: ' + 'a'.repeat(40))).toBe('PR #270 is waiting for its parent PR.');
        expect(readablePreview('See [the run](https://example.org/run/1). Retry later.', 240, 'Retry later.')).toBe('See the run.');
        expect(readablePreview('')).toBe('No update yet.');
    });

    test('a cut mark left alone after a whole sentence is dropped', () => {
        expect(readableCause(['First sentence. Second sentence.', 'Blocked: First sentence. …'])).toBe('First sentence. Second sentence.');
    });

    test('a preview keeps a decision or retry on a later line or past the budget, never plain evidence', () => {
        expect(readablePreview('Read failed.\nNothing was pushed; a person decides.')).toBe('Read failed. Nothing was pushed; a person decides.');
        expect(readablePreview('Read failed. Morgan retries at noon.', 14)).toBe('Read failed. Morgan retries at noon.');
        expect(readablePreview('Read failed.\nTechnical evidence: exit 1 in step build.')).toBe('Read failed.');
    });

    test('a preview keeps a saved verification instruction ahead of later log evidence', () => {
        const first = 'The stable SDK is unverified.';
        const instruction = 'Verify the official stable release before moving this card to Ready.';
        expect(readablePreview([first, instruction, 'Run log: exit 1.'].join('\n'))).toBe(first + ' ' + instruction);
    });

    test('remaining evidence leaves out what is already on screen and keeps the rest in its own words', () => {
        expect(remainingEvidence('Error: Push refused.', ['Push refused.'])).toBe('');
        expect(remainingEvidence('PR #270 waits.\nNext needed: Morgan reads it.\nExact evidence: exit 1.', ['PR #270 waits.', 'Next needed: Morgan reads it.']))
            .toBe('Exact evidence: exit 1.');
        expect(remainingEvidence('Publish failed.\nError: Push refused.\nBlocked: Push refused.\nExit code 1.', ['Publish failed.']))
            .toBe('Error: Push refused.\nExit code 1.');
    });
});

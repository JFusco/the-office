import { expect, test } from 'vitest';
import { stoppedReason } from '../../../server/scheduling/stopped-reason';

test('each stopped status gets a cause and a reason built from the record\'s own first line', () => {
    expect(stoppedReason('failed', { error: 'Error: A ticket update could not be verified.\nmore' })).toEqual({ cause: 'failed', reason: 'Failed, not retried: A ticket update could not be verified.' });
    expect(stoppedReason('uncertain', { detail: 'Slack delivery could not be confirmed.' })).toEqual({ cause: 'unconfirmed', reason: 'Effect unconfirmed; read back, never resent: Slack delivery could not be confirmed.' });
    expect(stoppedReason('interrupted', {})).toEqual({ cause: 'interrupted', reason: 'Interrupted' });
    expect(stoppedReason('interrupted', { detail: 'Worker exited.' })).toEqual({ cause: 'interrupted', reason: 'Interrupted: Worker exited.' });
    expect(stoppedReason('blocked', { detail: '  ', error: 42 })).toEqual({ cause: 'unclassified', reason: 'Blocked' });
});

test('an unknown status is unclassified, never assumed to be a decision, and names itself; long explanations are clipped', () => {
    expect(stoppedReason('parked', { detail: 'x'.repeat(300) }).reason).toBe(`Stopped (parked): ${'x'.repeat(240)}…`);
    expect(stoppedReason('parked', {}).cause).toBe('unclassified');
});

test('a long explanation is cut before the word that crosses 240 characters, never inside it', () => {
    const words = 'alpha beta gamma delta '.repeat(20);
    const reason = stoppedReason('failed', { detail: words }).reason, kept = reason.slice('Failed, not retried: '.length, -1);
    expect(reason.endsWith('…')).toBe(true);
    expect(kept.length).toBeLessThanOrEqual(240);
    expect(words.startsWith(`${kept} `)).toBe(true);
    expect(kept).toBe(words.slice(0, 241).replace(/\s\S*$/, ''));
    // A cut that falls just after a whole word keeps that word.
    expect(stoppedReason('failed', { detail: `${'a'.repeat(240)} tail` }).reason).toBe(`Failed, not retried: ${'a'.repeat(240)}…`);
});

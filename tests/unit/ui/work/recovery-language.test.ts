import { expect, test } from 'vitest';
import { initialSnapshot } from '../../../../server/store/store';
import { coordination } from '../../../../server/scheduling/coordination';
import { projectOutbox } from '../../../../server/conversations/outbox';
import { recoveryLanguage } from '../../../../src/work/recovery-language';
import { maintenanceAction } from '../../../../src/work/recorded-action';
import { readableBlocker } from '../../../../src/work/readable-blocker';

const jargon = /read[ -]?back|reconcil|\bEffects?\b/i;

test('known Slack and maintenance recovery messages explain the outstanding changes', () => {
    const failure = 'Worker exited with surviving subprocesses; effects require reconciliation';
    expect(recoveryLanguage(failure)).toBe('Worker exited with surviving subprocesses; any changes still need to be checked');
    expect(recoveryLanguage('Original effects remain uncertain')).toBe('The original changes are still unconfirmed');
    expect(recoveryLanguage('Original effects accounted for.')).toBe('The original changes were verified.');
    expect(recoveryLanguage('Original effects reconciled only')).toBe('Only the original changes were checked');
    expect(recoveryLanguage('Nested effect unknown')).toBe('It is still unclear whether a step within the original run made a change');
});

test('the old error and its original action stay intact while the instructions name a check', () => {
    const next = 'Morgan reads back the original job’s ownership, candidate and Effects.';
    const raw = 'Effect unconfirmed; read back, never resent: Error: Worker interrupted.';
    expect(readableBlocker({ causes: [raw + ' ' + next], next })).toEqual({
        cause: 'Worker interrupted.', action: 'Morgan checks the original job’s ownership, candidate and changes.',
        next: 'Next: Morgan checks the original job’s ownership, candidate and changes.',
    });
    expect(recoveryLanguage('Reconcile the previous stage and external effects before resuming.')).not.toMatch(jargon);
    expect(recoveryLanguage('PR is not natively linked to this exact project issue')).toContain('missing its link to this issue');
    expect(recoveryLanguage('Read back https://example.test/reconcile/read-back')).toBe('Check https://example.test/reconcile/read-back');
    expect(recoveryLanguage('Read back the saved card')).toBe('Check the saved card');
    expect(recoveryLanguage('The send cannot be read back.')).toBe('The send cannot be checked.');
    expect(recoveryLanguage('The active account and route authorization still need read-back.'))
        .toBe('The active account and route authorization still need verification.');
    expect(recoveryLanguage('Unresolved external writes require readback')).toBe('Unresolved external writes require verification');
    expect(recoveryLanguage('read back: not at target; not resent')).toBe('The card did not move to the expected column. The Office won’t send the move again');
    const retry = { attempts: 1, history: [], exhausted: false, nextAt: 'invalid' };
    expect(maintenanceAction({ id: 'm', readbackRetry: retry }, [])).toBe('');
});

test('retired hours stay out of the tray while other actions name what to check', () => {
    const state = initialSnapshot();
    const c = state.coordination = coordination();
    c.time = { entries: [{ id: 'h', key: 'GH-7', status: 'uncertain', detail: 'Time sync needs read-back; no automatic retry' }] } as never;
    const ledger = structuredClone(c.time);
    state.it = { reports: [{ followUps: [{ id: 'network', owner: 'You', detail: 'Reconcile the saved proxy setting.' }] }] } as never;
    state.maintenance = { runs: [{ id: 'm', status: 'blocked', stage: 'catalog', error: 'Read back the saved catalog.', steps: [],
        blockerFollowup: { status: 'blocked', detail: 'Read back the repair handoff.' } }] } as unknown as NonNullable<typeof state.maintenance>;
    state.slackDeliveries = [{ id: 's', requestId: 'reply', targetName: 'the team', status: 'uncertain', error: 'Slack needs read-back.' }] as never;
    const actions = projectOutbox(state, new Date(), undefined, undefined, undefined, undefined, [
        { id: 'promotion', key: 'GH-8', url: '', detail: 'Read back the card.' },
    ]);
    const words = (id: string) => {
        const action = actions.find(a => a.id === id)!;
        expect(action, id).toBeDefined();
        const text = [action.title, action.detail, action.nextAction].join(' ');
        expect(text).not.toMatch(jargon);
        return text;
    };
    expect(actions.some(action => action.id === 'time:h')).toBe(false);
    expect(c.time).toEqual(ledger);
    expect(words('it-followup')).toContain('Check the saved proxy setting');
    expect(words('maintenance:m')).toContain('Check the saved catalog');
    expect(words('maintenance-blocker:m')).toContain('no confirmed issue');
    expect(words('message:reply')).toContain('Slack hasn’t confirmed the message');
    expect(words('promotion')).toContain('whether GH-8 moved to Ready');
    expect(state.maintenance.runs[0].error).toBe('Read back the saved catalog.');

    const followup = state.maintenance.runs[0].blockerFollowup!;
    followup.status = 'interrupted';
    followup.verifiedIssue = 42;
    const repair = () => projectOutbox(state).find(action => action.id === 'maintenance-blocker:m');
    expect(repair()?.nextAction).toBe('Check repair issue #42 before starting a second repair.');
    expect(followup.issue).toBeUndefined();
    state.outbox = projectOutbox(state);
    followup.status = 'completed';
    followup.issue = 42;
    expect(repair()?.status).toBe('resolved');
});

test.each(['open', 'resolved'] as const)('a saved %s time sync item is displayed as resolved history', status => {
    const state = initialSnapshot();
    const savedAt = '2026-10-29T15:00:00.000Z', at = new Date('2026-10-30T15:00:00Z');
    state.outbox = [{
        id: 'time:h', title: 'Check recorded hours for GH-7', detail: 'The original board value was uncertain.',
        ticket: 'GH-7', role: 'pm', url: '', status, createdAt: savedAt, updatedAt: savedAt,
    }];
    const saved = structuredClone(state.outbox);

    const projected = projectOutbox(state, at);
    expect(projected).toEqual([{
        ...saved[0], title: 'Historical hours sync', status: 'resolved',
        nextAction: 'External time logging has been retired. No action is required.',
        updatedAt: status === 'open' ? at.toISOString() : savedAt,
    }]);
    expect(state.outbox).toEqual(saved);
    expect(projectOutbox({ ...state, outbox: projected }, new Date('2026-10-31T15:00:00Z'))).toEqual(projected);
});

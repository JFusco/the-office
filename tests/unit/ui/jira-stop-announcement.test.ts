import { expect, test } from 'vitest';
import type { TicketProgress } from '../../../src/contracts/ticket-progress';
import { announcedJiraCause, localJiraStop, queueRowAnnouncement, queueRowSignature } from '../../../src/work/jira-stop-announcement';
import { transitionKey } from '../../../src/work/timeline/use-transitions';

const blocked: TicketProgress = { phase: 'Blocked · Verifying the change', owner: 'Riley', next: '', cause: 'Candidate needs fresh credentials', state: 'blocked', visit: 'v' };
const azure = (activity: string, stage = 'qa') => ({ project: { id: 'cec', provider: 'azure' }, tickets: [{ key: 'CEC-1', activity, stage, blocker: blocked.cause }] } as any);
const row = (id: string, project = 'cec') => ({ id, project, projectName: 'CEC', key: 'CEC-1' });
const signature = (progress: TicketProgress, r = row('jira:CEC-1'), snapshot = azure('blocked')) =>
    queueRowSignature(transitionKey(progress), announcedJiraCause(snapshot, r, progress));

test('a stopped Jira/Azure row announces its cause once, and a new cause counts as a change', () => {
    const cause = announcedJiraCause(azure('blocked'), row('jira:CEC-1'), blocked);
    expect(cause).toBe(blocked.cause);
    expect(queueRowAnnouncement(row('jira:CEC-1'), blocked, cause)).toBe('CEC · CEC-1 · Blocked · Verifying the change · Riley · Candidate needs fresh credentials');
    expect(signature(blocked)).not.toBe(signature({ ...blocked, cause: 'Jira read failed: HTTP 503' }));
    // A request error on a queued or working intake row stands in place of Next too.
    const queued: TicketProgress = { ...blocked, phase: 'Delivery queued', state: 'queued', cause: 'Jira read failed: HTTP 503' };
    expect(announcedJiraCause(azure('idle', 'mailbox'), row('jira:CEC-1'), queued)).toBe('Jira read failed: HTTP 503');
});

test('a local blocked Jira ticket on its intake card announces its stop; GitHub and other rows keep their announcement', () => {
    expect(localJiraStop(azure('blocked'), row('intake:r'))?.key).toBe('CEC-1');
    expect(announcedJiraCause(azure('blocked'), row('intake:r'), blocked)).toBe(blocked.cause);
    expect(localJiraStop(azure('idle'), row('intake:r'))).toBeUndefined();
    expect(localJiraStop(azure('disconnected', 'mailbox'), row('intake:r'))).toBeUndefined();
    expect(localJiraStop(azure('blocked'), row('intake:r', 'other'))).toBeUndefined();
    const github = { ...azure('blocked'), project: { id: 'cec', provider: 'github' } };
    for (const [snapshot, r, progress] of [[github, row('intake:r'), blocked], [azure('blocked'), row('delivery:j'), blocked],
        [azure('blocked'), row('jira:CEC-1'), { ...blocked, state: 'queued', next: 'Read back the current ticket and candidate before resuming' }]] as const) {
        const cause = announcedJiraCause(snapshot, r, progress);
        expect(cause).toBe('');
        expect(queueRowSignature(transitionKey(progress), cause)).toBe(transitionKey(progress));
        expect(queueRowAnnouncement(r, progress, cause)).toBe([r.projectName, r.key, progress.phase, progress.owner, progress.next].filter(Boolean).join(' · '));
    }
});

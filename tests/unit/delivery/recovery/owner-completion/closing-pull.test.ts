import { afterEach, expect, test } from 'vitest';
import { pmQueueItems } from '../../../../../src/work/pm-queue';
import { syncOutbox } from '../../../../../server/conversations/outbox';
import { closingPull } from '../../../../../server/delivery/recovery/owner-completion/closing-pull';
import { cleanupFakes } from '../../support/fake-github';
import { closedImplementation } from './fixture';

afterEach(cleanupFakes);

test.each([
    ['changed owner', 'Missing current assignment to an admitted human owner.'],
    ['reopened event', 'Missing closing pull request on the latest issue closure.'],
    ['partial event', 'Missing matching owner merge, repository, target, head or merge commit on the closing PR.'],
    ['missing identity', 'Canonical PR identity is unavailable'],
    ['unrelated PR', 'PR is not natively linked to this exact project issue'],
    ['changed target', 'PR repository or target does not match this project'],
    ['different merger', 'Missing matching owner merge, repository, target, head or merge commit on the closing PR.'],
    ['partial merge', 'Missing matching owner merge, repository, target, head or merge commit on the closing PR.'],
])('demands exact native evidence for %s', async (fault, reason) => {
    const {f,job,event,pull,issue} = closedImplementation();
    if (fault === 'changed owner') issue.assignees.nodes = [{login:'new-owner'}];
    if (fault === 'reopened event') event.__typename = 'ReopenedEvent';
    if (fault === 'partial event') event.closer.mergeCommit.oid = '';
    if (fault === 'missing identity') pull.head.sha = '';
    if (fault === 'unrelated PR') pull.body = 'Closes #19';
    if (fault === 'changed target') pull.base.ref = 'dev';
    if (fault === 'different merger') pull.merged_by.login = 'other';
    if (fault === 'partial merge') pull.merged = false;
    await expect(closingPull(f.delivery,job)).rejects.toMatchObject({message:reason});
    expect(f.state.mutations).toEqual([]);
});

test.each([
    ['issue', 'Could not read back the issue closure.'],
    ['PR', 'Could not read back the closing PR.'],
])('keeps the job stopped with a safe reason when the second %s read fails', async (fault, reason) => {
    const {f, job} = closedImplementation();
    const alertId = 'ticket-job:' + job.id;
    syncOutbox(f.store.state);
    expect(f.store.state.outbox.find(item => item.id === alertId)?.status).toBe('open');
    const execute = f.delivery.execute;
    let issueReads = 0, prReads = 0;
    f.delivery.execute = async (program, args, opts) => {
        if (opts?.input?.includes('OfficeOwnerClosure') && ++issueReads === 2 && fault === 'issue')
            return JSON.stringify({errors:[{message:'PRIVATE_ISSUE_MARKER'}]});
        if (args[0] === 'pr' && args[1] === 'view' && ++prReads === 2 && fault === 'PR')
            throw new Error('Canonical PR identity is unavailable: PRIVATE_PR_MARKER');
        return execute(program, args, opts);
    };
    await f.delivery.observe();
    expect(issueReads).toBe(2);
    expect(prReads).toBe(fault === 'issue' ? 1 : 2);
    expect(job.status).toBe('blocked');
    expect(job.steps).toEqual([]);
    expect(job.ownerCompletionWait?.detail).toBe(reason);
    const alert = f.store.state.outbox.find(item => item.id === alertId);
    const cards = pmQueueItems({...f.store.state, teamQueue:[{project:f.store.project.id, projectName:'fixture', job}]});
    const card = cards.find(item => item.id === 'delivery:' + job.id);
    const event = f.store.state.events.find(item => item.kind === 'owner-completion-wait' && item.ticket === job.key);
    expect(alert?.status).toBe('open');
    for (const detail of [alert?.detail, card?.detail, event?.message]) {
        expect(detail).toContain(reason);
        expect(detail).not.toMatch(/PRIVATE_ISSUE_MARKER|PRIVATE_PR_MARKER/);
    }
    expect(f.state.mutations).toEqual([]);
});

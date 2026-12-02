import { afterEach, expect, test } from 'vitest';
import { cleanupFakes, fakeGitHub } from '../../support/fake-github';
import { pendingCoveredBinding } from '../../../../../server/delivery/closeout/covered-alert/pending-binding';
import { retireUnstartedDelivery } from '../../../../../server/delivery/recovery/retire-unstarted-delivery';
import type { DependabotAlertIssue } from '../../../../../src/shared';

afterEach(cleanupFakes);
test.each(['before', 'during'])('source retirement yields to the exact binding acquired %s the issue read', async timing => {
    const f = fakeGitHub();
    f.delivery.enqueue('GH-5', 0, 'Ready', { kind: 'pickup', reference: 'synthetic pickup' });
    const job = f.delivery.jobs[0];
    const record: DependabotAlertIssue = { id: 'dependabot-alert-7', issue: 5, alert: 7, package: 'example', status: 'tracked', at: '', detail: '' };
    f.store.state.coordination!.alertIssues = [record];
    const binding = { project: f.store.project.id, repository: f.store.project.repository, job: job.id, issue: 5, alert: 7,
        stop: '2026-11-01T00:00:00Z', claim: '', worker: '', session: '', resultDigest: 'a'.repeat(64),
        pr: 110, owner: 'other-job', ownerIssue: 'GH-111', issueNode: 'I5', ownerNode: 'I111', board: 'P', field: 'F', card: 'C5', ownerCard: 'C111' };
    if (timing === 'before') record.covered = binding;
    let reads = 0;
    f.delivery.api = async () => {
        reads++;
        record.covered = binding;
        return { number: 5, html_url: f.issueUrl, state: 'closed' };
    };
    expect(await retireUnstartedDelivery(f.delivery, job)).toBe(false);
    expect(reads).toBe(timing === 'before' ? 0 : 1);
    expect(job.status).toBe('queued');
    expect(pendingCoveredBinding(f.store, job)).toBe(true);
    record.covered = { ...binding, job: 'other-job' };
    expect(pendingCoveredBinding(f.store, job)).toBe(false);
});

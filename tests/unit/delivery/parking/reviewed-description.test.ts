import { test, expect } from 'vitest';
import { publishedParkFixture, note } from '../../../fixtures/published-park';
import { currentAssignment } from '../../../../server/workers/assignment-context';
import { assertDescriptionScope } from '../../../../server/delivery/parking/reviewed-description';
import { requestPublishedMetadataRecheck } from '../../../../server/delivery/parking/metadata-park-recheck';
import { finishMetadataPark } from '../../../../server/delivery/parking/finish-metadata-park';
import { assessPRMetadata } from '../../../../server/delivery/publication/metadata-assessment';
import { publishMetadata } from '../../../../server/delivery/publication/publish-metadata';
import { acceptMetadataReview, requireMetadataReview } from '../../../../server/delivery/publication/metadata-review';
import { digest } from '../../../../server/store/readback-evidence';

async function setup() {
    const f = publishedParkFixture(), { job, store } = f;
    // Notes may originate at different integrations, including before the final update.
    const preceding = structuredClone(job.steps[2]);
    preceding.result.commit = 'a'.repeat(40);
    preceding.result.evidence[0].commit = preceding.result.commit;
    preceding.result.findings = [{ ...note, id: 'retained-note' }];
    job.steps.splice(2, 0, preceding);
    f.result.findings.push(...preceding.result.findings);
    f.decision.others.push(...preceding.result.findings);
    f.decision.resultSha256 = digest(f.result);
    job.reviewContext!.step = ++f.decision.step;
    await f.park();
    const park = job.parked!, metadata = park.metadata!;
    const originalBody = f.pr.body;
    const draft = { body: f.selected.body, evidence: ['3/0'] };
    // Restore a historical admission, including the original proof, without creating a live operator.
    const queue = () => {
        const parkSha256 = digest(park);
        const id = 'pr-reassessment:' + digest([job.id, job.head, job.pr, park.at, metadata.resultSha256, metadata.pr.contentSha256]);
        const receipt = id + ':' + digest([draft, parkSha256, job.reviewContext, job.steps, job.decisions]);
        metadata.recheck = { head: job.head, actor: 'overlord', receipt, parkSha256, suggestion: draft,
            requestedAt: store.clock.now().toISOString() };
        job.status = 'queued';
        const row = { work: { id: job.id }, intervention: { receipt, action: 'reassess' } };
        store.db.prepare('INSERT INTO investigation_log(thread,body) VALUES (?,?)').run(job.id, JSON.stringify(row));
    };
    const resume = () => f.run(() => finishMetadataPark(f.delivery, job));
    const assess = (body = draft.body) => f.run(async () => {
        f.delivery.engine.agents.run = (async (_: unknown, prompt: string) => {
            expect(prompt).toContain('SAVED DESCRIPTION SUGGESTION');
            const verdict = { ...f.verdict, title: f.pr.title, body };
            f.nativeAssessment(verdict, { claim: currentAssignment()!.claim });
            return verdict;
        }) as typeof f.delivery.engine.agents.run;
        await assessPRMetadata(f.delivery, job, f.root);
    });
    return { ...f, originalBody, draft, queue, resume, assess };
}

test('a supervised body travels through a native assessment and a verified PATCH but still needs fresh independent review', async () => {
    const f = await setup();
    f.queue();
    await f.resume();
    const repair = f.job.prMetadataRepair!;
    expect(repair.binding.publishedPark?.suggestion?.advisoryIds).toEqual([note.id, 'retained-note']);
    await f.assess();
    await f.run(() => publishMetadata(f.delivery, f.job));
    expect(f.pr.body).toEqual(f.draft.body);
    expect(f.store.getEffect('harness:' + f.job.id + ':pr-metadata:' + repair.id)?.status).toBe('verified');
    expect(repair.phase).toBe('review');
    await expect(requireMetadataReview(f.delivery, f.job)).rejects.toThrow('Fresh independent');
    f.job.stage = 'lead-pr';
    const verdict: typeof f.result = { ...f.result, outcome: 'passed' as const,
        findings: [{ ...f.result.findings[0], status: 'verified' as const }], evidence: f.job.steps[3].result.evidence };
    f.job.steps.push({ stage: 'lead-pr', result: verdict });
    await expect(f.run(() => acceptMetadataReview(f.delivery, f.job, verdict, new Set()))).rejects.toThrow('preserve all open');
    verdict.findings.push(...f.result.findings.slice(1));
    await f.run(async () => {
        const before = new Set(f.store.state.workLog!.map(w => w.id));
        f.nativeAssessment(verdict, { claim: currentAssignment()!.claim, stage: 'github-lead-pr' });
        await acceptMetadataReview(f.delivery, f.job, verdict, before);
    });
    f.job.stage = 'merge';
    await f.run(() => requireMetadataReview(f.delivery, f.job));
    expect(repair.phase).toBe('done');
});

test.each(['changed draft', 'changed source', 'human edit', 'invalid link', 'missing receipt'])('no card return on %s', async fault => {
    const f = await setup();
    if (fault === 'invalid link') f.draft.body += '\nCloses #999';
    f.queue();
    const recheck = f.job.parked!.metadata!.recheck!;
    if (fault === 'changed draft' && recheck.actor === 'overlord') recheck.suggestion!.body += 'modified';
    if (fault === 'changed source') f.job.steps[3].result.evidence[0].summary += 'modified';
    if (fault === 'missing receipt') f.store.db.prepare('DELETE FROM investigation_log').run();
    if (fault === 'human edit') f.pr.body += 'changed';
    await expect(f.resume()).rejects.toThrow();
    expect(f.writes.moves).toEqual(['issue-card>block', 'pr-card>block']);
});

test('a changed board revision or different Lead selection cannot publish', async () => {
    const f = await setup();
    f.queue(); await f.resume();
    f.changed.set('issue-card', '2027-01-01T00:00:00Z');
    await expect(f.assess()).rejects.toThrow('review Status revision');
    const second = await setup();
    second.queue(); await second.resume();
    await expect(second.assess(second.draft.body + 'unknown')).rejects.toThrow('did not confirm');
    expect(second.job.prMetadataRepair!.phase).toBe('blocked');
    expect(second.pr.body).toBe(second.originalBody);
});

test('drafts preserve notification and issue scope', () => {
    const old = 'Closes #11. Reviewed with @owner.';
    expect(() => assertDescriptionScope(old, old + ' Follow up with @owner.', 11)).not.toThrow();
    for (const extra of ['@owner/new-team', 'Fixes Other/Repo#11', 'Resolves: https://github.com/Other/Repo/issues/22', 'Fix #12'])
        expect(() => assertDescriptionScope(old, old + ' ' + extra, 11)).toThrow();
});

test('a pending supervised draft cannot turn into an ordinary operator recheck', async () => {
    const f = await setup();
    f.queue();
    f.job.status = 'blocked';
    expect(requestPublishedMetadataRecheck(f.store, f.job, f.job.head)).toBe(false);
    expect(f.job.parked!.metadata!.recheck!.actor).toBe('overlord');
});

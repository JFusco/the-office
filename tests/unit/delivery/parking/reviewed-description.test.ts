import { test, expect } from 'vitest';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { publishedParkFixture, note } from '../../../fixtures/published-park';
import { currentAssignment } from '../../../../server/workers/assignment-context';
import { queueReassessment, reassessment } from '../../../../server/overlord/supervision/reassessment';
import { assertDescriptionScope } from '../../../../server/delivery/parking/reviewed-description';
import { requestPublishedMetadataRecheck } from '../../../../server/delivery/parking/metadata-park-recheck';
import { finishMetadataPark } from '../../../../server/delivery/parking/finish-metadata-park';
import { assessPRMetadata } from '../../../../server/delivery/publication/metadata-assessment';
import { publishMetadata } from '../../../../server/delivery/publication/publish-metadata';
import { acceptMetadataReview, requireMetadataReview } from '../../../../server/delivery/publication/metadata-review';
import { digest } from '../../../../server/store/readback-evidence';
import { descriptionContext, reviewCopy } from '../../../../server/delivery/parking/description-context';
import { descriptionSuggestion } from '../../../../server/overlord/supervision/description';
import { caseTools } from '../../../../server/overlord/investigation/case-tools';
import { available } from '../../../../server/overlord/supervision/inbox';
import { leads } from '../../../../server/overlord/investigation/sources';
import { candidates, reserve, runInvestigation } from '../../../../server/overlord/investigation/wake';
import { latest } from '../../../../server/overlord/investigation/journal';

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
    const offer = reassessment(store, job)!;
    expect(offer.context).toMatchObject({ required: true, head: job.head, title: f.pr.title, body: f.pr.body });
    const draft = { body: f.selected.body, evidence: [offer.context!.checks[0].id] };
    const queue = () => {
        const receipt = queueReassessment(store, job, offer, draft);
        const row = { work: { id: job.id }, intervention: { receipt, action: 'reassess' } };
        store.db.prepare('INSERT INTO investigation_log(thread,body) VALUES (?,?)').run(job.id, JSON.stringify(row));
    };
    const resume = () => f.run(() => finishMetadataPark(f.delivery, job));
    const assess = (body = draft.body) => f.run(async () => {
        f.delivery.engine.agents.run = (async (_: unknown, prompt: string) => {
            expect(prompt).toContain('OVERLORD SUGGESTION');
            const verdict = { ...f.verdict, title: f.pr.title, body };
            f.nativeAssessment(verdict, { claim: currentAssignment()!.claim });
            return verdict;
        }) as typeof f.delivery.engine.agents.run;
        await assessPRMetadata(f.delivery, job, f.root);
    });
    return { ...f, offer, draft, queue, resume, assess };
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

test('the offer requires real current check IDs, safe text and unchanged evidence', async () => {
    const { job, store, offer, draft, queue } = await setup();
    expect(() => queueReassessment(store, job, offer)).toThrow('required');
    expect(descriptionSuggestion.safeParse({ ...draft, title: 'replace' }).success).toBe(false);
    for (const bad of [{ ...draft, evidence: ['0/0'] }, { ...draft, body: 'Bearer syntheticcredential' }, { ...draft, body: offer.context!.body }])
        expect(() => queueReassessment(store, job, offer, bad)).toThrow();
    job.steps[3].result.evidence[0].summary = 'Changed';
    expect(queue).toThrow('evidence changed');
    expect(job.parked!.metadata?.recheck).toBeUndefined();
});

test.each(['missing', 'invalid checks'] as const)('the investigation records a refusal for a %s draft without admitting a reassessment', async fault => {
    const { job, store, draft, writes } = await setup();
    store.state.coordination!.enabled = true;
    const work = { projectId: store.project.id, kind: 'delivery' as const, id: job.id };
    const read = () => leads(store, [{ work, stage: job.stage, eligibility: { state: 'blocked' } } as never], [], () => 'clear');
    const candidate = candidates(store, read)[0], offer = available(store, candidate.lead, candidate.last);
    expect(offer?.assessment?.context?.required).toBe(true);
    const entry = reserve(candidate, job.head)!;
    await runInvestigation(candidate, entry, () => true, async (_, checkpoint) => {
        entry.finding = 'The saved description needs correction.';
        checkpoint();
        return { command: '', read: '', finding: entry.finding, next: 'Review the description.', briefTeam: false, revisitMinutes: 0,
            takeover: { owner: 'overlord', reason: 'Correct the description', operation: 'reassess',
                description: fault === 'missing' ? null : { ...draft, evidence: ['invalid'] } } };
    }, { choices: caseTools(store, candidate.lead, candidate.last, entry.claim) });
    expect(latest(store)[0]).toMatchObject({ state: 'waiting', finding: entry.finding,
        takeover: { reason: 'Correct the description' }, next: expect.stringContaining(fault === 'missing' ? 'required' : 'current-head checks') });
    expect(latest(store)[0].intervention).toBeUndefined();
    expect(job.status).toBe('blocked');
    expect(job.parked!.metadata!.recheck).toBeUndefined();
    expect(writes.moves).toEqual(['issue-card>block', 'pr-card>block']);
    expect(store.activeClaims()).toEqual([]);
});

test('a prior draft is usable only when its exact bytes match the reviewed fingerprint', async () => {
    const f = await setup();
    delete f.job.parked!.metadata!.reviewed;
    const file = resolve(f.root, 'pr.json');
    writeFileSync(file, JSON.stringify({ title: f.pr.title, body: f.pr.body }));
    expect(descriptionContext(f.store, f.job)?.body).toEqual(f.pr.body);
    writeFileSync(file, JSON.stringify({ title: f.pr.title, body: 'different' }));
    expect(descriptionContext(f.store, f.job)).toBeUndefined();
    expect(reviewCopy({ title: 'title', body: 'Bearer syntheticcredential' })).toBeUndefined();
});

test.each(['changed draft', 'changed source', 'human edit', 'invalid link'])('no card return on %s', async fault => {
    const f = await setup();
    if (fault === 'invalid link') f.draft.body += '\nCloses #999';
    f.queue();
    const recheck = f.job.parked!.metadata!.recheck!;
    if (fault === 'changed draft' && recheck.actor === 'overlord') recheck.suggestion!.body += 'modified';
    if (fault === 'changed source') f.job.steps[3].result.evidence[0].summary += 'modified';
    if (fault === 'human edit') f.pr.body += 'changed';
    await expect(f.resume()).rejects.toThrow();
    expect(f.writes.moves).toEqual(['issue-card>block', 'pr-card>block']);
    expect(reassessment(f.store, f.job)).toBeUndefined();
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
    expect(second.pr.body).toBe(second.offer.context!.body);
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

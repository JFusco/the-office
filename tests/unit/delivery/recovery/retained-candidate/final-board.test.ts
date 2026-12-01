import { randomUUID } from 'node:crypto';
import { afterEach, expect, test, vi } from 'vitest';
import { assess } from './fixture';
import { publishedFixture } from '../published-target/fixture';
import { cleanupFakes } from '../../support/fake-github';
afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

test.each(['correlated', 'missing receipt', 'moved field', 'changed ownership'])(
    'the interrupted final board operation reads its original %s evidence after restart', async scenario => {
        const f = await publishedFixture({issue: 189, job: randomUUID()});
        f.job.prUrl = f.state.prs[0].html_url;
        f.advance('new-target.md');
        await f.admit(); await f.model(); await f.model();
        const id = `harness:${f.job.id}:draft:${f.job.head}:in-review:lane:${f.job.stoppedCard!.route!.item}`;
        let interrupted = false;
        await f.run(async (program,args,options) => {
            const out = await f.execute(program,args,options);
            const query = program === 'gh' && args[1] === 'graphql' ? options?.input || '' : '';
            if (!interrupted && f.store.getEffect(id)?.status === 'dispatching' &&
                (scenario === 'missing receipt' ? query.includes('clientMutationId') :
                    query.includes('updatedAt optionId') && !query.includes('clientMutationId'))) {
                interrupted = true;
                throw new Error('fixture reply lost');
            }
            return out;
        });
        expect(interrupted).toBe(true);
        const {store, delivery} = f.reopen(), job = delivery.jobs.find(j => j.id === f.job.id)!;
        const before = structuredClone(job), original = store.getEffect(id)!;
        expect(original.status).toBe('uncertain');
        expect(job.unsentDraftRecovery!.failure?.uncertainIntent).toBe(id);
        const count = () => store.db.prepare('SELECT (SELECT count(*) FROM work_claims) claims, (SELECT count(*) FROM effects) effects').get();
        const history = count(), workers = vi.spyOn(delivery.engine.agents, 'run');
        if (scenario === 'moved field') f.state.cards[0].editedAt = '2099-01-01T00:00:00Z';
        const read = () => assess(store, job, job.head, async (program, args, options) => {
            const out = await f.execute(program,args,options);
            if (scenario === 'changed ownership' && program === 'gh' && options?.input?.includes('updatedAt optionId')) f.setOwner('other-owner');
            return out;
        });
        const results = await Promise.all([read(), read()]);
        const repeat = await read();
        const verified = scenario === 'correlated';
        if (verified) {
            for (const result of [...results, repeat])
                expect(result, result.reason).toMatchObject({route: 'parked', board: {effect: id, head: job.head, status: 'verified', receipt: original.receipt}});
        } else {
            expect(repeat).toMatchObject({route: 'parked'});
            expect(repeat.board).toBeUndefined();
        }
        expect(store.getEffect(id)).toMatchObject({status: verified ? 'verified' : 'uncertain', receipt: original.receipt});
        expect(count()).toEqual(history);
        expect(job).toEqual(before);
        expect(workers).not.toHaveBeenCalled();
        expect(f.calls()).toBe(1);
        expect(f.writes()).toBe(1);
    });

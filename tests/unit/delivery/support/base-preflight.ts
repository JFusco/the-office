import { expect, vi } from 'vitest';
import { Store } from '../../../../server/store/store';
import { Engine } from '../../../../server/scheduling/engine';
import { Coordinator } from '../../../../server/scheduling/coordination';
import { reconcileReadRetries } from '../../../../server/scheduling/read-retries';
import { withAssignment } from '../../../../server/workers/assignment-context';
import type { Execute } from '../../../../server/delivery/board/project-graphql';
import { BASE, HEAD, REPOSITORY, fakeGitHub } from './fake-github';

const pr = 62, key = 'GH-33';
export const HTTP499 = 'gh exited 1: gh: HTTP 499';

/** Exercise both the original failure and its retry through coordinator.pump on real delivery claims. */
export function basePreflightFixture() {
    const f = fakeGitHub(33, { onDisk: true });
    const original = f.candidate({ stage: 'update-base', admittedAssignees: ['JFusco'], repairReason: 'conflicts', pr,
        prUrl: `https://github.com/${REPOSITORY}/pull/${pr}`,
        writerRestarts: [1, 2, 3].map(n => ({ workId: 'old-' + n, stage: 'update-base', at: new Date(n).toISOString(), accepted: HEAD, abandoned: HEAD, ref: '' })) });
    f.state.prs.push({ number: pr, html_url: original.prUrl, state: 'open', body: 'Closes #33', head: { sha: HEAD, ref: original.branch },
        base: { ref: 'main', sha: BASE, repo: { full_name: REPOSITORY } } });
    f.state.cards[0].status = 'progress';
    f.state.cards.push({ kind: 'PullRequest', number: pr, id: 'pr-card', status: 'progress' });
    f.state.remote[original.branch] = HEAD;
    type CardCall = { item?: string; mutation: boolean; line: string };
    const controls = {
        before: (_call: CardCall) => {},
        after: (_call: CardCall) => {},
        response: (_call: CardCall, value: string) => value,
        failCard: true,
        failCardOnce: false,
        workerError: 'Synthetic ordinary worker dispatch',
    };
    const execute: Execute = async (program, args, options) => {
        const input = options?.input && JSON.parse(options.input);
        const item = input?.variables?.item, mutation = input?.query?.startsWith('mutation') === true;
        const call = { item, mutation, line: [program, ...args].join(' ') };
        controls.before(call);
        if (controls.failCard && item === 'pr-card' && !mutation) {
            if (controls.failCardOnce) controls.failCard = false;
            throw new Error(HTTP499);
        }
        const response = await f.execute(program, args, options);
        controls.after(call);
        return controls.response(call, response);
    };
    function office(store: Store, engine: Engine) {
        store.state.paused = false;
        const coordinator = new Coordinator(store, engine, execute);
        const job = store.state.coordination!.jobs!.find(j => j.key === key)!;
        const worker = vi.spyOn(engine.agents, 'run').mockImplementation(async () => { throw new Error(controls.workerError); });
        const pump = async () => {
            const ref = { projectId: store.project.id, kind: 'delivery' as const, id: job.id };
            const claim = store.claimWork(ref, 'fixture-scheduler', job.stage)!;
            try { await withAssignment(claim, 'delivery', () => coordinator.pump(ref)); }
            finally { store.finishClaim(claim.id, 'completed'); }
        };
        const tick = (now: Date = new Date()) => reconcileReadRetries(store, now);
        const queue = () => { tick(); expect(job.retry?.nextAt, job.detail).toBeTruthy(); tick(new Date(job.retry!.nextAt)); expect(job.status, job.detail).toBe('queued'); };
        return { store, engine, coordinator, job, worker, pump, tick, queue };
    }
    const reopen = () => { const { store, engine } = f.reopen(); return office(store, engine); };
    return { f, controls, reopen, ...office(f.store, f.engine) };
}

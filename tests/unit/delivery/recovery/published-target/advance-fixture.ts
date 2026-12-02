import { mkdirSync, realpathSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { vi } from 'vitest';
import { interrupted, type InterruptedProducer } from '../retained-candidate/fixture';
import { commandRoute } from '../../../../../server/office/http/commands';
import { GitHubCalls } from '../../../../../server/github/github-calls';
import { Offices } from '../../../../../server/scheduling/offices';
import type { Execute } from '../../../../../server/delivery/publication/original-git';
import type { PublishedTargetAdvance } from '../../../../../src/contracts/published-target';

export async function advanceFixture(producer: InterruptedProducer = {}) {
    const f = await interrupted(false, producer);
    const { job, store } = f, episode = job.publishedTargets!.at(-1)!;
    const config = join(realpathSync(store.dataRoot), 'inspection-gh');
    mkdirSync(config);
    writeFileSync(join(config, 'config.yml'), 'version: "1"\n');
    vi.stubEnv('GH_CONFIG_DIR', config);
    // Distinguish the original publication stop from the subsequent native writer failure, even on a fixed clock.
    const failure = job.staleDraftRefresh!.failure!;
    let now = Date.parse(failure.at) + 1000;
    const clock = { ...store.clock, now: () => new Date(now) };
    store.clock = clock;
    store.state.coordination!.merges = { enabled: true, authorizedAt: failure.at };
    store.save();
    const tip = f.advance('after-writer.md');
    const input: PublishedTargetAdvance = { job: job.id, episode: episode.id, worker: store.state.workLog!.at(-1)!.id,
        claim: job.staleDraftRefresh!.writerClaim!, failureAt: failure.at, published: episode.input.published,
        retained: f.head, admittedTarget: episode.input.target, target: tip, release: f.replacement.commit, previous: '' };
    function reader() {
        const state = { target: tip, base: tip, head: input.published, mergeable: false as boolean | null, refuse: false,
            onCompare: (() => {}) as () => void | Promise<void>, onBoard: (_pass: number) => {}, boardReads: 0, onStatus: (_n: number) => {}, ownerAdded: false, compareBase: '' };
        const calls: string[][] = [];
        const checks: { args: string[]; optionalLocks?: string }[] = [];
        const raw: Execute = async (program, args, options) => {
            if (!options?.readOnly) throw new Error('Unexpected mutation in the assessment.');
            if (program === 'git') {
                if (args[0] === 'status' && args.includes('-z')) {
                    checks.push({ args, optionalLocks: options.env?.GIT_OPTIONAL_LOCKS });
                    state.onStatus(checks.length);
                }
                return f.execute(program, args, options);
            }
            if (program !== 'gh') throw new Error('Unexpected inspection executable');
            calls.push(args);
            if (args[0] === '--version') return 'gh version 2.100.0 (fixture)';
            if (state.refuse) throw new Error('Fixture provider unavailable.');
            const path = args.find(arg => arg.startsWith('repos/'));
            if (path?.includes('/git/ref/heads/')) {
                const branch = decodeURIComponent(path.split('/git/ref/heads/')[1]);
                return JSON.stringify({ ref: 'refs/heads/' + branch, url: 'https://api.github.com/repos/' + store.project.repository + '/git/refs/heads/' + branch,
                    object: { type: 'commit', sha: branch === job.branch ? state.head : state.target } });
            }
            if (path?.includes('/issues/')) {
                const issue = JSON.parse(await f.execute('gh', ['api', path], options));
                if (state.ownerAdded) issue.assignees.push({ login: 'additional-owner' });
                return JSON.stringify(issue);
            }
            if (path?.includes('/pulls/')) {
                const pr = JSON.parse(await f.execute('gh', ['api', path], options));
                return JSON.stringify({ ...pr, merged_at: null, mergeable: state.mergeable,
                    head: { ...pr.head, sha: state.head }, base: { ...pr.base, sha: state.base } });
            }
            if (path?.includes('/compare/')) {
                const [base, target] = path.split('/compare/')[1].split('...');
                const common = f.git(['merge-base', base, target]).trim();
                state.compareBase = base;
                await state.onCompare();
                return JSON.stringify({ url: 'https://api.github.com/' + path, base, tip: target, mergeBase: common,
                    status: common === base ? 'ahead' : 'diverged', ahead: 1, behind: common === base ? 0 : 1, total: 1, returned: 1 });
            }
            if (args[0] === 'pr') {
                const links = JSON.parse(await f.execute(program, args, options));
                return JSON.stringify({ ...links, url: job.prUrl, number: job.pr });
            }
            if (args.includes('graphql') && options.input?.includes('updatedAt optionId')) {
                state.onBoard(++state.boardReads);
                return f.execute(program, args, options);
            }
            throw new Error('Unexpected inspection request: ' + args.join(' '));
        };
        const meter = new GitHubCalls(raw, 'observation-fixture', () => now);
        const offices = { raw, recordPublishedTargetAdvance: Offices.prototype.recordPublishedTargetAdvance };
        const call = (packet = input, activeStore = store, project = store.project.id) => meter.bind(async () => {
            const url = new URL('http://localhost/api/commands?project=' + project);
            const req = new Request(url, { method: 'POST', body: JSON.stringify({action: 'record-published-target-advance', key: job.key, publishedTargetAdvance: packet}) });
            const response = await commandRoute(req, url, { store: activeStore, offices, loadedRevision: {hash: f.replacement.hash} } as never);
            return response!.json();
        });
        return { controls: state, checks, calls, call, quota: () => ({ ledger: meter.ledger.report(), samples: meter.quota.report(), hold: meter.governor.hold() }) };
    }
    return { ...f, input, episode, clock, reader, setNow: (time: number) => { now = time; }, ...reader() };
}

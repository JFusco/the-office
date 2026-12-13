import { randomUUID } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { onTestFinished } from 'vitest';
import type { GitHubRun, WorkTime } from '../../../../src/shared';
import { workflowComparison } from '../../../../server/github/workflow-comparison';
import { checks, workflowPath, workflowTemplates } from '../../../../server/knowledge/sharing/wiki-check';
import { observeWikiRepair } from '../../../../server/knowledge/sharing/wiki-observation';
import { recordAcceptedKnowledge } from '../../../../server/knowledge/outcomes/accepted';
import { sha } from '../../../../server/store/readback-evidence';
import { ControlStore } from '../../../../server/store/control-store';
import type { command } from '../../../../server/workers/process';
import { job, knowledgeStore, result } from '../knowledge-fixture';

export const control = () => {
    const office = new ControlStore(':memory:');
    onTestFinished(() => office.close());
    return office;
};

export function repair(id: number, options: {
    change?: number; repository?: number; workflow?: number; template?: number; fault?: 'local' | 'shared';
} = {}) {
    const { store, close } = knowledgeStore();
    onTestFinished(close);
    const slug = 'example/project-' + id;
    Object.defineProperty(store, 'project', { value: { ...store.project, id: 'project-' + id, repository: slug } });
    const local = store.state.knowledge!;
    local.enabled = true;
    const commit = (label: string) => sha(id + '-' + label).slice(0, 40);
    const ancestor = commit('root'), first = commit('one'), base = commit('two'), head = commit('merged');
    const merge = { ancestor, first, base, head };
    const branch = 'candidate-' + id, pr = 10 + id, repo = { id: options.repository ?? id, full_name: slug };
    const runId = options.workflow ?? 1000 + id, updatedAt = store.clock.now().toISOString();
    const comparison = workflowComparison({ repository: repo, head_repository: repo, head_branch: branch,
        event: 'pull_request', path: workflowPath, head_sha: head, pull_requests: [{ number: pr,
            head: { sha: head, repo, ref: branch }, base: { sha: base, repo, ref: 'main' } }] });
    const run: GitHubRun = { id: runId, comparison, head, branch, attempt: 1, event: 'pull_request',
        workflowId: id, name: 'Wiki integrity', url: 'https://github.com/' + slug + '/actions/runs/' + runId,
        startedAt: updatedAt, createdAt: updatedAt, updatedAt, status: 'completed', conclusion: 'success' };
    store.state.github = { status: 'idle', error: '', observedAt: updatedAt, prs: [], issues: [], runs: [run] };
    const step = result('update-base', { commit: head, branch, prId: pr, summary: 'private input ' + id });
    const record = job({ candidateBase: ancestor, head, branch, pr, steps: [
        { stage: 'prepare-pr', result: result('prepare-pr', { commit: first }) },
        { stage: 'update-base', result: step },
    ] });
    (store.state.coordination!.jobs ??= []).push(record);
    store.transaction(() => recordAcceptedKnowledge(store, { kind: 'job', id: record.id }, 'update-base', 'accepted-' + id, step));
    function issueWriter(job: typeof record) {
        const worker = randomUUID(), session = randomUUID(), provider = 'synthetic', stage = 'github-update-base';
        const work = { id: worker, provider, role: 'developer', stage, requestId: job.id, ticket: job.key,
            sessionId: session, endedAt: updatedAt, status: 'completed', executionStatus: 'completed' } as WorkTime;
        (store.state.workLog ??= []).push(work);
        const dir = resolve(store.dataRoot, 'sessions', worker);
        mkdirSync(dir, { recursive: true });
        const save = (name: string, value: unknown) => writeFileSync(resolve(dir, name), JSON.stringify(value));
        const seal = (writerRouteSha256?: string) => {
            const saved = { result: job.steps.at(-1)!.result, session, provider, writerRouteSha256 };
            save('result.json', saved);
            save('execution-completion.json', { session, provider, workerId: worker, resultSha256: sha(JSON.stringify(saved)) });
        };
        const assign = (candidate?: { head: string; branch: string }, writerBinding?: object) => save('assignment.json', {
            id: worker, stage, role: 'developer', claimId: null, candidate, writerBinding,
            work: { kind: 'delivery', projectId: store.project.id, id: job.id }, scope: { repository: slug },
        });
        seal();
        assign();
        return { work, save, seal, assign };
    }
    const writer = issueWriter(record);

    const trees = new Map<string, Map<string, string>>();
    for (const ref of Object.values(merge)) {
        const tree = new Map(Object.entries(checks));
        const blobs: Map<string, string> = tree;
        blobs.set(workflowPath, workflowTemplates[options.template ?? 0]);
        if (ref !== head || options.fault !== 'shared') blobs.set('wiki/connections.md', commit('links-' + ref));
        blobs.set('scripts/wiki/graph/data/graph.json', commit('graph-' + ref));
        const authored = (side: string) => sha((options.change ?? id) + side).slice(0, 40);
        if (ref === first || ref === head) blobs.set('wiki/left.md', authored('left'));
        if (ref === base || (ref === head && options.fault !== 'local')) blobs.set('wiki/right.md', authored('right'));
        trees.set(ref, blobs);
    }
    const execute: typeof command = async (program, args, opts) => {
        if (program !== 'git' || opts?.env?.GIT_NO_LAZY_FETCH !== '1' || opts?.cwd !== store.project.repo) throw Error('Unexpected command');
        if (args[2] === 'show' && args.at(-1) === head) return first + ' ' + base;
        if (args[2] === 'merge-base') return ancestor;
        if (args[2] !== 'ls-tree') throw Error('Unexpected Git command');
        const tree = trees.get(args[args.indexOf('--') - 1])!;
        return [...tree].map(([path, blob]) => '100644 blob ' + blob + '\t' + path + '\0').join('');
    };
    return { store, local, run, record, merge, trees, execute, ...writer, issueWriter,
        observe: () => observeWikiRepair(store, execute) };
}

import { vi, expect } from 'vitest';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { ciFixture, newHead } from './ci-repair';
import { currentAssignment } from '../../server/workers/assignment-context';
import * as processes from '../../server/workers/process';
import { workerProfile } from '../../server/workers/worker-profiles';
import { digest, rootArtifact } from '../../server/store/readback-evidence';
import * as completion from '../../server/workers/worker-completion';

export function replaceWorkerResult(root: string, work: { id: string; sessionId: string }, result: unknown) {
    const dir = resolve(root, 'sessions', work.id), wrapper = { session: work.sessionId, provider: 'codex', result };
    writeFileSync(resolve(dir, 'result.json'), JSON.stringify(wrapper));
    writeFileSync(resolve(dir, 'execution-completion.json'), JSON.stringify({ workerId: work.id, session: work.sessionId, provider: 'codex', resultSha256: digest(wrapper) }));
}

export function setup(onDisk = false) {
    const f = ciFixture(onDisk); Object.assign(f.job, { stage: 'ci-recovery', status: 'working', mergeCommit: newHead, ciRecoveryAttemptAt: '2026-11-09T08:00:00Z' });
    vi.spyOn(processes, 'processGroupAlive').mockReturnValue(false);
    const putWorker = (stage: string, readOnly: boolean, result: unknown) => {
        const id = crypto.randomUUID(), sessionId = `native-${id}`, claim = currentAssignment()?.claim || f.store.claimWork({ projectId: 'brain', kind: 'delivery', id: f.job.id }, id, 'ci-recovery')!;
        const work: any = { id, sessionId, claimId: claim.id, lane: 'delivery', requestId: f.job.id, ticket: f.job.key, role: 'pm', provider: 'codex', stage,
            status: 'completed', executionStatus: 'completed', startedAt: '2026-11-09T08:00:01Z', endedAt: '2026-11-09T08:00:02Z', processId: 2147483400 };
        f.store.state.workLog ??= []; f.store.state.workLog.push(work); if(!currentAssignment())f.store.finishClaim(claim.id, 'completed');
        const dir = resolve(f.root, 'sessions', id); mkdirSync(dir, { recursive: true });
        const put = (name: string, value: unknown) => writeFileSync(resolve(dir, name), JSON.stringify(value));
        const profile = workerProfile(stage, readOnly);
        put('provider.json', { project: 'brain', repository: f.store.project.repository, role: 'pm', provider: 'codex', readOnly });
        put('capabilities.json', profile);
        put('assignment.json', { id, stage, role: 'pm', lane: 'delivery', claimId: claim.id, work: claim.work, scope: { repository: f.store.project.repository, worktree: f.store.project.repo, artifacts: dir }, profile: profile.name });
        put('assignment-identity.json', { attemptId: id, requestId: f.job.id, projectId: 'brain', repository: f.store.project.repository, role: 'pm', threadId: sessionId });
        replaceWorkerResult(f.root, work, result);
        return work;
    };
    const original = putWorker('ci-recovery', false, { outcome: 'needs-human', issue: 0, summary: 'Provider download failure; no writes', receipts: [] });
    const roots = { codex: resolve(f.root, 'native'), claude: resolve(f.root, 'claude') }, directory = resolve(roots.codex, '2026/11/09'); mkdirSync(directory, { recursive: true });
    const nativePath = resolve(directory, `rollout-${original.sessionId}.jsonl`), input = JSON.stringify({ cmd: 'gh api repos/JFusco/brain/pulls/323' });
    const rows = [{ type: 'session_meta', payload: { id: original.sessionId, cwd: f.store.project.repo } },
        { type: 'response_item', payload: { type: 'function_call', call_id: 'original-read', name: 'exec_command', arguments: input } },
        { type: 'response_item', payload: { type: 'function_call_output', call_id: 'original-read', output: 'Synthetic PR read' } }];
    writeFileSync(nativePath, rows.map(r => JSON.stringify(r)).join('\n'));
    const audit = { outcome: 'passed', originalWorkerId: original.id, nativeSha256: rootArtifact(roots.codex, nativePath).sha256,
        completeNativeExecution: true, noExternalWrites: true, summary: 'Complete original execution was read-only', calls: [{ id: 'original-read', inputSha256: digest(input), classification: 'read-only' }] };
    let runs = 0;
    f.engine.agents.run = async (_role, task, _schema, options) => {
        runs++; expect(task).toContain('EVERY paired call'); expect(options?.readOnly).toBe(true);
        putWorker('ci-recovery-original-readback', true, structuredClone(audit)); return structuredClone(audit) as any;
    };
    const useNativeFixture = () => {
        const offline = completion.offlineNativeEvidence;
        vi.spyOn(completion, 'offlineNativeEvidence').mockImplementation((store, work, cwd, _roots, outputs, allowEmpty) =>
            offline(store, work, cwd, roots, outputs, allowEmpty));
    };
    return { ...f, original, roots, nativePath, audit, putWorker, useNativeFixture, runs: () => runs };
}

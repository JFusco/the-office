import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';
import { jiraStagePrompt } from '../../../../server/jira-azure/prompts/jira-stage';
import { qaPlanEvidenceGap, qaRunDirectory } from '../../../../server/jira-azure/qa/run-directory';
import { projectById } from '../../../../server/office/projects';
import { legacyQA } from '../../../../server/qa/assignment';
import { Store } from '../../../../server/store/store';
import type { QAPlanRetry, QAPlanRetryRequest } from '../../../../src/contracts/qa-plan-retry';
import type { DeliveryRequest } from '../../../../src/shared';
import { decision, ticket } from '../parking/fixtures';

test('reads the exact corrected run, proof and original evidence from consumed history', () => {
    const dataRoot = mkdtempSync(resolve(tmpdir(), 'cec-qa-retry-history-'));
    const dbPath = resolve(dataRoot, 'office.sqlite'), project = projectById('cec');
    let store = new Store(dbPath, project, dataRoot);
    try {
        const original = ticket('QA'), key = 'CEC-154', runRoot = resolve(dataRoot, 'runs', original.runId);
        const fromRunDir = resolve(runRoot, '.qa/runs/qa-retest-4'), toRunDir = resolve(runRoot, '.qa/runs/qa-retest-5');
        const consumedAt = '2026-11-15T05:37:27.270Z';
        const originalResult = decision('', { qaRunDir: fromRunDir, paidRuns: 0, resolution: null });
        const proof: QAPlanRetryRequest['proof'] = { workerId: 'original-worker', fingerprint: '1'.repeat(64), commit: original.commit,
            stage: 'retest', attempt: 4, fromRunDir, toRunDir, guideDigest: '2'.repeat(64),
            artifacts: [{ path: resolve(fromRunDir, 'plan.json'), sha256: '3'.repeat(64) }] };
        const binding: QAPlanRetryRequest = { proof, acknowledgeIncompleteHistory: true, approvedAt: '2026-11-15T05:33:11.487Z', consumedAt };
        const request: DeliveryRequest = { id: 'consumed-decision', key, action: 'resume-ticket', requestedAt: binding.approvedAt,
            status: 'completed', error: '', qaPlanRetry: binding };
        const history: QAPlanRetry = { ...proof, at: consumedAt, requestId: request.id, originalResult };
        Object.assign(original, { key, stage: 'retest', attempt: 5, repairAttempts: { F1: 2 }, qaPlanRetries: [history] });
        store.state.deliveryQueue = [request];
        store.state.tickets = [original];
        store.save();
        store.close();
        store = new Store(dbPath, project, dataRoot);

        const saved = store.ticket(key);
        expect(store.state.deliveryQueue).toEqual([request]);
        expect(saved.qaPlanRetries).toEqual([history]);
        expect(saved.repairAttempts).toEqual({ F1: 2 });
        expect(saved.results.retest?.qaRunDir).toBeUndefined();
        expect(saved.qaPlanContinuations).toBeUndefined();
        expect(legacyQA(saved, 'retest')).toBe(true);
        expect(qaRunDirectory(saved, 'retest', runRoot)).toBe(toRunDir);
        expect(() => qaRunDirectory({ ...saved, commit: 'b'.repeat(40) }, 'retest', runRoot)).toThrow('retry identity changed');
        expect(() => qaRunDirectory({ ...saved, qaPlanRetries: [{ ...history, toRunDir: fromRunDir }] }, 'retest', runRoot)).toThrow('retry identity changed');
        const passed = { ...originalResult, outcome: 'passed' as const };
        expect(qaPlanEvidenceGap(saved, 'retest', passed, runRoot)).toContain('incomplete history');
        expect(qaPlanEvidenceGap(saved, 'retest', { ...passed, qaRunDir: toRunDir }, runRoot)).toBe('');
        const prompt = jiraStagePrompt(store, saved, 'retest', 'qa', runRoot);
        expect(prompt).toContain('--run-id qa-retest-5');
        expect(prompt).toContain('ONE CORRECTED CEC-154 PLAN');
    } finally {
        store.close();
        rmSync(dataRoot, { recursive: true, force: true });
    }
});

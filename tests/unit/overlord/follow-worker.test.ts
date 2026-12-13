import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { afterEach, expect, test, vi } from 'vitest';
import { displayAuthority } from '../../../server/overlord/display-authority';
import { displayProposalPrompt } from '../../../server/overlord/display-proposal';
import { buildCandidate } from '../../../server/overlord/candidate-build';
import type { FollowPolicy } from '../../../server/overlord/follow-policy';
import type { Follow } from '../../../server/overlord/follow-repair';
import { accountHeld, followWorker } from '../../../server/overlord/follow-worker';
import { digest } from '../../../server/overlord/repair-case';
import type { repairSession } from '../../../server/overlord/repair-session';
import { holdReason, RepairStop } from '../../../server/overlord/repair-stop';
import { reviewedRepair } from '../../../server/overlord/reviewed-repair';
import { DEVELOPER_MODEL } from '../../../server/workers/claude';
import type { command } from '../../../server/workers/process';
import { proof } from './repair-fixture';

vi.mock('../../../server/overlord/candidate-build', () => ({ buildCandidate: vi.fn() }));
afterEach(() => { vi.resetAllMocks(); });
const bot = { appId: 1, installationId: 2, repositoryId: 3, botId: 4, botLogin: 'repair[bot]' };

function fixture(fault = '') {
    const { candidate, claim, base, head, branch } = proof();
    const diagnosis = { route: 'display', summary: 'A verified text mismatch.' } as const;
    const row: Follow = { id: 'inc-0123456789abcdef', key: claim, policy: digest('policy'), instance: 'fixture', source: base,
        issue: 38, stage: 'prepare', verified: { issue: digest('issue') }, reason: '', diagnosis };
    const display = candidate.files[0].path;
    const config: FollowPolicy = { version: 1, checks: '/synthetic/qualified', sha256: digest('checks'), hook: digest('hooks'),
        repo: '/synthetic/source', executables: {}, mode: 'deliver', repositoryId: bot.repositoryId,
        grant: { files: [display], test: candidate.test, bindings: [], source: base, claim } };
    const current = vi.fn(() => true), recheck = vi.fn(async () => true);
    const original = 'export const label = () => "before";';
    const bundle = [
        { path: fault === 'extra' ? 'src/people/unapproved.ts' : display, text: 'export const label = () => "after";' },
        { path: candidate.test, text: "import { test, expect } from 'vitest'; import { label } from '../../../src/health/status'; " +
            "test('status', () => expect(label()).toBe('after'));" },
    ];
    const execute = vi.fn<typeof command>(async (program, args, options) => {
        expect(program).toBe('git');
        expect(args).toEqual(['show', base + ':' + display]);
        expect(options).toMatchObject({ cwd: config.repo, readOnly: true });
        return original;
    });
    const actions: string[] = [];
    const session = vi.fn<typeof repairSession>(async input => {
        const { task, prompt } = input;
        expect(prompt).toContain('untrusted');
        expect(input.current()).toBe(true);
        actions.push(task.stage);
        if (task.stage === 'investigate') {
            expect(prompt).toContain('Fixture evidence');
            return { provider: 'claude', model: DEVELOPER_MODEL, effort: null, session: 'diagnose',
                result: fault === 'invalid' ? { ...diagnosis, grant: true } : diagnosis };
        }
        if (task.stage === 'repair') {
            expect(input.head).toBe(base);
            expect(prompt).toContain(JSON.stringify(original).slice(1, -1));
            if (fault === 'lost') current.mockReturnValue(false);
            return { provider: 'codex', model: 'gpt-6.2-sol', effort: 'medium', session: candidate.writer, result: { files: bundle } };
        }
        expect(task).toMatchObject({ stage: 'review', allowSameProvider: config.review === 'distinct-model',
            writer: { session: candidate.writer, provider: 'codex', model: 'gpt-6.2-sol', effort: 'medium', head: input.head } });
        const { fingerprint, target } = JSON.parse(prompt.split('\n').at(-1)!);
        expect(fingerprint).toBe(digest(target));
        expect(target).toEqual(input.head === base ? { digest: digest(bundle) } : candidate);
        const approve = input.head === head;
        if (approve && fault === 'expired') recheck.mockResolvedValue(false);
        if (approve && fault === 'recheck-error') recheck.mockRejectedValueOnce(Error('private safety read failure'));
        const reader = fault === 'unapproved-pair' || config.review === 'distinct-model'
            ? { provider: 'codex' as const, model: fault === 'same-model' ? 'gpt-6.2-sol' : 'gpt-6.2-astra',
                effort: fault === 'wrong-effort' ? 'medium' : 'high' }
            : { provider: 'claude' as const, model: DEVELOPER_MODEL, effort: null };
        return { ...reader, session: fault === 'writer' ? candidate.writer :
            approve && fault !== 'reuse-review' ? 'implementation-review' : 'execution-review',
            result: { approved: fault !== (approve ? 'refused' : 'unsafe'), displayOnly: fault !== 'sensitive',
                fingerprint: fault === 'mismatch' ? digest('other') : fingerprint, reason: 'fixture' } };
    });
    vi.mocked(buildCandidate).mockImplementation(async input => {
        expect(input).toMatchObject({ source: base, claim, branch, writer: candidate.writer, dir: '/synthetic/case/candidate',
            author: { login: bot.botLogin, id: bot.botId }, files: bundle });
        expect(await input.preReview(input.files, base)).toBe(true);
        actions.push('isolated-check');
        const review = await input.review(candidate, input.dir);
        return { candidate, review, cwd: input.dir };
    });
    const records: Follow['reviews'][] = [];
    const worker = followWorker(config, row, '/synthetic/case', '/synthetic/data', bot, current, recheck,
        async () => ({ packet: { incident: { id: row.id, fingerprint: digest('incident'), revision: 1 },
            release: { status: 'verified', commit: row.source }, cause: 'Fixture evidence' } }), execute, session,
        () => { records.push(structuredClone(row.reviews)); });
    return { row, config, current, recheck, execute, actions, session, worker, diagnosis, records, prepare: () => worker.prepare(branch) };
}

test('a structured diagnosis confers no publication or writer capability', async () => {
    const f = fixture();
    delete f.row.diagnosis;
    expect(await f.worker.diagnose()).toEqual(f.diagnosis);
    expect(f.actions).toEqual(['investigate']);
    expect(f.row.diagnosis).toBeUndefined();
    expect(f.execute).not.toHaveBeenCalled();
    expect(buildCandidate).not.toHaveBeenCalled();
    await expect(fixture('invalid').worker.diagnose()).rejects.toThrow();
});

test('a scoped proposal receives distinct execution and implementation reviews bound to their inputs', async () => {
    const f = fixture(), { candidate, review } = await f.prepare();
    expect(f.actions).toEqual(['repair', 'review', 'isolated-check', 'review']);
    expect(new Set(f.session.mock.calls.map(([input]) => input.id)).size).toBe(3);
    expect(f.execute).toHaveBeenCalledTimes(1);
    expect(reviewedRepair(candidate, review, f.row.key, f.row.source, candidate.branch)).toBeTruthy();
    expect(review.reviewer).toBe('implementation-review');
});

test('distinct models still require two fresh reviews on their respective source and candidate fingerprints', async () => {
    const f = fixture();
    f.config.review = 'distinct-model';
    const { candidate, review } = await f.prepare();
    expect(review.reviewer).toBe('implementation-review');
    expect(review.fingerprint).toBe(digest(candidate));
    expect(f.session.mock.calls.map(([input]) => input.head)).toEqual([candidate.base, candidate.base, candidate.head]);
});

test.each(['unapproved-pair', 'same-model', 'wrong-effort', 'writer', 'reuse-review', 'mismatch'])(
    'same provider cannot reuse or weaken review evidence (%s)', async fault => {
        const f = fixture(fault);
        if (fault !== 'unapproved-pair') f.config.review = 'distinct-model';
        await expect(f.prepare()).rejects.toThrow();
        expect(f.actions.includes('isolated-check')).toBe(fault === 'reuse-review');
    });

test.each(['no-diagnosis', 'learning', 'no-grant', 'different-claim', 'different-source', 'diagnose-only', 'stale', 'paused'])(
    'no source or model access for %s', async fault => {
        const f = fixture();
        if (fault === 'no-diagnosis') delete f.row.diagnosis;
        if (fault === 'learning') f.row.diagnosis!.route = 'learning';
        if (fault === 'no-grant') delete f.config.grant;
        if (fault === 'different-claim') f.config.grant!.claim = digest('other');
        if (fault === 'different-source') f.config.grant!.source = '9'.repeat(40);
        if (fault === 'diagnose-only') f.config.mode = 'diagnose';
        if (fault === 'stale') f.recheck.mockResolvedValue(false);
        if (fault === 'paused') f.current.mockReturnValue(false);
        await expect(f.prepare()).rejects.toThrow();
        expect(f.execute).not.toHaveBeenCalled();
        expect(f.session).not.toHaveBeenCalled();
        expect(buildCandidate).not.toHaveBeenCalled();
    });

test.each(['lost', 'extra', 'unsafe', 'refused', 'sensitive', 'mismatch', 'expired'])('cannot adopt %s evidence', async fault => {
    const f = fixture(fault);
    await expect(f.prepare()).rejects.toThrow();
    if (['extra', 'lost'].includes(fault)) expect(buildCandidate).not.toHaveBeenCalled();
    if (!['refused', 'expired'].includes(fault)) expect(f.actions).not.toContain('isolated-check');
    expect(f.row.candidate).toBeUndefined();
});

test('a rejected safety recheck stops preparation after candidate approval is checkpointed', async () => {
    const f = fixture('recheck-error');
    const stop = await f.prepare().catch(error => error);
    expect(stop).toBeInstanceOf(RepairStop);
    expect(stop).toMatchObject({ code: 'ownership', step: 'approve' });
    expect(holdReason(stop)).toBe('Candidate review. Office ownership, source or publication eligibility could not be reverified.');
    expect(f.records.at(-1)?.approve?.outcome).toBe('approved');
    expect(f.row.candidate).toBeUndefined();
});

test('the per-account quota read sees only active Claude holds in the isolated control database', () => {
    const data = mkdtempSync(join(tmpdir(), 'office-worker-hold-'));
    const db = new DatabaseSync(join(data, 'office-control.sqlite'));
    try {
        db.exec("CREATE TABLE claude_quota_observations(until TEXT); INSERT INTO claude_quota_observations VALUES('2000-01-01T00:00:00.000Z')");
        expect(accountHeld(data, 'claude')).toBe(false);
        db.exec("INSERT INTO claude_quota_observations VALUES('2999-01-01T00:00:00.000Z')");
        expect(accountHeld(data, 'claude')).toBe(true);
        expect(accountHeld(data, 'codex')).toBe(false);
    } finally { db.close(); rmSync(data, { recursive: true, force: true }); }
});

test.each(['slack-activity-expiry-v2', 'build-observation-skew-v1'])(
    'the writer gets the exact %s instruction and a substitute is rejected before review', async probe => {
        const f = fixture();
        const { id, grant } = displayAuthority(f.row.source, probe)!;
        Object.assign(f.row, { id, key: grant.claim });
        f.config.grant = grant;
        f.execute.mockResolvedValue('substitute');
        f.session.mockResolvedValueOnce({ provider: 'codex', model: 'gpt-6.2-sol', effort: 'medium', session: 'writer',
            result: { files: [{ path: grant.files[0], text: 'substitute' }, { path: grant.test, text: 'replacement' }] } });
        await expect(f.prepare()).rejects.toThrow('Unexpected display correction');
        expect(f.execute.mock.calls[0][1]).toEqual(['show', f.row.source + ':' + grant.files[0]]);
        expect(f.session).toHaveBeenCalledOnce();
        expect(f.session.mock.calls[0][0].prompt).toContain(displayProposalPrompt(probe));
        expect(buildCandidate).not.toHaveBeenCalled();
    });

test.each([
    ['unsafe', 'preflight', 'refused', 'refused'],
    ['sensitive', 'preflight', 'scope', 'scope'],
    ['writer', 'preflight', 'session', 'session'],
    ['mismatch', 'preflight', 'fingerprint', 'fingerprint'],
    ['refused', 'approve', 'refused', 'refused'],
    ['reuse-review', 'approve', 'session', 'session'],
    ['expired', 'approve', 'ownership', 'approved'],
] as const)('records a distinct private result when %s stops the repair', async (fault, step, code, outcome) => {
    const f = fixture(fault);
    await expect(f.prepare()).rejects.toMatchObject({ code, step });
    const [last] = f.session.mock.calls.at(-1)!;
    expect(f.row.reviews?.[step]).toMatchObject({ decisionId: last.id, head: last.head, outcome });
    if (step === 'approve') expect(f.row.reviews?.preflight?.outcome).toBe('approved');
    expect(JSON.stringify(f.row.reviews)).not.toMatch(/fixture|execution-review|implementation-review/);
    expect(f.row.candidate).toBeUndefined();
});

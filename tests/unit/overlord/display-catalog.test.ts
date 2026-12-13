import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { expect, test, vi } from 'vitest';
import { actionFacts } from '../../../server/incidents/action-facts';
import { DISPLAY_PROBE, displaySpec } from '../../../server/incidents/display-check';
import { currentDisplay, displayAuthority, displayPolicy, permittedDisplay } from '../../../server/overlord/display-authority';
import { withFollowCheckpoint } from '../../../server/overlord/follow-checkpoint';
import { permitsRepair } from '../../../server/overlord/follow-operations';
import { followPolicy, type FollowPolicy } from '../../../server/overlord/follow-policy';
import { boundFix, type Follow } from '../../../server/overlord/follow-repair';
import { database } from '../../../server/overlord/read-checkpoint';
import { readOffice } from '../../../server/overlord/read-office';
import { digest, repairCase } from '../../../server/overlord/repair-case';
import { reviewedRepair, type Candidate } from '../../../server/overlord/reviewed-repair';
import { AT } from '../incidents/incident-fixture';
import { check, displayOffice, merge, source } from '../incidents/display-fixture';
import { checkpointFixture, diagnostic } from './follow-checkpoint-fixture';
import { fixture } from './fixture';
import { proof } from './repair-fixture';

const probes = ['slack-activity-expiry-v1', 'build-observation-skew-v1'];
function sample(probe: string) {
    const spec = displaySpec(probe)!, other = displaySpec(probes.find(p => p !== probe))!;
    const reading = { ...check(), probe, selector: spec.before };
    const [incident] = displayOffice().sync(reading).incidents;
    const { key } = repairCase(incident), { grant } = displayAuthority(source, probe)!;
    const policy: FollowPolicy = { ...diagnostic, mode: 'deliver', grant };
    const row = { id: incident.id, source, key, stage: 'diagnose' as const, verified: {}, reason: '', instance: 'current', policy: digest(policy) };
    return { spec, other, reading, incident, grant, row, policy };
}

test.each(probes)('only the exact %s episode can use its explicitly installed grant', async probe => {
    const { spec, other, reading, incident, grant, row, policy } = sample(probe);
    const f = fixture();
    Object.assign(f.item, incident, { actionFacts: actionFacts(incident, new Map(), AT, reading) });
    expect(currentDisplay(f.item, source)).toBe(true);
    expect(currentDisplay(f.item, merge)).toBe(false);
    expect((await readOffice(f.source)).selected).toBe(incident.id);
    expect(grant).toMatchObject({ claim: row.key, source, files: [spec.file], test: spec.test,
        bindings: [{ subject: spec.subject, route: { action: 'recheck-display', expectedStage: spec.stage, payload: { key: probe } } }] });
    expect(permitsRepair(row, incident, { policy, hash: row.policy })).toBe(true);
    expect(displayPolicy({ ...diagnostic, mode: 'deliver', pilot: DISPLAY_PROBE }, row)).toBeUndefined();
    expect(displayPolicy({ ...policy, grant: displayAuthority(source, other.probe)!.grant }, row)).toBeUndefined();
    expect(displayPolicy(policy, { ...row, source: merge })).toBeUndefined();
    expect(displayPolicy(policy, { ...row, key: digest('other') })).toBeUndefined();
    expect(displayAuthority(source, 'unknown')).toBeUndefined();
    incident.subjects[0].episodeCount++;
    expect(permittedDisplay(policy, incident, source)).toBe(false);
});

test.each(probes)('no pilot, partial grant or generic fallback can borrow %s', async probe => {
    const { file, dir, row: ordinary } = await checkpointFixture();
    const { spec, other, policy, row, grant } = sample(probe);
    const read = (value: unknown) => {
        writeFileSync(file, JSON.stringify(value));
        return followPolicy(dir);
    };
    expect(read(policy)?.policy).toEqual(policy);
    expect(() => read({ ...diagnostic, mode: 'deliver', pilot: probe })).toThrow();
    expect(displayPolicy(policy, ordinary)).toBeUndefined();
    expect(displayPolicy(diagnostic, row)).toBeUndefined();
    for (const change of [{ test: other.test }, { files: [other.file] }, { files: [...grant.files, 'src/health/extra.ts'] },
        { source: merge }, { claim: digest('other') }, { bindings: displayAuthority(source, other.probe)!.grant.bindings }])
        expect(() => read({ ...policy, grant: { ...grant, ...change } })).toThrow();
    for (const change of [{ files: [spec.file] }, { test: spec.test }, { files: [spec.file.toUpperCase()] }]) {
        const generic = { ...grant, files: ['src/health/other.ts'], test: 'tests/unit/ui/other.test.ts', bindings: [], ...change };
        expect(displayPolicy({ ...policy, grant: generic }, ordinary)).toBeUndefined();
    }
});

test.each(probes)('the policy refuses duplicate grants and payload keys ending in %s', async probe => {
    const { dir, file } = await checkpointFixture();
    const { policy, other } = sample(probe);
    const original = JSON.stringify(policy);
    const otherGrant = displayAuthority(source, other.probe)!.grant;
    const read = (raw: string) => {
        writeFileSync(file, raw);
        return followPolicy(dir)?.policy;
    };
    expect(read(original)).toEqual(policy);
    expect(() => read(original.replace('"grant":', `"grant":${JSON.stringify(otherGrant)},"grant":`))).toThrow(/Duplicate JSON/);
    for (const key of ['"key"', String.raw`"\u006bey"`])
        expect(() => read(original.replace('"key":', `${key}:"${other.probe}","key":`))).toThrow(/Duplicate JSON/);
});

function mergedCheckpoint(row: Follow, grant: NonNullable<FollowPolicy['grant']>) {
    const { candidate: template, review: approval } = proof();
    const issue = 38, pr = 39, branch = 'codex/' + issue + '-repair-' + row.key.slice(0, 12);
    const candidate: Candidate = {
        ...template, claim: row.key, base: row.source, branch, test: grant.test,
        files: [{ path: grant.files[0], mode: '100644', change: 'modify' }, { path: grant.test, mode: '100644', change: 'add' }],
        red: { ...template.red, commit: row.source, cause: row.key },
    };
    const review = { ...approval, fingerprint: digest(candidate), receipt: digest([approval.reviewer, row.key]) };
    const reviewed = reviewedRepair(candidate, review, row.key, row.source, branch)!;
    return { ...row, stage: 'observe', merge: 'f'.repeat(40), launch: 'returned', issue, pr, candidate, review,
        fixEvent: 'bind-' + digest(row.key), verified: { merge: digest([row.key, 'merge', { pr, ...reviewed }]) } } satisfies Follow;
}

test.each([...probes, DISPLAY_PROBE])('a merged %s case rechecks its detector and original policy before each continuation', async probe => {
    const { data, dir, file } = await checkpointFixture();
    const { policy: explicit, other, row, grant } = sample(probe);
    const policy = probe === DISPLAY_PROBE ? { ...diagnostic, mode: 'deliver', pilot: DISPLAY_PROBE } : explicit;
    const configure = (value: string) => writeFileSync(join(dir, 'display-check.json'),
        JSON.stringify({ version: 1, probe: value }), { mode: 0o600 });
    const resume = () => withFollowCheckpoint(data, false, async scope => ({ grant: scope.policy.grant, row: scope.journal.active() }));
    writeFileSync(file, JSON.stringify(policy));
    const saved = mergedCheckpoint({ ...row, policy: followPolicy(dir)!.hash }, grant);
    configure(other.probe);
    expect(await withFollowCheckpoint(data, true, async () => true)).toBeUndefined();
    configure(probe);
    await withFollowCheckpoint(data, true, async scope => {
        scope.journal.save(saved);
        expect(scope.current()).toBe(true);
        configure(other.probe);
        expect(scope.current()).toBe(false);
    });
    expect(await resume()).toBeUndefined();
    configure(probe);
    expect(await resume()).toEqual({ grant, row: saved });
    writeFileSync(file, JSON.stringify({ ...explicit, grant: displayAuthority(merge, probe)!.grant }));
    expect(await resume()).toBeUndefined();
    writeFileSync(file, JSON.stringify(diagnostic));
    expect(await resume()).toBeUndefined();
    writeFileSync(file, JSON.stringify(policy));
    expect(await resume()).toEqual({ grant, row: saved });
});

test.each(probes.flatMap(probe => ['swapped review', 'missing review', 'changed merge intent'].map(fault => [probe, fault] as const)))(
    'a merged %s checkpoint with %s stays unchanged on restart', async (probe, fault) => {
        const { data, dir, file } = await checkpointFixture();
        const { policy, row, grant, other } = sample(probe);
        writeFileSync(file, JSON.stringify(policy));
        writeFileSync(join(dir, 'display-check.json'), JSON.stringify({ version: 1, probe }), { mode: 0o600 });
        const saved: Follow = mergedCheckpoint({ ...row, policy: followPolicy(dir)!.hash }, grant);
        if (fault === 'swapped review') {
            const otherCase = sample(other.probe);
            saved.review = mergedCheckpoint(otherCase.row, otherCase.grant).review;
        } else if (fault === 'missing review') delete saved.review;
        else saved.verified.merge = digest('another merge intent');
        await withFollowCheckpoint(data, true, async ({ journal }) => journal.save(saved));
        const resume = vi.fn(async () => true);
        expect(await withFollowCheckpoint(data, false, resume)).toBeUndefined();
        expect(resume).not.toHaveBeenCalled();
        const db = new DatabaseSync(database(dir), { readOnly: true });
        try {
            expect(db.prepare('SELECT body FROM overlord_follow WHERE id=?').get(row.key)?.body).toBe(JSON.stringify(saved));
        } finally { db.close(); }
    });

test.each(probes)('after deployment the cleared %s subject still needs the original binding and episode', probe => {
    const { incident, row, other, grant } = sample(probe);
    const fixEvent = 'bind-' + digest('original'), saved = { ...row, merge, fixEvent };
    incident.fixes = [{ event: fixEvent, commit: merge, bindings: grant.bindings,
        pullRequest: null, boundAt: AT.toISOString(), onMain: true }];
    incident.subjects[0].status = 'cleared';
    incident.subjects[0].clearedAt = AT.toISOString();
    expect(boundFix(saved, incident)).toBe(incident.fixes[0]);
    expect(boundFix({ ...saved, key: digest('changed') }, incident)).toBeUndefined();
    incident.fixes[0].bindings = displayAuthority(source, other.probe)!.grant.bindings;
    expect(boundFix(saved, incident)).toBeUndefined();
    incident.fixes[0].bindings = grant.bindings;
    incident.subjects[0].episodeCount++;
    expect(boundFix(saved, incident)).toBeUndefined();
});

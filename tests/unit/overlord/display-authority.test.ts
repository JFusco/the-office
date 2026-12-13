import { rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { actionFacts } from '../../../server/incidents/action-facts';
import { DISPLAY_FILE, DISPLAY_PROBE, DISPLAY_PROJECT } from '../../../server/incidents/display-check';
import { currentDisplay, displayAuthority, displayPolicy, permittedDisplay } from '../../../server/overlord/display-authority';
import { withFollowCheckpoint } from '../../../server/overlord/follow-checkpoint';
import { followOffice } from '../../../server/overlord/follow-office';
import { permitsRepair } from '../../../server/overlord/follow-operations';
import { followPolicy, type FollowPolicy } from '../../../server/overlord/follow-policy';
import { readOffice } from '../../../server/overlord/read-office';
import { digest, repairCase } from '../../../server/overlord/repair-case';
import { AT } from '../incidents/incident-fixture';
import { check, displayOffice, merge, source } from '../incidents/display-fixture';
import { checkpointFixture, diagnostic } from './follow-checkpoint-fixture';
import { fixture } from './fixture';

const enabled: FollowPolicy = { ...diagnostic, mode: 'deliver', pilot: DISPLAY_PROBE };
function sample() {
    const [incident] = displayOffice().sync(check()).incidents, { key } = repairCase(incident);
    const row = { id: incident.id, source, key, stage: 'diagnose' as const, verified: {}, reason: '', instance: 'current', policy: digest(enabled) };
    const facts = actionFacts(incident, new Map(), AT, check());
    const f = fixture();
    Object.assign(f.info, { repairResumes: { enabled: true, revision: 1, at: null, reason: 'verified' }, busy: false });
    Object.assign(f.item, incident, { actionFacts: facts });
    return { ...f, incident, row };
}

test('only the loaded Office can prove this one case, without submitting a project recovery', async () => {
    const f = sample();
    const report = await readOffice(f.source);
    expect(report.selected).toBe(f.incident.id);
    expect(report.recovery?.targets).toEqual([]);
    const office = followOffice(f.dir, 4318, async url => Response.json(await f.source.read(new URL(String(url)).pathname)), f.source.release);
    expect(await office.active(f.incident.id)).toMatchObject({ instance: 'current', source });
    const reserved = { projectId: DISPLAY_PROJECT, ownershipFresh: true };
    for (const conflicts of [[reserved], [{ ...reserved, ownershipFresh: false }], [reserved, reserved]]) {
        f.info.readiness.push(...conflicts);
        expect((await readOffice(f.source)).selected).toBeNull();
        expect(await office.active(f.incident.id)).toBeNull();
        f.info.readiness.splice(-conflicts.length);
    }
    for (const conflictAt of [1, 2]) {
        let reads = 0;
        const transient = followOffice(f.dir, 4318, async url => {
            const path = new URL(String(url)).pathname;
            if (path === '/api/health' && ++reads === conflictAt)
                return Response.json({ ...f.info, readiness: [...f.info.readiness, reserved] });
            return Response.json(await f.source.read(path));
        }, f.source.release);
        expect(await transient.active(f.incident.id)).toBeNull();
    }
    f.item.actionFacts = [];
    expect((await readOffice(f.source)).selected).toBeNull();
    expect(await office.active(f.incident.id)).toBeNull();
});

test('observing a completed display check requires the recorded activation, original source and saved build', async () => {
    const f = sample(), { status: _, ...release } = check(merge, true).release;
    const receipt = { ...f.active, ...release, previous: source };
    const health = { ...f.info, release: { ...release, status: 'verified' } };
    const verified = { ...f.incident, state: 'verified', fixes: [{
        commit: merge, deployed: { release }, bindings: displayAuthority(source)!.grant.bindings,
    }] };
    const office = followOffice(f.dir, 4318, async url =>
        Response.json(new URL(String(url)).pathname === '/api/health' ? health : { incident: verified, events: [] }),
        () => receipt);
    const inspect = (manifestDigest = release.manifestDigest) => office.inspectRelease(verified.id, { source, manifestDigest });
    await expect(inspect()).resolves.toMatchObject({ incident: { state: 'verified' } });
    await expect(inspect('e'.repeat(64))).rejects.toThrow();
    receipt.previous = 'e'.repeat(40);
    await expect(inspect()).rejects.toThrow();
    verified.cause = { ...verified.cause, source: 'stopped-work' };
    await expect(inspect()).rejects.toThrow();
    receipt.previous = source;
    receipt.manifestDigest = health.release.manifestDigest = 'f'.repeat(64);
    await expect(inspect()).rejects.toThrow();
});

test('a grant covers only the first exact episode on the verified source and its check-only binding', () => {
    const { incident, row, item } = sample();
    const policy = displayPolicy(enabled, row)!;
    expect(currentDisplay(item, source)).toBe(true);
    expect(currentDisplay(item, merge)).toBe(false);
    expect(displayAuthority('0'.repeat(40))).toBeUndefined();
    expect(displayPolicy(enabled, { ...row, source: merge })).toBeUndefined();
    expect(displayPolicy(enabled, { ...row, key: digest('other') })).toBeUndefined();
    expect(displayPolicy(enabled, { ...row, id: 'inc-' + 'd'.repeat(16) })).toBeUndefined();
    const permitted = () => permitsRepair(row, incident, { policy, hash: row.policy });
    expect(permitted()).toBe(true);
    expect(policy.grant).toMatchObject({ files: [DISPLAY_FILE], bindings: [{ route: { action: 'recheck-display' } }] });
    expect(permittedDisplay(diagnostic, incident, source)).toBe(false);
    policy.grant!.files.push('src/health/other.ts');
    expect(permitted()).toBe(false);
    expect(displayPolicy(policy, row)).toBeUndefined();
    policy.grant!.files.pop();
    incident.subjects[0].episodeCount++;
    expect(permitted()).toBe(false);
    incident.subjects[0].episodeCount--;
    incident.subjects[0].evidence = 'another result';
    expect(permitted()).toBe(false);
});

test('an explicit grant binds review and branch CI to one original episode and cannot re-arm on a new source', async () => {
    const { file, dir } = await checkpointFixture();
    const { row, incident } = sample();
    const options = { review: 'distinct-model', checklist: 'branch-quality' } as const;
    const policy: FollowPolicy = { ...diagnostic, ...options, mode: 'deliver', grant: displayAuthority(source)!.grant };
    const read = (value: unknown) => {
        writeFileSync(file, JSON.stringify(value));
        return followPolicy(dir)!;
    };
    const parsed = read(policy);
    expect(parsed.policy).toEqual(policy);
    expect(permitsRepair({ ...row, policy: parsed.hash }, incident, parsed)).toBe(true);
    expect(permittedDisplay(parsed.policy, incident, merge)).toBe(false);
    expect(() => read({ ...policy, pilot: DISPLAY_PROBE })).toThrow();
    expect(() => read({ ...diagnostic, ...options })).toThrow();
    expect(() => read({ ...diagnostic, ...options, mode: 'deliver' })).toThrow();
    expect(read({ ...enabled, ...options }).policy).toEqual({ ...enabled, ...options });
});

test('revocation prevents ongoing work and a restart derives only the same approved claim', async () => {
    const { data, file, dir } = await checkpointFixture();
    const { row } = sample();
    const flag = join(dir, 'display-check.json');
    writeFileSync(file, JSON.stringify(enabled));
    const configure = () => writeFileSync(flag, JSON.stringify({ version: 1, probe: DISPLAY_PROBE }), { mode: 0o600 });
    const restore = () => withFollowCheckpoint(data, false, async scope => scope.policy);
    expect(await withFollowCheckpoint(data, true, async () => true)).toBeUndefined();
    configure();
    await withFollowCheckpoint(data, true, async scope => {
        row.policy = scope.hash;
        scope.journal.save(row);
        rmSync(flag);
        expect(scope.current()).toBe(false);
    });
    expect(await restore()).toBeUndefined();
    configure();
    const policy = await restore();
    expect(policy?.grant).toEqual(displayAuthority(source)!.grant);
    writeFileSync(file, JSON.stringify(policy));
    expect(() => followPolicy(dir)).toThrow();
    writeFileSync(file, JSON.stringify({ ...diagnostic, pilot: DISPLAY_PROBE }));
    expect(() => followPolicy(dir)).toThrow();
});

test('an explicit display grant needs the flag at entry, during execution and after restart', async () => {
    const { data, file, dir } = await checkpointFixture(), { row } = sample();
    const flag = join(dir, 'display-check.json'), grant = displayAuthority(source)!.grant;
    writeFileSync(file, JSON.stringify({ ...diagnostic, mode: 'deliver', grant }));
    const configure = () => writeFileSync(flag, JSON.stringify({ version: 1, probe: DISPLAY_PROBE }), { mode: 0o600 });
    expect(await withFollowCheckpoint(data, true, async () => true)).toBeUndefined();
    configure();
    expect(await withFollowCheckpoint(data, true, async scope => {
        row.policy = scope.hash;
        scope.journal.save(row);
        expect(scope.current()).toBe(true);
        rmSync(flag);
        expect(scope.current()).toBe(false);
        return true;
    })).toBe(true);
    const restore = () => withFollowCheckpoint(data, false, async scope => scope.policy.grant);
    expect(await restore()).toBeUndefined();
    configure();
    expect(await restore()).toEqual(grant);
});

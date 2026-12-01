import { afterEach, expect, test } from 'vitest';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { MaintenanceRun } from '../../../../src/shared';
import type { QualificationEnvironment } from '../../../../server/workers/launch-qualification';
import { Store } from '../../../../server/store/store';
import { projectById } from '../../../../server/office/projects';
import { assertRoleQualification, requiredAcceptanceControls } from '../../../../server/maintenance/acceptance/role-qualification';
import { admittedMaintenanceVersion } from '../../../../server/maintenance/acceptance/policy';

const cleanup: (() => void)[] = [];
afterEach(() => cleanup.splice(0).reverse().forEach(fn => fn()));
function fixture(options: { networkPair?: string; native?: boolean } = {}) {
    const root = mkdtempSync(join(tmpdir(), 'v2-role-')), privateRoot = join(root, 'maintenance-v2'), qualification = join(privateRoot, 'qualification'), evidence = join(qualification, 'evidence');
    cleanup.push(() => rmSync(root, { recursive: true, force: true }));
    for (const p of [privateRoot, qualification, evidence]) mkdirSync(p, { mode: 0o700 });
    let instant = '2026-11-30T12:00:00.000Z';
    const clock = { now: () => new Date(instant), monotonic: () => 0, set: (time: string) => { instant = time; } };
    const store = new Store(':memory:', projectById('cms-field-vocabulary'), root, clock);
    cleanup.push(() => store.close());
    const host = { hostname: 'fixture', platform: 'darwin', arch: 'arm64', release: 'fixture' }, build = 'a'.repeat(64), policyDigest = 'b'.repeat(64);
    const env: QualificationEnvironment = { host: () => host, build: () => build, read: () => null, sha256: () => null, realpath: path => path };
    const seal = (path: string, value: unknown, extension = '') => {
        const data = JSON.stringify(value), hash = createHash('sha256').update(data).digest('hex');
        writeFileSync(join(path, hash + extension), data, { mode: 0o600 });
        return hash;
    };
    const roles = Object.entries(requiredAcceptanceControls).map(([role, required]) => {
        const controls = required.filter(id => id !== 'native-compatibility' || options.native).map(id => ({
            id, passed: true, evidence: seal(evidence, { role, id, synthetic: true }),
            pairedWith: id === 'network-denied' ? (options.networkPair || 'network-working-control') : id === 'endpoint-denied' ? 'endpoint-working-control'
                : id === 'trusted-write-denied' ? 'private-output' : id.endsWith('-denied') ? 'sealed-input' : undefined,
        }));
        return { role, evidenceDigest: seal(qualification, { role, build, policyDigest, controls }, '.json') };
    });
    const selection = { policyDigest, qualificationDigest: seal(qualification, { version: 2, project: store.project.id, policyDigest, build,
        qualifiedAt: '2026-11-30T00:00:00.000Z', expiresAt: '2026-12-01T00:00:00.000Z', host, roles }, '.json') };
    return { store, privateRoot, env, selection, clock };
}
test('separate current host and build evidence, paired denials and actual selected native compatibility are required', () => {
    const f = fixture();
    expect(() => assertRoleQualification(f.store, f.selection, f.env, false)).not.toThrow();
    expect(() => assertRoleQualification(f.store, f.selection, f.env, true)).toThrow(/native-compatibility/);
    expect(() => assertRoleQualification(f.store, f.selection, { ...f.env, build: () => 'c'.repeat(64) }, false)).toThrow(/stale/);
    f.clock.set('2026-12-01T00:00:00Z');
    expect(() => assertRoleQualification(f.store, f.selection, f.env, false)).toThrow(/stale/);
    const wrong = fixture({ networkPair: 'sealed-input', native: true });
    expect(() => assertRoleQualification(wrong.store, wrong.selection, wrong.env, true)).toThrow(/working control/);
    const qualified = fixture({ native: true });
    expect(() => assertRoleQualification(qualified.store, qualified.selection, qualified.env, true)).not.toThrow();
});
test('only a newly selected weekly CMS run pins v2 and withdrawal never silently enrolls a v1 successor', () => {
    const f = fixture(), path = join(f.privateRoot, 'enrollment.json');
    expect(admittedMaintenanceVersion(f.store, true)).toEqual({});
    const enrollment = { version: 2, project: f.store.project.id, repository: f.store.project.repository, state: 'approved', ...f.selection };
    writeFileSync(path, JSON.stringify(enrollment), { mode: 0o600 });
    expect(admittedMaintenanceVersion(f.store, true)).toEqual({ publicationVersion: 2, acceptancePolicy: f.selection.policyDigest, acceptanceQualification: f.selection.qualificationDigest });
    expect(admittedMaintenanceVersion(f.store, false)).toEqual({});
    writeFileSync(path, JSON.stringify({ ...enrollment, state: 'withdrawn' }));
    expect(() => admittedMaintenanceVersion(f.store, true)).toThrow(/withdrawn/);
    rmSync(path);
    const run: MaintenanceRun = { id: 'past', weekly: true, publicationVersion: 2, acceptancePolicy: f.selection.policyDigest, requestedAt: '', startedAt: '', endedAt: '',
        stage: 'proposal', status: 'blocked', steps: [], error: '' };
    f.store.state.maintenance = { runs: [run], ledger: '', lastDaily: '', lastWeekly: '' };
    expect(() => admittedMaintenanceVersion(f.store, true)).toThrow(/missing/);
});

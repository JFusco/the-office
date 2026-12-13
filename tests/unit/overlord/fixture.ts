import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { onTestFinished } from 'vitest';
import type { ActionFact } from '../../../server/incidents/action-fact';
import { repairSubject } from '../../../server/incidents/subject-digest';
import type { Source } from '../../../server/overlord/read-office';
import type { ObservedIncident } from '../../../server/overlord/check-incidents';

export const now = new Date('2026-12-01T12:00:00Z');
export function subject() {
    return { projectId: 'alpha', kind: 'job', id: 'original', status: 'open' as const, episode: 'first', episodeCount: 1,
        stage: 'implement', head: 'a', stop: { kind: 'interrupted', at: now.toISOString() }, unsettledEffect: false, expected: null };
}
export function factsFor(item: Pick<ObservedIncident, 'subjects' | 'revision'>, basis: ActionFact['basis'] = 'current'): ActionFact[] {
    return item.subjects.filter(s => s.status === 'open').map(s => ({
        ...repairSubject(s), projectId: s.projectId, revision: item.revision, basis, harper: false,
    }));
}
export function issue(): ObservedIncident {
    const subjects = [subject()], revision = 1;
    return { id: 'inc-' + '1'.repeat(16), state: 'observed', revision, fingerprint: '2'.repeat(64),
        research: { eligible: true }, subjects, actionFacts: factsFor({ subjects, revision }),
        cause: { source: 'stopped-work', kind: 'interrupted', author: 'harness' } };
}
export function fixture() {
    const dir = mkdtempSync(join(tmpdir(), 'overlord-'));
    onTestFinished(() => rmSync(dir, { recursive: true, force: true }));
    const active = { version: 1 as const, commit: 'a'.repeat(40), previous: 'b'.repeat(40), hash: 'c'.repeat(64),
        manifestDigest: 'd'.repeat(64), operation: 'deployment', serviceInstanceId: 'at-activation', activatedAt: now.toISOString() };
    const info = { ok: true, serviceInstanceId: 'current', mode: 'running', fence: { status: 'open' },
        readiness: [{ projectId: 'alpha', ownershipFresh: true }], release: { ...active, status: 'verified' } };
    const item = issue();
    const source: Source = { read: async path => path === '/api/health' ? info : { incidents: [item] },
        owners: async () => new Map(), release: () => active, locked: () => false };
    return { dir, active, source, info, item };
}

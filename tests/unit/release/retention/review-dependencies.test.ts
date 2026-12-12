import { appendFileSync, symlinkSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { expect, test } from 'vitest';
import { workKey } from '../../../../src/contracts/work';
import { deployJournalPath, startDeployJournal } from '../../../../server/release/deploy-journal';
import { completedDeployment, reviewDependencies } from '../../../../server/release/retention/review-dependencies';
import { reviewFixture } from './review-fixture';

test('incident events, projections, unfinished controller work and rollback journals protect the named deployments', async () => {
    const { root, control, sets } = await reviewFixture(4);
    expect(reviewDependencies(root).size).toBe(0);
    const db = new DatabaseSync(control);
    try {
        db.prepare('INSERT INTO incidents(id,body) VALUES(?,?)').run('projection', JSON.stringify({ fixes: [
            { deployed: { release: { operation: sets[0].operation } } },
        ] }));
        db.prepare('INSERT INTO incident_events(id,body) VALUES(?,?)').run('event', JSON.stringify({
            body: { release: { operation: sets[1].operation } },
        }));
    } finally { db.close(); }
    const controller = new DatabaseSync(join(root, 'deployments/controller.sqlite'));
    try {
        const work = { projectId: 'office-deploy', kind: 'maintenance' as const, id: sets[2].operation };
        controller.prepare('INSERT INTO effects VALUES (?,?,?,?)').run('write', workKey(work), 'uncertain',
            JSON.stringify({ id: 'write', status: 'uncertain', work }));
    } finally { controller.close(); }
    startDeployJournal(root, 'rollback-test', ['stop'], { kind: 'rollback', of: sets[3].operation, reason: 'fixture', started: false });
    expect(reviewDependencies(root)).toEqual(new Set(sets.map(set => set.operation)));
});

test('missing or aliased ledgers, a held fence and a torn deployment journal cannot prove eligibility', async () => {
    const { root, control, sets: [set] } = await reviewFixture(1);
    const prove = () => completedDeployment(root, set.operation, set.inventorySha256);
    expect(prove()).toHaveLength(64);
    appendFileSync(deployJournalPath(root, set.operation), '{');
    expect(prove).toThrow();
    const db = new DatabaseSync(control);
    try { db.exec("INSERT INTO deployment_fence VALUES(1,'{}')"); } finally { db.close(); }
    expect(() => reviewDependencies(root)).toThrow(/fence/);
    unlinkSync(control);
    expect(() => reviewDependencies(root)).toThrow();
    symlinkSync(set.file, control);
    expect(() => reviewDependencies(root)).toThrow();
});

import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { Script } from 'node:vm';
import { expect, test } from 'vitest';
import { slackDisplay as spec } from '../../../server/incidents/display-slack';
import { slackHealth } from '../../../server/office/slack-health';
import { sha } from '../../../server/store/readback-evidence';
import type { currentServices } from '../../../src/health/service-health-view';
import type { HealthReport, OfficeSnapshot } from '../../../src/shared';
import { displaySources } from './display-sources';

const [report, , now] = spec.args as readonly [HealthReport, undefined, number];
const [receipt] = report.services;

test('the Slack probe matches the checked-in selector and the server description on both sides of expiry', () => {
    const digest = sha(readFileSync(spec.file, 'utf8'));
    expect([spec.before, spec.after]).toContain(digest);
    expect(spec.render()).toStrictEqual(digest === spec.before ? spec.observed : spec.expected);
    const snapshots = [{ slackDeliveries: [{ status: 'confirmed', updatedAt: receipt.checkedAt }] }] as OfficeSnapshot[];
    expect(slackHealth(snapshots, now - 1)).toMatchObject(receipt);
    const { status, statusLabel, detail } = slackHealth(snapshots, now);
    expect(spec.expected).toStrictEqual([{ ...receipt, status, statusLabel, detail }]);
});

test('the pinned edit ages only the exact Slack activity prefix and preserves the receipt', () => {
    const { after: fixed } = displaySources(spec);
    const js = stripTypeScriptTypes(fixed).replace('export function ', 'function ');
    const project: typeof currentServices = new Script(js + '\ncurrentServices').runInNewContext();
    expect(project(report, undefined, now - 1)).toEqual([receipt]);
    expect(project(report, undefined, now)).toEqual(spec.expected);
    for (const row of [{ ...receipt, id: 'other' }, { ...receipt, detail: 'Saved: ' + receipt.detail }])
        expect(project({ ...report, services: [row] }, undefined, now)[0].detail).toBe(row.detail);
    const login = { ...receipt, kind: 'login' as const };
    expect(project({ ...report, services: [login] }, undefined, now)[0].detail)
        .toBe(`Saved result: ${login.detail} A fresh check is overdue.`);
});

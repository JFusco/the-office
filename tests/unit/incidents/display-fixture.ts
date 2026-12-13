import { afterEach } from 'vitest';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_FILE, DISPLAY_PROBE } from '../../../server/incidents/display-check';
import type { DisplayReading } from '../../../server/incidents/display-installation';
import { IncidentLedger } from '../../../server/incidents/incident-ledger';
import { syncIncidents } from '../../../server/incidents/sync-incidents';
import { AT, later, office } from './incident-fixture';

const roots: string[] = [], dbs: DatabaseSync[] = [];
afterEach(() => {
    dbs.splice(0).forEach(db => db.close());
    roots.splice(0).forEach(path => rmSync(path, { recursive: true }));
});

export const source = 'a'.repeat(40), merge = 'b'.repeat(40);
export function check(commit = source, passed = false): DisplayReading {
    const release = { status: 'verified' as const, commit, hash: commit[0].repeat(64), manifestDigest: 'c'.repeat(64),
        operation: 'operation-' + commit[0], activatedAt: (commit === source ? AT : later(3)).toISOString() };
    return { release, selector: passed ? DISPLAY_AFTER_SHA256 : DISPLAY_BEFORE_SHA256, result: passed ? 'passed' : 'failed' };
}
export const loaded = (reading = check()) => ({ hash: reading.release.hash, manifest: [{ path: DISPLAY_FILE, hash: reading.selector }] });

export function installation() {
    const data = mkdtempSync(join(tmpdir(), 'office-probe-'));
    roots.push(data);
    const dir = join(data, 'overlord'), file = join(dir, 'display-check.json');
    mkdirSync(dir, { mode: 0o700 });
    writeFileSync(file, JSON.stringify({ version: 1, probe: DISPLAY_PROBE }), { mode: 0o600 });
    return { data, dir, file };
}

export function displayOffice() {
    const db = new DatabaseSync(':memory:');
    dbs.push(db);
    const ledger = new IncidentLedger(db);
    const sync = (display?: DisplayReading | null, minutes = 0) => syncIncidents(ledger, { ...office(), display }, later(minutes));
    return { ledger, db, sync };
}

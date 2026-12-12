import { expect, test } from 'vitest';
import { mkdtempSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { repairCli, repairInvocation } from '../../../server/workers/repair-cli';
import type { RepairRoute } from '../../../server/telemetry/repair-routes';

test('a qualified physical executable is fixed even if PATH changes and invalidated by replacement', () => {
    const dir = mkdtempSync(join(tmpdir(), 'office-repair-cli-'));
    try {
        const path = join(dir, 'fixture');
        const inputs = { schema: {}, schemaPath: join(dir, 'schema.json'), cwd: dir };
        const route: RepairRoute = { provider: 'codex', model: 'gpt-6.2-sol', effort: 'medium', source: 'repair-policy', readOnly: true };
        expect(repairCli('codex', 'codex')).toBeUndefined();
        expect(repairCli('codex', path)).toBeUndefined();
        writeFileSync(path, 'synthetic', { mode: 0o700 });
        const cli = repairCli('codex', path)!;
        expect(repairInvocation(cli, route, 'id', inputs)?.program).toBe(cli.path);
        expect(repairInvocation({ ...cli, provider: 'claude' }, route, 'id', inputs)).toBeUndefined();
        renameSync(path, path + '.previous');
        writeFileSync(path, 'synthetic', { mode: 0o700 });
        expect(repairInvocation(cli, route, 'id', inputs)).toBeUndefined();
    } finally { rmSync(dir, { recursive: true, force: true }); }
});

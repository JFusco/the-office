import { expect, test } from 'vitest';
import { mkdtempSync, mkdirSync, writeFileSync, symlinkSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { contractCli } from '../../../server/workers/contract-cli';

test('identifies resolved CLI installs without starting a process or retaining paths', () => {
    const root = mkdtempSync(join(tmpdir(), 'office-cli-'));
    try {
        const bin = join(root, 'bin');
        mkdirSync(bin);
        writeFileSync(join(root, 'package.json'), JSON.stringify({ name: '@openai/codex', version: '1.2.3' }));
        writeFileSync(join(bin, 'codex'), 'fixture', { mode: 0o700 });
        writeFileSync(join(root, '4.5.6'), 'fixture', { mode: 0o700 });
        symlinkSync(join(root, '4.5.6'), join(bin, 'claude'));
        expect(contractCli('codex', bin)).toEqual({ identity: expect.stringMatching(/^[a-f0-9]{64}$/), version: '1.2.3' });
        expect(contractCli('claude', bin).version).toBe('4.5.6');
        expect(contractCli('codex', '')).toEqual({ identity: null, version: null });
    } finally { rmSync(root, { recursive: true, force: true }); }
});

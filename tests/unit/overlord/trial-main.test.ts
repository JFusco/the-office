import { spawnSync } from 'node:child_process';
import { expect, test } from 'vitest';
import { fixture } from './fixture';

test('the separate trial entry point rejects malformed packets without echoing their contents', () => {
    const { dir } = fixture();
    const result = spawnSync(process.execPath, ['--import', 'tsx', 'server/overlord/trial-main.ts', 'qualify', dir, 'private-value'], {
        encoding: 'utf8', timeout: 30000, env: { OFFICE_DATA_ROOT: dir, HOME: dir, PATH: '/usr/bin:/bin' },
    });
    expect(result.status).toBe(1);
    expect(result.stdout).toBe('');
    expect(result.stderr).toContain('Office App operation stopped');
    expect(result.stderr).not.toContain('private-value');
}, 40000);

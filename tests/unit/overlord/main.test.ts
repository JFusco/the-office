import { expect, test } from 'vitest';
import { spawnSync } from 'node:child_process';
import { fixture } from './fixture';

test('the standalone process reads status with no Office service or desktop application', () => {
    const { dir } = fixture();
    const result = spawnSync(process.execPath, ['--import', 'tsx', 'server/overlord/main.ts', 'status', dir], {
        encoding: 'utf8', timeout: 30000, env: { OFFICE_DATA_ROOT: dir, PATH: '/usr/bin:/bin', HOME: dir },
    });
    expect(result.status).toBe(0);
    expect(JSON.parse(result.stdout)).toMatchObject({ mode: 'observe', model: null, last: null, pending: false });
}, 40000);

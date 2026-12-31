import { createHash } from 'node:crypto';
import { runInNewContext } from 'node:vm';
import { Duplex } from 'node:stream';
import { expect, test } from 'vitest';
import { artifactTransport } from '../../../../../server/delivery/readiness/major-upgrades/artifact-transport';

test.each([false, true])('the child fixture serves the exact bytes independently of the advertised digest (mismatch %s)', mismatch => {
    const bytes = Buffer.from('synthetic ZIP');
    const env = { OFFICE_QA_ZIP: 'local', OFFICE_QA_RUN: '42', OFFICE_QA_NAME: 'probe',
        OFFICE_QA_DIGEST: mismatch ? 'sha256:' + '0'.repeat(64) : '' };
    const modules: Record<string, unknown> = {
        'node:fs': { readFileSync: () => bytes }, 'node:crypto': { createHash }, 'node:stream': { Duplex },
        'node:net': {}, 'node:http': { Agent: { prototype: {} } }, 'node:module': { syncBuiltinESMExports() {} },
    };
    const reply = runInNewContext(artifactTransport + '\nreply', { Buffer, process: { env, cwd: () => '/fixture' },
        require: (id: string) => modules[id] });
    const [, , body] = reply('GET /repos/fixture/repo/actions/runs/42/artifacts?name=probe HTTP/1.1');
    const expected = 'sha256:' + createHash('sha256').update(bytes).digest('hex');
    expect(JSON.parse(body).artifacts[0].digest).toBe(mismatch ? env.OFFICE_QA_DIGEST : expected);
    expect(reply('GET /repos/fixture/repo/actions/artifacts/123/zip HTTP/1.1')[0]).toBe('302 Found');
    expect(reply('GET /file.zip HTTP/1.1')[2]).toBe(bytes);
    expect(() => reply('GET /unrelated HTTP/1.1')).toThrow('Unexpected fixture');
});

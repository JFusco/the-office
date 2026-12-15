import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { notify } from '../../../../server/overlord/investigation/notify';
import { stopped } from '../recovery-fixture';

test('checked drive wakes investigation even when no repair candidate exists', async () => {
    const { dir, commit } = stopped();
    mkdirSync(join(dir, 'overlord'), { mode: 0o700 });
    writeFileSync(join(dir, 'overlord/recovery.key'), 'd'.repeat(64), { mode: 0o600 });
    const seen = { status: 'checked', mode: 'drive', observation: { reason: 'observed', instance: 'one', commit, rows: [] } as never };
    const send = vi.fn<typeof fetch>(async () => Response.json({ investigation: 'started' }));
    await notify(dir, 4318, { ...seen, mode: 'observe' }, send);
    expect(await notify(dir, 4318, seen, send)).toBe('started');
    expect(send).toHaveBeenCalledTimes(1);
    expect(JSON.parse(String(send.mock.calls[0][1]?.body))).toEqual({ instance: 'one', commit, investigate: true });
});

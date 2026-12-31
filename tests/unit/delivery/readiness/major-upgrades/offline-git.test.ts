import { expect, test } from 'vitest';
import { gitReads, offlineGit } from '../../../../../server/delivery/readiness/major-upgrades/offline-git';

test('offline Git uses fixed tools and only local transport', () => {
    const env = offlineGit('/bin');
    expect(env).toMatchObject({ GIT_CONFIG_NOSYSTEM: '1', GIT_ALLOW_PROTOCOL: 'file', GIT_TERMINAL_PROMPT: '0' });
    expect(gitReads).toContain(env.GIT_EXEC_PATH);
    expect(gitReads).toContain(env.PATH.split(':')[0] + '/git');
});

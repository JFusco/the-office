import { realpathSync } from 'node:fs';
import { afterEach, expect, test } from 'vitest';
import { alternateNode, offlineGit, proposalRuntime } from '../../../../../server/delivery/readiness/major-upgrades/proposal-runtime';
import { cleanupFakes } from '../../support/fake-github';
import { majorFixture } from './fixture';
afterEach(cleanupFakes);

test('a proposal may only select a pinned test runtime that is installed on this host', () => {
    majorFixture();
    expect(proposalRuntime()).toEqual({ executable: realpathSync(process.execPath), runtime: process.version });
    expect(() => proposalRuntime('../bin')).toThrow('Unsupported');
    expect(() => proposalRuntime(alternateNode)).toThrow();
    expect(offlineGit('/bin')).toMatchObject({ GIT_CONFIG_NOSYSTEM: '1', GIT_ALLOW_PROTOCOL: 'file', GIT_TERMINAL_PROMPT: '0' });
});

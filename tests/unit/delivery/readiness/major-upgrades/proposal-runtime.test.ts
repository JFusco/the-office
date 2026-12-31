import { realpathSync } from 'node:fs';
import { afterEach, expect, test } from 'vitest';
import { alternateNode, proposalRuntime } from '../../../../../server/delivery/readiness/major-upgrades/proposal-runtime';
import { cleanupFakes } from '../../support/fake-github';
import { majorFixture } from './fixture';
afterEach(cleanupFakes);

test('a proposal may only select a pinned test runtime that is installed on this host', () => {
    majorFixture();
    expect(proposalRuntime()).toEqual({ executable: realpathSync(process.execPath), runtime: process.version });
    expect(() => proposalRuntime('../bin')).toThrow('Unsupported');
    expect(() => proposalRuntime(alternateNode)).toThrow();
});

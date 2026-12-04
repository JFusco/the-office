import { expect, test } from 'vitest';
import { pnpmDefaultEligibility } from '../../../../server/delivery/readiness/pnpm-age-policy';
import { readPnpmAgeViolation } from '../../../../server/delivery/readiness/pnpm-age-violation';
import { install, manifest, pnpmLog, workflow, workspace } from './failed-check-fixture';

test('corroborates the incident threshold with pinned pnpm and the cutoff clock', () => {
    const age = readPnpmAgeViolation(pnpmLog, install)!;
    expect(pnpmDefaultEligibility({ manifest, workflow, workspace }, install, age)).toBe('2026-12-04T20:45:31.000Z');
    expect(pnpmDefaultEligibility({ manifest, workflow, workspace }, install, { ...age, cutoffAt: '2026-12-02T20:49:54.922Z' })).toBeUndefined();
});

test.each([
    { workspace: workspace + 'minimumReleaseAge: 60\n' },
    { workspace: workspace + 'referenceTime: 2026-12-03T20:49:56Z\n' },
    { workflow: workflow.replace('FORCE_JAVASCRIPT_ACTIONS_TO_NODE24', 'pnpm_config_minimum_release_age') },
    { workflow: workflow.replace('github.event.pull_request.head.sha || github.sha', 'github.sha') },
    { workflow: workflow.replace('        with:\n          fetch-depth', '        if: false\n        with:\n          fetch-depth') },
    { workflow: workflow.replace('        run: corepack', '        if: false\n        run: corepack') },
    { workflow: workflow.replace('      - name: Enable pnpm via Corepack', '      - run: git switch main\n      - name: Enable pnpm via Corepack') },
    { workflow: workflow.replace('--frozen-lockfile', '--frozen-lockfile --config.minimumReleaseAge=60') },
    { manifest: manifest.replace('11.29.0', '10.34.9') },
])('keeps an unsupported threshold out of the diagnosis', override => {
    expect(pnpmDefaultEligibility({ manifest, workflow, workspace, ...override }, install, readPnpmAgeViolation(pnpmLog, install)!)).toBeUndefined();
});

import { expect, test } from 'vitest';
import { readPnpmAgeViolation } from '../../../../server/delivery/readiness/pnpm-age-violation';
import { install, pnpmLog } from './failed-check-fixture';

test('the failed install step includes diagnostic lines inside its final recorded second', () => {
    const parsed = readPnpmAgeViolation(pnpmLog.replace('  ui-design-brain', '  \u001b[31mui-design-brain\u001b[0m'), install);
    expect(parsed).toMatchObject({ packageVersion: 'ui-design-brain@1.18.10', publishedAt: '2026-12-03T20:45:31.000Z' });
});

test.each([
    ['only the code', pnpmLog.split('\n').slice(0, -1).join('\n')],
    ['multiple entries', pnpmLog.replace('1 lockfile', '2 lockfile')],
    ['a leading zero in the version', pnpmLog.replace('1.18.10', '01.18.10')],
    ['an empty prerelease identifier', pnpmLog.replace('1.18.10', '1.18.10-rc..1')],
    ['mixed reasons', pnpmLog.replace('was published at', 'has no valid publication time')],
    ['invalid calendar date', pnpmLog.replace('2026-12-03T20:45', '2026-11-31T20:45')],
    ['a different step', pnpmLog.replace('##[group]Run pnpm install --frozen-lockfile', '##[group]Run pnpm test')],
    ['a later step', pnpmLog.replace('2026-12-03T20:49:57.4822407Z', '2026-12-03T20:49:58.1000000Z')],
    ['another command inside the window', pnpmLog.replace('##[endgroup]', '##[group]Run check-only.sh')],
    ['a second reported package', pnpmLog + '\n' + pnpmLog.split('\n').at(-1)!.replace('ui-design-brain', 'another-package')],
])('rejects %s', (_reason, log) => expect(readPnpmAgeViolation(log, install)).toBeUndefined());

test('keeps valid scoped versions with prerelease and build identifiers verbatim', () => {
    const packageVersion = '@example/ui-design-brain@1.18.10-rc.1+build.002';
    expect(readPnpmAgeViolation(pnpmLog.replace('ui-design-brain@1.18.10', packageVersion), install)?.packageVersion).toBe(packageVersion);
});

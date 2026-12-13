import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { Script } from 'node:vm';
import { expect, test } from 'vitest';
import { buildDisplay as spec } from '../../../server/incidents/display-build';
import { sha } from '../../../server/store/readback-evidence';
import { liveBuildTiming } from '../../../src/timing/live-timing';
import { displaySources } from './display-sources';

const [build, server, delta, fresh] = spec.args as Readonly<Parameters<typeof liveBuildTiming>>;

test('the build probe distinguishes a fresh observation from elapsed time on the same snapshot', () => {
    const digest = sha(readFileSync(spec.file, 'utf8'));
    expect([spec.before, spec.after]).toContain(digest);
    expect(spec.evidence.length).toBeLessThanOrEqual(500);
    expect(spec.evidence).toContain(spec.file);
    expect(spec.evidence).toContain(spec.selector);
    expect(spec.control!.expected).toStrictEqual({ ...build, durationMs: 70000, timerStatus: 'last-confirmed' });
    expect(spec.control!.read()).toStrictEqual(liveBuildTiming(build, server, 0, fresh));
    expect(spec.control!.read()).toStrictEqual(spec.expected);
    expect(spec.render()).toStrictEqual(digest === spec.before ? spec.observed : spec.expected);
});

test('only the original selector lets the same observation become live at 18000 ms', () => {
    const { before, after } = displaySources(spec);
    for (const source of [before, after]) {
        const js = stripTypeScriptTypes(source).replaceAll('export function ', 'function ');
        const project: typeof liveBuildTiming = new Script(js + '\nliveBuildTiming').runInNewContext();
        expect(project(build, server, 0, fresh)).toEqual(spec.control!.expected);
        expect(project(build, server, 17999, fresh)).toEqual(spec.expected);
        expect(project(build, server, 18000, fresh)).toEqual(source === before
            ? { ...build, durationMs: 88000, timerStatus: 'live' } : spec.expected);
    }
});

test('the pinned edit keeps the two-second skew allowance fixed while the 150-second age limit advances', () => {
    const { after: fixed } = displaySources(spec);
    const js = stripTypeScriptTypes(fixed).replaceAll('export function ', 'function ');
    const project: typeof liveBuildTiming = new Script(js + '\nliveBuildTiming').runInNewContext();
    expect(project(build, server, delta, fresh)).toEqual(spec.expected);
    const observed = Date.parse(build.observedAt!);
    expect(project(build, observed - 2001, delta, fresh)).toEqual(spec.expected);
    expect(project(build, observed - 2000, delta, fresh)).toEqual(spec.observed);
    expect(project(build, observed + 129000, delta, fresh)).toEqual(spec.observed);
    expect(project(build, observed + 129001, delta, fresh)).toEqual(spec.expected);
});

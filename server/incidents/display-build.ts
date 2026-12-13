import { liveBuildTiming } from '../../src/timing/live-timing';
import type { AzureBuild } from '../../src/shared';
import { defineDisplay } from './display-spec';

const build = {
    id: 1, name: 'CI', status: 'inProgress', result: '', commit: '', branch: '', url: '', stages: [],
    startedAt: '1970-01-01T00:00:10Z', observedAt: '1970-01-01T00:01:20Z', durationMs: 70000, queueMs: 0,
} satisfies AzureBuild;
const args = [build, 60000, 21000, true] satisfies Parameters<typeof liveBuildTiming>;

export const buildDisplay = defineDisplay({
    probe: 'build-observation-skew-v1', stage: 'live-timing', selector: 'liveBuildTiming',
    file: 'src/timing/live-timing.ts', test: 'tests/unit/ui/build-observation-skew.test.ts',
    before: 'f56f84d0cb8e548b385dc05cc64f38ac267758d7479b5060520a09150c55a5d5',
    after: '9b79c3736397efaea505ad46841196cc7e914f8a618f99c7b29e128fe0087ad2',
    title: 'A future build observation stays last confirmed as the same snapshot ticks',
    args, observed: { ...build, timerStatus: 'live', durationMs: 91000 }, expected: { ...build, timerStatus: 'last-confirmed' },
    evidence: 'Display only. For an observation 20 seconds ahead of the snapshot, liveBuildTiming switches from 70 seconds last confirmed to 91 seconds live after 21 seconds without fresh evidence.',
    instruction: [
        'Replace the const age line in liveBuildTiming with these two lines:',
        "    const observed = Date.parse(build.observedAt || '');",
        '    const age = server + delta - observed;',
        'In the following guard replace only "age < -2000" with "observed > server + 2000".',
    ].join('\n'),
    render: () => liveBuildTiming(...args),
});

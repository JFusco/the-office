import { afterEach, expect, test } from 'vitest';
import { dependency, refusalFixture } from '../support/refusal-fixture';
import { cleanupFakes } from '../support/fake-github';
import { refusalPrerequisites } from '../../../../server/delivery/pipeline/refusal-prerequisites';
import { assertRefusalBinding } from '../../../../server/delivery/parking/refusal-binding';
import { projectById } from '../../../../server/office/projects';
import { Store } from '../../../../server/store/store';
import { coordination } from '../../../../server/scheduling/coordination';
import type { Prerequisite } from '../../../../src/shared';

afterEach(cleanupFakes);

test('a configured Jira issue reader can prove closure, but a resolved issue cannot authorize a PR-merge wait', async () => {
    const x = refusalFixture(), jira = new Store(':memory:', projectById('cec'), x.f.root);
    try {
        jira.state.coordination = coordination();
        const stores = x.stores().set(jira.project.id, jira);
        const issue = dependency('cec', 'CEC-177');
        const pull: Prerequisite = { ...issue, condition: 'pr-merged', target: { ...issue.target, kind: 'pr' } };
        jira.state.coordination.dependencyObservations = [{ target: pull.target, condition: 'pr-merged', exists: true,
            complete: true, version: 'resolved-v1', observedAt: x.store.clock.now().toISOString(), error: '' }];
        expect(refusalPrerequisites(x.store, x.job, [], [issue], stores)).toEqual([issue]);
        expect(() => refusalPrerequisites(x.store, x.job, [], [pull], stores)).toThrow('cannot establish');
        await x.perform();
        const step = x.job.steps.at(-1)!;
        step.implementRefusal!.accepted = [pull];
        x.job.prerequisites = [pull];
        expect(() => assertRefusalBinding(x.store, x.job, 0, stores, x.store.clock.now())).toThrow('cannot establish');
    } finally { jira.close(); x.upstream.close(); }
});

test('ambiguous delivery aliases and missing project stores on a traversed graph edge fail closed', () => {
    const x = refusalFixture();
    try {
        const link: Prerequisite = { ...x.proposed, condition: 'job-completed', target: { projectId: 'brain', kind: 'delivery', id: 'GH-42' } };
        const jobs = x.upstream.state.coordination!.jobs = [
            { ...x.job, id: 'outer', key: 'GH-376', prerequisites: [link] },
            { ...x.job, id: 'inner-a', key: 'GH-42', prerequisites: [] },
            { ...x.job, id: 'inner-b', key: 'GH-42', prerequisites: [] },
        ];
        expect(() => refusalPrerequisites(x.store, x.job, [], [x.proposed], x.stores())).toThrow('does not identify one job');
        jobs[0].prerequisites = [dependency('absent', '3')];
        expect(() => refusalPrerequisites(x.store, x.job, [], [x.proposed], x.stores())).toThrow('unavailable');
    } finally { x.upstream.close(); }
});

import { expect, test } from 'vitest';
import type { Store } from '../../../server/store/store';
import type { MaintenanceRun } from '../../../src/shared';
import { assertMaintenanceVersion, maintenanceEnrollment } from '../../../server/workers/maintenance-version';
import { isolatedEditorPolicy, offlineEditorPolicy } from '../../../server/workers/maintenance-launch';

const project = { id: 'cms-field-vocabulary', repository: 'JFusco/cms-field-vocabulary' };
const run = { id: 'one', publicationVersion: 2, acceptancePolicy: 'a'.repeat(64) } as MaintenanceRun;
const store = (runs: MaintenanceRun[]) => ({ project, state: { maintenance: { runs } } }) as Pick<Store, 'project' | 'state'>;
const binding = { worktree: '/private', branch: 'work', gitDir: '/private/.git', gitCommonDir: '/private/.git' };
const legacy = isolatedEditorPolicy(binding, { worktree: '/candidate', gitCommonDir: '/source/.git' });
const v2 = offlineEditorPolicy(legacy, maintenanceEnrollment(project.id, run)!, 'editor-attempt');

test('only the enrolled CMS run may select the exact offline v2 editor route', () => {
    const admit = (policy = v2, stage = 'proposal', request = run.id) => assertMaintenanceVersion(store([run]), request, stage, 'developer', policy);
    expect(() => admit()).not.toThrow();
    for (const policy of [legacy, { ...v2, registry: ['example.invalid:443'] }, { ...v2, enrollment: { ...v2.enrollment!, runId: 'other' } }])
        expect(() => admit(policy)).toThrow(/exact v2 route/);
    expect(() => admit(v2, 'proposal-plan')).toThrow(/exact v2 route/);
    expect(() => admit(v2, 'proposal', 'other')).toThrow(/exact v2 route/);
    expect(() => assertMaintenanceVersion(store([run]), run.id, 'proposal', 'developer', undefined)).toThrow(/exact v2 route/);
    expect(() => assertMaintenanceVersion(store([{ ...run, publicationVersion: undefined }]), run.id, 'proposal', 'developer', legacy)).not.toThrow();
});

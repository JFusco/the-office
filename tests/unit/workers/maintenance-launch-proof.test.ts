import { expect, test } from 'vitest';
import { v2LaunchProofMatches } from '../../../server/workers/maintenance-launch-proof';
import { policyTemplate } from '../../../server/workers/qualification/policy-templates';
import { substitute } from '../../../server/workers/launch-qualification';
import { digest, sha } from '../../../server/store/readback-evidence';
import { ISOLATED_EDITOR_V2 } from '../../../server/workers/maintenance-launch';
import { DEVELOPER_EFFORT, DEVELOPER_MODEL } from '../../../server/workers/claude';
import { passingRecord } from './qualification/support';

test('v2 launch read-back re-expands the archived invocation with the worker, schema, exact route and clone', () => {
    const id = 'bound-worker', schema = '{"type":"object"}', schemaPath = '/private/data/schema.json', stage = 'proposal', build = 'd'.repeat(64);
    const template = policyTemplate(ISOLATED_EDITOR_V2, { officeData: '/office-data', home: '/operator' });
    const archived = { ...passingRecord(template, [stage]), build }, qualification = JSON.stringify(archived);
    const candidate = { worktree: '/clone', gitDir: '/clone/.git', gitCommonDir: '/clone/.git', branch: 'work' };
    const source = { worktree: '/candidate', gitCommonDir: '/repository/.git' };
    const policy = { version: 2 as const, id: ISOLATED_EDITOR_V2, kind: 'editor' as const, isolation: 'private' as const, cwd: candidate.worktree,
        enrollment: { projectId: 'cms-field-vocabulary', runId: 'run', policySha256: 'a'.repeat(64) }, candidate, source, registry: [], scratch: '/scratch' };
    const route = { model: DEVELOPER_MODEL, effort: DEVELOPER_EFFORT };
    const worker = { id, stage, requestId: 'run', role: 'developer' as const, provider: 'claude', requestedModel: route.model, requestedEffort: route.effort };
    const args = archived.arguments.map(arg => substitute(arg, { ...route, session: id, schema, schemaPath, cwd: policy.cwd, scratch: policy.scratch,
        gitDir: candidate.gitDir, gitCommonDir: candidate.gitCommonDir, branchRef: 'refs/heads/work', sourceGitDir: source.gitCommonDir, sourceWorktree: source.worktree }));
    const proof = { policySha256: digest(policy), build, schemaSha256: sha(schema), route };
    const inputs = { policy, proof, worker, schema, schemaPath, qualification, recordSha256: sha(qualification), executable: archived.executable, args };
    expect(v2LaunchProofMatches(inputs)).toBe(true);
    for (const mismatch of [{ args: args.slice(1) }, { qualification: qualification + '\n' }, { schema: '{}' },
        { worker: { ...worker, id: 'different-worker' } }, { worker: { ...worker, requestedModel: 'different-model' } },
        { worker: { ...worker, stage: 'draft-pr' } }, { proof: { ...proof, build: 'e'.repeat(64) } },
        { policy: { ...policy, source: { ...source, worktree: '/other' } } }])
        expect(v2LaunchProofMatches({ ...inputs, ...mismatch })).toBe(false);
});

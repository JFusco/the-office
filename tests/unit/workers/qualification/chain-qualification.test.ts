import { afterEach, expect, test } from 'vitest';
import { chainQualified } from '../../../../server/workers/qualification/chain-qualification';
import { chainNeeds, ISOLATED_EDITOR_V2 } from '../../../../server/workers/maintenance-launch';
import { policyTemplate } from '../../../../server/workers/qualification/policy-templates';
import { dataRoot, fakeEnvironment, install, passingRecord } from './support';

const cleanup: (() => void)[] = [];
afterEach(() => cleanup.splice(0).forEach(fn => fn()));
// The editor is refused in this build (unenforceable-policies.ts); these cases check what its record would bind once an
// enforcing design restores it.
const RESTORED = { unenforceable: {} };
const needs = [{ policy: 'codex-reader', stage: 'vendor-review' }, { policy: 'claude-editor', stage: 'proposal' }];

test('a chain is qualified only when every record matches the host and the exact template this build launches', () => {
    const root = dataRoot(cleanup);
    expect(chainQualified(root, needs, fakeEnvironment(RESTORED))).toMatchObject({ stage: 'vendor-review', qualification: 'codex-reader', mismatch: 'no qualification record is installed' });
    install(root, passingRecord(policyTemplate('codex-reader'), ['vendor-review']), 'codex-reader');
    const editor = passingRecord(policyTemplate('claude-editor'), ['proposal']);
    install(root, editor, 'claude-editor');
    expect(chainQualified(root, needs, fakeEnvironment(RESTORED))).toBeUndefined();
    // Host, binary and controls still match, but the record's template is stale.
    for (const [field, stale] of [['arguments', [...editor.arguments, '--add-dir', '/']], ['settings', { disableAllHooks: false }], ['tools', ['Read']], ['filesystem', { readable: [], writable: [], denied: [] }], ['network', { allowed: ['*'] }]] as const) {
        install(root, { ...editor, [field]: stale }, 'claude-editor');
        expect(chainQualified(root, needs, fakeEnvironment(RESTORED)), field).toMatchObject({ stage: 'proposal', qualification: 'claude-editor', mismatch: expect.stringContaining(`${field} differ`) });
    }
    // The host part is checked first, as at launch.
    install(root, editor, 'claude-editor');
    expect(chainQualified(root, needs, fakeEnvironment({ sha256: 'e'.repeat(64), ...RESTORED }))?.mismatch).toBe('the pinned executable binary digest changed');
});

test('the template part is judged against the protected roots the runtime launches with', () => {
    const root = dataRoot(cleanup), roots = { officeData: '/office/data', home: '/home/joe' };
    install(root, passingRecord(policyTemplate('claude-editor', roots), ['proposal']), 'claude-editor');
    expect(chainQualified(root, [{ policy: 'claude-editor', stage: 'proposal' }], fakeEnvironment(RESTORED), roots)).toBeUndefined();
    expect(chainQualified(root, [{ policy: 'claude-editor', stage: 'proposal' }], fakeEnvironment(RESTORED), { officeData: '/other/data', home: '/home/joe' })?.mismatch).toMatch(/arguments differ .*\(stale\)/);
});
test('v2 requires its own offline editor, matching build, and every selected optional stage', () => {
    const root = dataRoot(cleanup), build = 'a'.repeat(64);
    const environment = { ...fakeEnvironment({ unenforceable: {} }), build: () => build };
    const approach = { plan: 'reviewed', review: 'independent', validation: 'independent-checks' };
    const needs = chainNeeds(approach, 2), legacy = chainNeeds(approach);
    for (const need of legacy) {
        const stages = legacy.filter(entry => entry.policy === need.policy).map(entry => entry.stage);
        install(root, passingRecord(policyTemplate(need.policy), stages), need.policy);
    }
    expect(chainQualified(root, needs, environment)).toMatchObject({ qualification: ISOLATED_EDITOR_V2, mismatch: /no qualification record/ });
    const editor = passingRecord(policyTemplate(ISOLATED_EDITOR_V2), ['proposal']);
    expect(editor.network).toEqual({ allowed: [] });
    install(root, { ...editor, build: 'b'.repeat(64) }, ISOLATED_EDITOR_V2);
    expect(chainQualified(root, needs, environment)).toMatchObject({ qualification: ISOLATED_EDITOR_V2, mismatch: /exact Office runtime build/ });
    install(root, { ...editor, build }, ISOLATED_EDITOR_V2);
    expect(chainQualified(root, needs, environment)).toBeUndefined();
    expect(chainQualified(root, needs, { ...environment, unenforceable: undefined })).toMatchObject({ qualification: ISOLATED_EDITOR_V2, mismatch: /^held:/ });
    expect(chainQualified(root, chainNeeds({ ...approach, validation: 'browser' }, 2), environment))
        .toMatchObject({ qualification: 'codex-checks-browser', stage: 'browser-verification' });
});

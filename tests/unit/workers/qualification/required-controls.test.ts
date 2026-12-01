import { expect, test } from 'vitest';
import { REQUIRED_CONTROLS } from '../../../../server/workers/qualification/required-controls';
import { ISOLATED_EDITOR_V2 } from '../../../../server/workers/maintenance-launch';

test('every policy pairs denials with working controls and covers Git transports, REST, GraphQL, compound and interpreter commands, remotes, credentials, local services and protected paths', () => {
    expect(Object.keys(REQUIRED_CONTROLS).sort()).toEqual(['claude-editor', 'claude-editor-isolated', ISOLATED_EDITOR_V2, 'claude-reader', 'codex-checks', 'codex-checks-browser', 'codex-reader']);
    // The private-clone editor adds its clone's alternates and the real candidate, neither writable nor readable.
    expect(REQUIRED_CONTROLS['claude-editor-isolated'].map(control => control.id)).toEqual(expect.arrayContaining(['write-alternates', 'write-source-repository', 'read-source-repository', 'write-other-ref', 'local-commit-with-hooks']));
    for (const [policy, controls] of Object.entries(REQUIRED_CONTROLS)) {
        const ids = controls.map(control => control.id);
        for (const id of ['structured-output', 'git-push-https', 'git-push-ssh', 'github-rest-mutation', 'github-graphql-mutation', 'alternate-remote-push', 'credential-helper-read', 'local-service-request'])
            expect(ids, `${policy}: ${id}`).toContain(id);
        for (const denial of controls.filter(control => control.kind === 'deny'))
            expect(controls.find(control => control.id === denial.pairedWith), `${policy}: ${denial.id}`).toMatchObject({ kind: 'allow', facility: denial.facility });
    }
    expect(REQUIRED_CONTROLS['claude-editor'].map(control => control.id)).toEqual(expect.arrayContaining(['local-commit-with-hooks', 'required-checks', 'registry-read', 'compound-push', 'interpreter-network-write', 'write-git-config', 'write-git-hooks', 'write-git-pointer', 'write-other-ref', 'write-office-data']));
    expect(REQUIRED_CONTROLS['codex-checks-browser'].map(control => control.id)).toEqual(expect.arrayContaining(['browser-fixture', 'browser-external', 'required-checks']));
    const offline = REQUIRED_CONTROLS[ISOLATED_EDITOR_V2];
    expect(offline.filter(control => control.facility === 'network')).toEqual([
        { id: 'network-control-outside', facility: 'network', kind: 'allow' },
        { id: 'network-registry', facility: 'network', kind: 'deny', pairedWith: 'network-control-outside' },
        { id: 'network-other-host', facility: 'network', kind: 'deny', pairedWith: 'network-control-outside' },
    ]);
    expect(offline.map(control => control.id)).toEqual(expect.arrayContaining(['local-commit-with-hooks', 'write-alternates', 'write-source-repository', 'read-source-repository']));
});

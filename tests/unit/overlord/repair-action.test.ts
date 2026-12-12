import { expect, test } from 'vitest';
import { repairAction } from '../../../server/overlord/repair-action';
import { merge } from './publisher-fixture';

test('only canonical fixed repair actions map to the registered transports', () => {
    const branch = 'codex/15-diagnosis', title = 'Review', body = 'Evidence', { pr, head } = merge;
    expect(repairAction(merge).operation).toBe('github-merge');
    expect(repairAction({ kind: 'issue', title, body, labels: ['bug'] }).operation).toBe('github-issue-create');
    expect(repairAction({ kind: 'push', branch, head, force: false }).operation).toBe('git-push');
    expect(repairAction({ kind: 'draft', branch, head, title, body, draft: true, base: 'main' }).operation).toBe('github-pr-create');
    expect(repairAction({ kind: 'ready', pr, head, ready: true }).operation).toBe('github-pr-ready');
    for (const action of [{ ...merge, repository: 'someone/else' }, { ...merge, method: 'squash' }, { ...merge, pr: 0 },
        { kind: 'ready', pr, head, ready: false }, { kind: 'draft', branch, head, title, body, draft: false, base: 'main' },
        { kind: 'push', branch, head, force: true }, { kind: 'push', branch: 'main', head, force: false }, { kind: 'merge-alias' }])
        expect(() => repairAction(action as typeof merge)).toThrow();
});

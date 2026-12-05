import { test, expect } from 'vitest';
import { JiraIssuePublisher } from '../../../server/jira-azure/issue-publication';
import { knowledgeStore } from '../knowledge/knowledge-fixture';
import { LEGACY_JIRA_CONNECTION } from '../../../server/office/config';
import { PROJECT_BINDINGS } from '../../../server/office/projects';
import { legacyProjectBindings, type ProjectBindings } from '../../../server/office/project-bindings-config';
test('incomplete CEC duplicate coverage cannot authorize another issue', async () => {
    const f = knowledgeStore('cec');
    try {
        const provider = new JiraIssuePublisher(f.store, { id: 'fix', marker: () => 'office-improvement-fix' }, async () => JSON.stringify({ data: { issues: [], total: 1 } }));
        await expect(provider.openItems()).rejects.toThrow('incomplete');
    } finally { f.close(); }
});
test('list-mode assignment verification uses exact configured membership and refuses a non-member', async () => {
    // The binding is resolved at start-up, so list mode is configured on the project's binding.
    const f = knowledgeStore('cec'), registry = PROJECT_BINDINGS as Map<string, ProjectBindings>, prior = registry.get('cec')!, calls: string[][] = [];
    registry.set('cec', legacyProjectBindings({ ...LEGACY_JIRA_CONNECTION, intakeListUrl: LEGACY_JIRA_CONNECTION.site + '/jira/software/c/projects/CEC/list?jql=' + encodeURIComponent(`project = CEC AND assignee = "${LEGACY_JIRA_CONNECTION.account}" ORDER BY cf[10011] ASC`) }));
    let member = true;
    try {
        const provider = new JiraIssuePublisher(f.store, { id: 'fix', marker: () => 'office-improvement-fix' }, async (_p, args) => {
            calls.push(args);
            if (args.includes('board')) throw new Error('Deleted board must not be called');
            return JSON.stringify({ data: args.includes('query') ? { issues: member ? [{ key: 'CEC-10' }] : [] } : { key: 'CEC-10', assignee: { accountId: LEGACY_JIRA_CONNECTION.account } } });
        });
        const op = { kind: 'assign', payload: { assignee: LEGACY_JIRA_CONNECTION.account }, expected: {} } as any;
        expect(await provider.verify({ key: 'CEC-10', url: '' }, op)).toBe(true);
        expect(calls.find(args => args.includes('--jql'))?.join(' ')).toContain(`(project = CEC AND assignee = "${LEGACY_JIRA_CONNECTION.account}") AND key = "CEC-10"`);
        member = false;
        expect(await provider.verify({ key: 'CEC-10', url: '' }, op)).toBe(false);
    } finally { registry.set('cec', prior); f.close(); }
});

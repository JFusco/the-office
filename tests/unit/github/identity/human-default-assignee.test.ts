import { readdirSync, readFileSync } from 'node:fs';
import { resolve, relative } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import { cleanupFakes, fakeGitHub } from '../../delivery/support/fake-github';
import { humanDefaultAssignee } from '../../../../server/github/identity/human-default-assignee';
import { expectedAuthor } from '../../../../server/github/identity/office-authors';

afterEach(cleanupFakes);

test('server identity comparisons and assignment payloads use the writer or human accessor', () => {
    const root = resolve('server'), violations: string[] = [];
    const defaults = ['github/identity/office-authors.ts', 'github/identity/human-default-assignee.ts'];
    for (const entry of readdirSync(root, { recursive: true, withFileTypes: true })) {
        if (!entry.isFile() || !entry.name.endsWith('.ts')) continue;
        const path = resolve(entry.parentPath, entry.name), name = relative(root, path);
        // Repository names and URLs embed the organization, independently of human identity.
        const lines = readFileSync(path, 'utf8').split('\n');
        for (const [index, line] of lines.entries()) {
            if (defaults.includes(name) && /export const (OPERATOR_LOGIN|HISTORICAL_ASSIGNEE) = 'JFusco';/.test(line)) continue;
            const source = name === 'office/projects.ts' ? line.replace("githubProject: { owner: 'JFusco',", 'githubProject: {') : line;
            if (/\bJFusco\b(?!\/)/.test(source)) violations.push(`${name}:${index + 1}`);
        }
    }
    expect(violations).toEqual([]);
});

test('a project setting changes the human default without changing the Office writer or another project store', () => {
    const a = fakeGitHub(), b = fakeGitHub();
    expect(humanDefaultAssignee(a.store)).toBe('JFusco');
    const writer = expectedAuthor(a.store, 'fixture', 'github-issue-create');
    a.store.state.coordination!.humanDefaultAssignee = 'alex';
    expect(humanDefaultAssignee(a.store)).toBe('alex');
    expect(humanDefaultAssignee(b.store)).toBe('JFusco');
    expect(expectedAuthor(a.store, 'fixture', 'github-issue-create')).toBe(writer);
});

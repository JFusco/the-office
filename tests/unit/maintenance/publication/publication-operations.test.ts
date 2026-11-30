import { expect, test } from 'vitest';
import { PUBLICATION_OPERATIONS } from '../../../../server/maintenance/publication/publication-operations';

test('maintenance publication read-back knows exactly the five fixed adapters the harness sends', () => {
    expect([...PUBLICATION_OPERATIONS].sort()).toEqual(['git-push', 'github-issue-assign', 'github-issue-comment', 'github-issue-create', 'github-pr-create']);
    expect(new Set(PUBLICATION_OPERATIONS).size).toBe(PUBLICATION_OPERATIONS.length);
    // Brain's board writes are read back by their own reader, not this list.
    for (const operation of ['github-project-add', 'github-project-status']) expect(PUBLICATION_OPERATIONS as readonly string[]).not.toContain(operation);
});

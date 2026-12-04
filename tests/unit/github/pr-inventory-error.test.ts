import { expect, test } from 'vitest';
import { ConnectionPages } from '../../../server/github/pr-observation-pages';
import { PRInventoryError, legacyPRInventoryCountError } from '../../../server/github/pr-inventory-error';

test('the typed count failure keeps the exact historical provider string', () => {
    const pages = new ConnectionPages('open PRs');
    pages.add({ totalCount: 2, nodes: [{ id: 'PR_1' }], pageInfo: { hasNextPage: true, endCursor: 'next' } });
    try { pages.add({ totalCount: 3, nodes: [{ id: 'PR_2' }], pageInfo: { hasNextPage: false } }); }
    catch (error) {
        expect(error).toBeInstanceOf(PRInventoryError);
        expect(String(error)).toBe(legacyPRInventoryCountError);
        return;
    }
    throw Error('Count change was accepted');
});

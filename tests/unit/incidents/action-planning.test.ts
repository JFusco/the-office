import { expect, test, onTestFinished } from 'vitest';
import { planningOwner } from '../../../server/incidents/action-planning';
import { projectStore } from './incident-fixture';

test('only fresh, complete, exact-project and exact-ticket evidence can clear planning ownership', () => {
    const store = projectStore(), id = store.project.id, key = 'GH-17';
    onTestFinished(() => store.close());
    const response = { project: id, key, fresh: true, complete: true, ownership: { status: 'clear', matches: [] } };
    const stores = new Map([[id, store]]);
    const owner = planningOwner(stores, { forProject: (s, ticket) => {
        expect(s).toBe(store);
        expect(ticket).toBe(key);
        return response as never;
    } });
    expect(owner(id, key)).toBe('clear');
    expect(owner('wrong', key)).toBe('unknown');
    expect(planningOwner(stores)(id, key)).toBe('unknown');
    for (const change of [{ project: 'other' }, { key: 'GH-18' }, { fresh: false }, { complete: false },
        { ownership: { status: 'uncertain' } }, { ownership: { status: 'clear', matches: [{}] } }]) {
        const saved = structuredClone(response);
        Object.assign(response, change);
        expect(owner(id, key)).toBe('unknown');
        Object.assign(response, saved);
    }
    response.ownership.status = 'owned';
    expect(owner(id, key)).toBe('owned');
});

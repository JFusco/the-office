import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { ITDeskBlockers } from '../../../../src/health/ITDeskBlockers';
import type { OfficeSnapshot } from '../../../../src/shared';

function snapshot() {
    return {
        project: { id: 'cms-field-vocabulary' },
        it: {
            projectId: 'cms-field-vocabulary', checkedAt: new Date().toISOString(),
            reports: [], followUps: [
                { id: 'watch', owner: 'Morgan', routine: true, detail: 'Routine watch' },
                { id: 'retry', owner: 'IT', detail: 'Recovery in progress' },
                { id: 'case', owner: 'Morgan', detail: 'Original diagnosis' },
                { id: 'access', owner: 'You', detail: 'Restore project access', routine: true },
            ],
            investigations: [{ id: 'case', source: { requestId: 'original' } }],
        },
        outbox: [
            { id: 'maintenance:other', status: 'open', detail: 'Unrelated alert' },
            { id: 'maintenance:original', status: 'open', title: 'Review maintenance', detail: 'Execution evidence missing' },
        ],
    } as unknown as OfficeSnapshot;
}
const render = (state: OfficeSnapshot) => renderToStaticMarkup(createElement(ITDeskBlockers, { snapshot: state, onOpen() {} }));

test('the desk explains all attention-required follow-ups and links the exact open source', () => {
    const html = render(snapshot());
    for (const text of ['Why Ellis is blocked', 'Review maintenance', 'Execution evidence missing', 'Follow-up owner: Morgan', 'Restore project access', 'Follow-up owner: You', 'Open outbox item'])
        expect(html).toContain(text);
    for (const text of ['Routine watch', 'Recovery in progress', 'Original diagnosis', 'Unrelated alert'])
        expect(html).not.toContain(text);
});

test('resolved outbox items cannot replace the active diagnostic or produce an action', () => {
    const state = snapshot();
    state.outbox[1].status = 'resolved';
    const html = render(state);
    expect(html).toContain('Original diagnosis');
    expect(html).not.toContain('Open outbox item');
});

test('a stale check or another project supplies no desk blockers', () => {
    const state = snapshot();
    state.it!.projectId = 'brain';
    expect(render(state)).toBe('');
    state.it!.projectId = state.project!.id;
    state.it!.checkedAt = '';
    expect(render(state)).toBe('');
});

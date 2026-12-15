import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test, vi } from 'vitest';
import { createConversationDrafts } from '../../../../src/conversations/Conversation';
import { Investigations } from '../../../../src/health/Investigations';
import { DrawerNavigation } from '../../../../src/office/drawer/DrawerTopic';
import { reportInvestigations } from '../../../../server/overlord/investigation/report';
import { candidates, reserve } from '../../../../server/overlord/investigation/wake';
import { leads } from '../../../../server/overlord/investigation/sources';
import { stopped } from '../recovery-fixture';

test('health is project scoped and omits private session, claim and workspace details', () => {
    const { store, blocked, commit } = stopped();
    const entry = reserve(candidates(store, () => leads(store, blocked, [], () => 'owned'))[0], commit)!;
    const [item] = reportInvestigations(store);
    expect(item.owner).toBe('Current session owner');
    expect(JSON.stringify(item)).not.toContain(entry.folder);
    expect(JSON.stringify(item)).not.toContain(entry.claim);
    expect(reportInvestigations(stopped('native').store)).toEqual([]);
});

test('empty history stays hidden and a waiting investigation has its own health topic', () => {
    expect(renderToStaticMarkup(createElement(Investigations, { items: [] }))).toBe('');
    const at = '2026-01-01T12:00:00Z';
    const navigation = {
        path: { entries: [{ id: 'root', title: '', trigger: null }], previous: null, returning: false },
        viewport: null, drafts: createConversationDrafts(), reduced: true,
        push: vi.fn(), back: vi.fn(), remove: vi.fn(), rename: vi.fn(),
    };
    const items = [{ id: 'case', subject: 'Work', stage: 'review', first: at, at, rows: 1, state: 'waiting',
        owner: 'Overlord', finding: 'Evidence', next: 'Inspect logs', nextAt: at }];
    expect(renderToStaticMarkup(createElement(DrawerNavigation.Provider, { value: navigation },
        createElement(Investigations, { items })))).toContain('Blocked work investigations');
    expect(renderToStaticMarkup(createElement(Investigations, { items }))).toContain('Work · waiting');
});

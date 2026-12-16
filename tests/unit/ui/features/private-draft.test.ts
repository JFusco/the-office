import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test, vi } from 'vitest';
import { FeatureList } from '../../../../src/features/FeatureList';
import { FeatureWorkspace } from '../../../../src/features/FeatureWorkspace';
import { document } from '../../../../server/features/documents';
import { fixture } from '../../features/test-store';

test('a private plan offers the saved draft and revisions without suggesting review or publication', () => {
    const f = fixture();
    try {
        const { feature, store } = f;
        feature.progression = 'private-draft';
        feature.phase = 'plan';
        feature.status = 'waiting';
        feature.plans.push(document(store, feature, 'A local draft'));
        const render = () => renderToStaticMarkup(createElement(FeatureWorkspace, { id: feature.id, snapshot: store.state, onOpen: () => {} }));
        const html = render();
        expect(html).toContain('Private draft');
        expect(html).toContain('Open complete plan');
        expect(html).toContain('Save decision &amp; revise');
        expect(html).not.toMatch(/Independent plan review|Ordered ticket preview|Approve &amp; start delivery/);
        expect(renderToStaticMarkup(createElement(FeatureList, { features: [feature], onOpen: () => {} }))).toContain('Private draft ready');
        vi.stubGlobal('localStorage', { getItem: () => null });
        feature.phase = 'discovery';
        feature.rounds.push({ id: 'round', revision: 1, questions: [{ id: 'audience', question: 'Who reads this?', choices: [], recommendation: '' }], createdAt: 'now', answers: {} });
        expect(render()).toContain('Send answers');
        expect(render()).not.toContain('Save decision &amp; revise');
        delete feature.progression;
        expect(render()).toContain('Independent plan review');
        expect(render()).toContain('Ordered ticket preview');
    } finally { vi.unstubAllGlobals(); f.close(); }
});

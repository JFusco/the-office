import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { FeatureList } from '../../../../src/features/FeatureList';
import { fixture } from '../../features/test-store';

test('the directory shows existing titles and status, or a read-only empty state', () => {
    const f = fixture();
    try {
        const render = (features: typeof f.feature[]) => renderToStaticMarkup(createElement(FeatureList, {
            features, onOpen: () => {},
        }));
        expect(render([])).toContain('No features for this project yet.');
        expect(render([{ ...f.feature, paused: true }])).toContain('Paused');
        expect(render([f.feature])).toContain(f.feature.title);
        expect(render([f.feature])).not.toContain('New feature');
    } finally {
        f.close();
    }
});

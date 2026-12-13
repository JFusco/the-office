import { expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BrainDeliveryLine, LearningEvidence } from '../../../../src/knowledge/LearningEvidence';

it('separates checks, technical misses and unavailable history without exposing record keys', () => {
    const html = renderToStaticMarkup(createElement(LearningEvidence, { signals: {
        checks: { confirmed: 2, contradicted: 1, unknown: 0 }, brain: { partial: 5, unrecorded: 3 },
        repeatedStops: 0, unanswered: 2, awaitingSupport: 1, omittedNotes: 3,
        frequentOmissions: [{ lesson: { id: 'hidden-id', revision: 2, scope: 'project' }, count: 4 }],
    } }));
    for (const label of ['Independent checks','Contradicted','Partial results','Status unrecorded','Omitted 4 times']) expect(html).toContain(label);
    expect(html).not.toContain('hidden-id');
    expect(renderToStaticMarkup(createElement(BrainDeliveryLine,{ record: {} }))).toContain('Status unrecorded');
    expect(renderToStaticMarkup(createElement(BrainDeliveryLine,{ record: { brainDelivery:'partial', brainOmitted:2 } })))
        .toContain('2 notes left out for space');
});

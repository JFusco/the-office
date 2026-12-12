import { expect, test } from 'vitest';
import { incidentAction, subjectAction } from '../../../server/overlord/incident-action';
import { factsFor, issue } from './fixture';

test('a spent write keeps the read-back hold and gives Joe the board-history check only on exact proof', () => {
    const [fact] = factsFor(issue(), 'hours');
    const next = subjectAction('readback', fact.projectId, fact.digest, { ...fact, harper: true });
    expect(next).toMatchObject({ projectId: 'alpha', digest: fact.digest, owner: 'Joe', action: 'inspect board history', harper: true });
    expect(next.recheck).toContain('do not resend');
    expect(next).not.toHaveProperty('subject');
    expect(subjectAction('readback', fact.projectId, fact.digest)).toMatchObject({ owner: 'Office', harper: false });
    expect(incidentAction('readback')).toMatchObject({ owner: 'Office', reason: 'read-back required' });
});

test('only actual ownership or a bound repair uses the supplied owner', () => {
    expect(incidentAction('owned', 'Claude').owner).toBe('Claude');
    expect(incidentAction('repair', '#123').owner).toBe('#123');
    expect(incidentAction('operator', 'Claude').owner).toBe('Joe');
    expect(incidentAction('readback', '#123').owner).toBe('Office');
    expect(incidentAction('investigate').owner).toBe('Ellis');
});

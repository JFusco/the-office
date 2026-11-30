import { expect, test } from 'vitest';
import { admittedOwners, matchingOwner } from '../../../../server/delivery/intake/admitted-assignees';

test('historical jobs retain the historical human and each new delivery retains its complete admitted set', () => {
    expect(admittedOwners({})).toEqual(['JFusco']);
    const job = { admittedAssignees: ['Dev-One', 'Dev-Two'] };
    expect(matchingOwner(job, [{ login: 'dev-two' }])).toBe('Dev-Two');
    expect(matchingOwner(job, [{ login: 'JFusco' }])).toBeUndefined();
    expect(matchingOwner({}, [{ login: 'JFusco' }])).toBe('JFusco');
    expect(matchingOwner({ admittedAssignees: [] }, [{ login: 'JFusco' }])).toBeUndefined();
    expect(matchingOwner(job, undefined)).toBeUndefined();
    expect(matchingOwner(job, [{ login: 'dev-two' }, {}])).toBeUndefined();
    expect(matchingOwner(job, [{ type: 'Bot', login: 'dev-two' }])).toBeUndefined();
});

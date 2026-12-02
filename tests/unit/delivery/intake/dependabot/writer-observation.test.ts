import { expect, test } from 'vitest';
import { alertState } from '../../../../../server/delivery/intake/dependabot/writer-observation';

test('every supplied URL must identify the selected repository and alert', () => {
    const api = 'https://api.github.com/repos/team/repo/dependabot/alerts/5';
    const sample = {state:'fixed',number:5,fixed_at:null,url:api};
    expect(alertState(sample,'team/repo',5)).toEqual({state:'fixed',fixedAt:null});
    expect(alertState({...sample,html_url:'https://github.com/other/repo/security/dependabot/5'},'team/repo',5).state).toBe('pending');
    expect(alertState({...sample,url:undefined},'team/repo',5).state).toBe('pending');
    expect(alertState({...sample,state:'open'},'team/repo',5).state).toBe('pending');
});

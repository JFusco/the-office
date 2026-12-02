import { expect,test } from 'vitest';
import { auditLogInput } from '../../../../../server/delivery/repairs/workflow-log/audit-input';
import { logFixture } from './fixture';
test('only the original PM scheduler claim can bind the retained diagnostic input', async () => {
    const f = logFixture(); await expect(f.recover()).rejects.toThrow('fixture diagnosis');
    const claimId = f.job.ciDiagnosticAssignment!.claim;
    expect(auditLogInput(f.store,f.job,{claimId} as any)).toMatchObject({observed:'observed',assignment:{disposition:'excerpts'}});
    expect(() => auditLogInput(f.store,f.job,{claimId:'other'} as any)).toThrow('identity');
});

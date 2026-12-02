import { expect,test } from 'vitest';
import { selectLogAttempt } from '../../../../../server/delivery/repairs/workflow-log/select-attempt';
import { logFixture } from './fixture';
test('complete failed push selection requires both repository identities and safe positive run and attempt IDs', () => {
    const f = logFixture(), select = (r: unknown, total = 1) => selectLogAttempt({total_count:total,workflow_runs:[r]},f.owner.repository,'main',f.owner.merge);
    expect(select(f.run)).toEqual({run:20,attempt:1});
    for (const change of [{repository:null},{head_repository:null},{run_attempt:0},{id:Number.MAX_VALUE}])
        expect(select({...f.run,...change})).toEqual({reason:'missing-run-identity'});
    expect(select(f.run,2)).toEqual({reason:'incomplete-inventory'});
});

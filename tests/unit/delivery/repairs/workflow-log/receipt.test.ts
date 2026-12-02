import { expect,test } from 'vitest';
import { captureWorkflowLog } from '../../../../../server/delivery/repairs/workflow-log/capture';
import { receiptSchema } from '../../../../../server/delivery/repairs/workflow-log/receipt';
import { logFixture } from './fixture';
test('metadata binds distinct process roles and a single invocation, rejecting inconsistent and extra fields',async () => {
    const f = logFixture(); await captureWorkflowLog(f.delivery,f.owner); const r = f.receipt(f.owner);
    expect(r).toMatchObject({ disposition:'office-write', soleWriter:'undetermined', implicitGhCache:'unobserved', executable:{name:'gh',version:'2.100.0'},
        writer:{officePid:process.pid,childPid:1234,accepted:f.archive.length,invocation:f.owner.invocation} });
    for (const modified of [{...r,log:'secret'}, {...r,writer:{...r.writer,invocation:crypto.randomUUID()}}, {...r,writer:{...r.writer,accepted:0}}])
        expect(receiptSchema.safeParse(modified).success).toBe(false);
});

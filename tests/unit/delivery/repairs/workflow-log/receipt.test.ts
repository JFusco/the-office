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

test('an affirmative receipt requires matching command-time named evidence', async () => {
    const f = logFixture();
    await captureWorkflowLog(f.delivery, f.owner);
    const r = receiptSchema.parse(f.receipt(f.owner));
    expect(r.disposition).toBe('office-write');
    const named = r.writer!.named!;
    for (const changed of [
        undefined,
        { ...named, sha256: undefined },
        { ...named, sha256: '0'.repeat(64) },
        { ...named, identity: { ...named.identity, dev: named.identity.dev + 1 } },
        { ...named, identity: { ...named.identity, ino: named.identity.ino + 1 } },
        { ...named, identity: { ...named.identity, size: named.identity.size + 1 } },
    ]) {
        const writer = { ...r.writer, named: changed };
        expect(receiptSchema.safeParse({ ...r, writer }).success).toBe(false);
        expect(receiptSchema.safeParse({ ...r, disposition: 'unknown', reason: 'observation-incomplete', writer }).success).toBe(true);
    }
});

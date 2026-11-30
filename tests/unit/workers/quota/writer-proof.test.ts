import { afterEach, expect, test, vi } from 'vitest';
import { QuotaWriterProof } from '../../../../server/workers/quota/writer-proof';
import { proveBoundWriter } from '../../../../server/workers/bound-writer-proof';
import { currentBoundWorker } from '../../../../server/delivery/attempts/bound-result';
import { quotaWriterFixture } from './writer-evidence-fixture';
import { cleanupFakes } from '../../delivery/support/fake-github';

afterEach(() => { cleanupFakes(); vi.unstubAllEnvs(); });
test('an ordinary project can prove its original quota writer after the hold expires',async() => {
    const f=await quotaWriterFixture(), {store,worker,job,binding,result}=f;
    expect(f.observations.active('kind' in binding.route ? binding.route.observation.account : '',new Date(worker.endedAt))).toBeUndefined();
    const proof=await QuotaWriterProof.read(worker,f.observations);
    const provider={model:worker.requestedModel!,effort:worker.requestedEffort!,writerRouteSha256:worker.writerRouteSha256};
    const saved={result,checks:f.checks,provider:'codex',writerRouteSha256:worker.writerRouteSha256};
    expect(currentBoundWorker(f.delivery,job,new Set())).toBe(worker);
    expect(proveBoundWriter(store,job,worker,binding,provider,saved,proof)).toBe(binding);
    expect(() => proveBoundWriter(store,job,worker,binding,provider,saved,'accessibility')).toThrow();
    expect(proof.matches(store,job,worker,binding,{...result,summary:'different response'})).toBe(false);
    expect(() => proveBoundWriter(store,job,worker,{...binding,claim:'unrelated'},provider,saved,proof)).toThrow();
    store.db.prepare('DELETE FROM claude_quota_observations').run();
    expect(proof.matches(store,job,worker,binding,result)).toBe(false);
});

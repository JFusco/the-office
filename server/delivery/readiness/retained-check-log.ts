import { basename, dirname, resolve } from 'node:path';
import { ownedPath } from '../../store/readback-evidence';
import { readBoundedBytesNoFollowSync } from '../../store/owned-artifact';
import type { Store } from '../../store/store';
import type { TicketJob } from '../../../src/shared';
import type { FailedCheckIdentity } from '../../../src/contracts/failed-check-diagnosis';

export const checkLogLimit = 4 * 1024 * 1024;

export function retainedCheckLog(store: Store, job: TicketJob, identity: FailedCheckIdentity, check: any, run: any, pr: any) {
    for (const repair of job.ciRepairs ?? []) {
        if (repair.head !== identity.head || repair.branch !== pr.head.ref || repair.base !== pr.base.sha ||
            !/^[\w-]{1,80}$/.test(job.id) || !/^[\w-]{1,80}$/.test(repair.id)) continue;
        const path = resolve(store.dataRoot, 'ticket-work', job.id, `ci-failure-${repair.id}.json`);
        if (repair.evidencePath !== path) continue;
        let directory: string;
        try { directory = ownedPath(store, dirname(path)).at(-1)!.path; }
        catch (error) { if ((error as NodeJS.ErrnoException).code === 'ENOENT') continue; throw error; }
        const file = readBoundedBytesNoFollowSync(resolve(directory, basename(path)), checkLogLimit, process.getuid?.());
        if (!('bytes' in file)) continue;
        const evidence = JSON.parse(file.bytes.toString('utf8'));
        if (evidence.fingerprint !== repair.fingerprint || evidence.pr?.number !== identity.pr ||
            evidence.pr.head?.sha !== identity.head || evidence.pr.head.ref !== pr.head.ref ||
            evidence.pr.base?.sha !== pr.base.sha || evidence.pr.base.ref !== pr.base.ref ||
            evidence.pr.base.repo?.full_name !== identity.repository) continue;
        const checks = evidence.selection?.effective?.filter((value: any) => value?.id === check.id);
        const runs = evidence.runs?.filter((value: any) => value?.id === run.id && value.run_attempt === run.run_attempt);
        const logs = evidence.logs?.filter((value: any) => value?.checkId === check.id);
        if (checks?.length !== 1 || runs?.length !== 1 || logs?.length !== 1 || typeof logs[0].text !== 'string') continue;
        if (['head_sha', 'name', 'status', 'conclusion', 'started_at', 'completed_at', 'details_url'].some(key => checks[0][key] !== check[key]) ||
            checks[0].check_suite?.id !== check.check_suite.id || runs[0].check_suite_id !== run.check_suite_id ||
            runs[0].head_sha !== identity.head || runs[0].repository?.full_name !== identity.repository) continue;
        return logs[0].text as string;
    }
}

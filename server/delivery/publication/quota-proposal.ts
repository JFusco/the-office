import { isDeepStrictEqual } from 'node:util';
import { resolve } from 'node:path';
import type { TicketJob } from '../../../src/shared';
import { digest, readArtifact } from '../../store/readback-evidence';
import type { Store } from '../../store/store';
import { boundCheckFiles } from '../../workers/bound-checks';
import { completedExecution } from '../../workers/worker-completion';

/** Recover only the PR proposal sealed by the accepted implementation on this exact candidate. */
export function quotaProposal(store: Store | undefined, job: TicketJob, root: string): string | undefined {
    const step = job.steps.filter(s => s.stage === 'implement' && s.result.outcome === 'passed' && s.result.commit === job.head).at(-1);
    const worker = store?.state.workLog?.find(w => w.id === step?.workerId);
    if (!step?.quotaWriter && !worker?.quotaWriter) {
        // Check the separate worker log as well: losing a step cannot turn this proposal into ordinary unsigned content.
        const latest = store?.state.workLog?.filter(w => w.requestId === job.id && w.stage === 'github-implement' && w.status === 'completed').at(-1);
        if (!latest?.quotaWriter) {
            // A sealed proposal with no quota writer behind it is unverified: never fall back to pr.json or an Office body.
            if (job.steps.some(s => s.stage === 'implement' && s.result.outcome === 'passed' && s.result.commit === job.head && s.writerProposalSha256))
                throw new Error('A sealed writer PR proposal requires its verified quota implementation');
            return;
        }
        const superseded = job.steps.some(s => ['scope-repair','update-base'].includes(s.stage) && s.result.outcome === 'passed' && s.result.commit === job.head);
        if (superseded && !step) return;
        throw new Error('Original accepted quota implementation step required');
    }
    if (!store || !step?.quotaWriter || !worker?.quotaWriter || !worker.quotaSettingsSha256 || !worker.writerRouteSha256 ||
        worker.writerRouteSha256 !== step.boundWriterSha256 || step.nativeResultSha256 !== digest(step.result) ||
        worker.requestId !== job.id || worker.ticket !== job.key || worker.stage !== 'github-implement' || !completedExecution(store,worker) ||
        root !== resolve(store.dataRoot,'ticket-work',job.id)) throw new Error('Original accepted quota writer proposal required');
    const dir = resolve(store.dataRoot,'sessions',worker.id);
    const saved = JSON.parse(readArtifact(store,resolve(dir,'result.json')).bytes.toString('utf8'));
    const binding = JSON.parse(readArtifact(store,resolve(dir,'assignment.json')).bytes.toString('utf8')).writerBinding;
    const path = resolve(root,'writer-checks-' + worker.id,'pr.json');
    if (binding?.route?.kind !== 'quota' || binding.route.job !== job.id || binding.route.ticket !== job.key ||
        binding.route.project !== store.project.id || binding.route.repository !== store.project.repository ||
        binding.route.stage !== 'implement' || digest(binding) !== worker.writerRouteSha256 || saved.writerRouteSha256 !== digest(binding) ||
        !isDeepStrictEqual(saved.result,step.result) || !step.result.evidence.some(e => e.kind === 'pr' && e.commit === job.head && e.path === path))
        throw new Error('Original quota implementation or its proposal binding changed');
    const proposal = readArtifact(store,path);
    const sealed = saved.checks?.filter((e: {kind?:unknown}) => e.kind === 'pr');
    if (proposal.file.sha256 !== step.writerProposalSha256 || !isDeepStrictEqual(sealed,[{kind:'pr',head:job.head,file:proposal.file}]))
        throw new Error('The original quota writer PR proposal changed');
    if (!isDeepStrictEqual(boundCheckFiles(store,binding,step.result),saved.checks))
        throw new Error('The accepted quota writer check outputs changed');
    return proposal.bytes.toString('utf8');
}

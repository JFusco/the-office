import type { OfficeProject, TicketJob } from '../../src/shared';

/** Terminal receipts written by native publication and external closeout have different commit semantics. */
export function completionReadback(project: OfficeProject, job: TicketJob): boolean {
    const step = job.steps?.at(-1), result = step?.result;
    if (job.status !== 'completed' || job.stage !== 'closeout' || !step || result?.outcome !== 'passed' ||
        !/^GH-[1-9]\d*$/.test(job.key) || !/^[a-f0-9]{40}$/.test(job.mergeCommit ?? '') ||
        !/^[a-f0-9]{40}$/.test(job.head) || !Number.isSafeInteger(job.pr) || job.pr < 1 ||
        result.prId !== job.pr || result.receipts?.length !== 1) return false;
    const receipt = result.receipts[0], repo = 'https://github.com/' + project.repository;
    const issue = repo + '/issues/' + job.key.slice(3), pull = repo + '/pull/' + job.pr;
    if (job.prUrl !== pull || receipt?.action !== step.stage || receipt.verified !== true || receipt.uncertain !== false) return false;
    try {
        const data = JSON.parse(receipt.detail);
        if (step.stage === 'native-delivery-readback') {
            const { native, publication, board } = data;
            return !!native?.id && receipt.id === 'native-delivery:' + job.id + ':' + native.id && receipt.target === pull &&
                result.commit === job.mergeCommit && publication.number === job.pr && publication.headSha === job.head &&
                publication.mergeCommit === job.mergeCommit && data.issue.url === issue && data.issue.state === 'closed' &&
                data.issue.stateReason === 'completed' && !!board.item && board.url === project.githubProject?.url && board.status === 'Done';
        }
        // Legacy completed external deliveries store the reviewed head on the result.
        // Current tracker retirements use cancelled jobs and carry no completion credit.
        const c = data.closure;
        return step.stage === 'external-delivery-readback' && receipt.id === 'external-delivery:' + job.id &&
            receipt.target === issue && result.commit === job.head && c.id === Number(job.key.slice(3)) &&
            c.issue === issue && c.closed === 'completed' && c.pr === job.pr && c.pull === pull && c.head === job.head &&
            c.merge === job.mergeCommit && Array.isArray(c.states) && c.states.length > 0 &&
            c.states.every((s: { item: string; lane: string }) => s.item && s.lane === 'Done');
    } catch { return false; }
}

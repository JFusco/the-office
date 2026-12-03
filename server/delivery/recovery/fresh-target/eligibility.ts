import type { FreshTargetInput } from '../../../../src/contracts/fresh-target';
import type { TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { original } from '../attributed-writer/original';
import type { inspectSupersededBase } from '../superseded-base/assess';
import { savedStop } from '../superseded-base/disposition';

const cms = {
    project: 'cms-field-vocabulary', repository: 'JFusco/cms-field-vocabulary', key: 'GH-195', pr: 196,
    job: '7853585d-143c-47ae-b33f-9c4e205a0b45', worker: 'd0946f70-0787-4fbc-a1bd-34491a704e88',
};

type Subject = 'accessibility' | 'cms';
type Assessment = Awaited<ReturnType<typeof inspectSupersededBase>>;

export function freshSubject(store: Store, job: TicketJob, input: FreshTargetInput): Subject | undefined {
    if (store.project.provider !== 'github' || job.id !== input.job || job.pr !== input.pr) return;
    const matches = (episode: typeof cms) =>
        store.project.id === episode.project && store.project.repository === episode.repository && job.key === episode.key &&
        job.id === episode.job && job.pr === episode.pr && input.worker === episode.worker;
    if (matches(original) && input.claim === original.claim) return 'accessibility';
    if (matches(cms) && store.state.workLog?.some(worker =>
        worker.id === input.worker && worker.claimId === input.claim && worker.requestId === job.id)) return 'cms';
}

export function freshTargetReasons(
    input: FreshTargetInput, assessment: Assessment, job: TicketJob, subject: Subject,
) {
    if (assessment.kind !== 'stopped-base-assessment') return ['Original stopped writer evidence unavailable'];
    const { allowance, historical, provider, stop, target } = assessment;
    const reasons: string[] = [];
    if (allowance.conflictRefresh.exhausted) reasons.push('Ordinary conflict refresh allowance exhausted');
    if (stop.uncertainEffect !== false || assessment.unsettledEffects !== 0)
        reasons.push('Original uncertain Effect requires read-back');

    const namedObject = savedStop(job).object;
    if (subject === 'cms' || namedObject || stop.object) {
        if (!namedObject || stop.object?.sha !== namedObject)
            reasons.push('Local and provider evidence must identify the object named by the original Git error');
        else {
            if (stop.object.local !== 'present')
                reasons.push('Original error object ' + namedObject + ' is ' + stop.object.local + ' in the retained checkout');
            if (stop.object.targetRelationship !== 'unchanged' && stop.object.targetRelationship !== 'advanced')
                reasons.push('Provider ancestry from error object ' + namedObject + ' to fresh target ' + input.target + ' is unresolved');
        }
    }
    if (assessment.job !== input.job || assessment.worker !== input.worker || assessment.key !== job.key ||
        stop.at !== input.stopAt || assessment.subjectChanged || assessment.activeWork !== false || !assessment.checkoutBound)
        reasons.push('Original checkout or authority is unavailable');
    const merge = historical.merge;
    if (historical.transport !== 'completed' || historical.outcome !== 'passed' || assessment.accepted !== input.published ||
        assessment.published !== input.published || !merge || merge.head !== input.retained || merge.acceptedParent !== input.published ||
        merge.targetParent !== input.checkedTarget || !['sealed-report', 'terminal-execution'].includes(merge.checks.level) || !merge.checks.count)
        reasons.push('Completed retained merge and original sealed checks are required');
    if (target.tip !== input.target || target.local !== 'present')
        reasons.push('Fresh target ' + input.target + ' must be available locally and match the live target ref');
    if (target.relationship !== 'advanced')
        reasons.push('Fresh target ' + input.target + ' must descend from checked parent ' + input.checkedTarget);
    if (provider.refChanged || provider.source !== input.published || provider.publishedReadback !== 'matching')
        reasons.push('Original source ref and published PR head must both match ' + input.published);
    if (provider.ownership !== 'matching') reasons.push('Current issue assignee must match the original owner');
    if (provider.link !== true) reasons.push('Original PR must close the original issue');
    const pr = provider.pr;
    if (!pr || pr.number !== input.pr || pr.state !== 'open' || pr.draft !== false)
        reasons.push('Original PR #' + input.pr + ' must be open and ready for review');
    if (pr && (!pr.sourceBound || !pr.targetBound || pr.head !== input.published || pr.base !== input.snapshot))
        reasons.push('Original PR branches and source and base snapshots must match');
    return reasons;
}

import { majorSeal } from './supplemental-evidence';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';
import type { Candidate } from './candidate';

export { majorEvidence, majorSeal } from './supplemental-evidence';

export function majorNext(store: Store, job: TicketJob, input: Candidate) {
    const qa = job.steps.filter(s => s.stage === 'major-checks' || s.stage === 'major-review-gap' || s.stage === 'major-repair-return').at(-1);
    if (qa?.major?.candidate !== input.candidate) return 'validate';
    if (qa.major.seal !== majorSeal(store, job, qa, input)) throw Error('Major test evidence changed');
    const review = job.steps.filter(s => s.stage === 'major-review').at(-1);
    if (!review || job.steps.indexOf(review) < job.steps.indexOf(qa) || review.major?.candidate !== input.candidate) return 'lead-pr';
    if (review.major.seal !== majorSeal(store, job, review, input, qa)) throw Error('Major review evidence changed');
    return 'merge';
}

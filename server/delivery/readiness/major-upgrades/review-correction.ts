import { correctionSource } from './supplemental-evidence';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';
import type { Candidate } from './candidate';

export { correctionSource } from './supplemental-evidence';

type Entry = TicketJob['steps'][number];

export function reviewCorrection(store: Store, job: TicketJob, input: Candidate, step: Entry) {
    if (step.stage !== 'major-review-gap' || !job.steps.some(s => s.supplementalQA && s.result.commit === job.head)) return step;
    const source = correctionSource(store, job, input, step);
    return { ...step, supplementalQA: { ...source, queuedAt: store.clock.now().toISOString(), state: 'queued' as const } };
}

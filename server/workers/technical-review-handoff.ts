import type { WorkClaim } from '../../src/shared';
import type { ReviewCompletion } from '../delivery/pipeline/technical-review/assignment';

export interface TechnicalReviewRuntime {
    start(attempt: string, claim: WorkClaim | undefined): void;
    issue(input: { attempt: string; dir: string; prompt: () => string; schemaPath: string }): Promise<string>;
    complete(completion: ReviewCompletion): void;
}

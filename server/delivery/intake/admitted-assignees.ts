import type { TicketJob } from '../../../src/shared';
import { HISTORICAL_ASSIGNEE } from '../../github/identity/human-default-assignee';

type AdmissionOwners = Pick<TicketJob, 'admittedAssignees'>;

export function admittedOwners(job: AdmissionOwners | undefined): string[] {
    return job?.admittedAssignees ?? [HISTORICAL_ASSIGNEE];
}

/** Reassignment only withdraws delivery when none of the admitted humans still owns the issue. */
export function matchingOwner(job: AdmissionOwners | undefined, current: unknown): string | undefined {
    if (!Array.isArray(current)) return;
    return admittedOwners(job).find(owner => current.some(person => typeof person?.login === 'string' &&
        person.login.toLowerCase() === owner.toLowerCase()));
}

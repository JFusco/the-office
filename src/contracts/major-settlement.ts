import type { LandingVerdict } from '../../server/delivery/intake/dependency-bots/owner-landing';

export interface MajorDisposition {
    project: string;
    repository: string;
    adoption: string;
    branch: string;
    pr: number;
    issue: number;
    prNode: string;
    trackerNode: string;
    head: string;
    owner: string;
    closedAt: string;
    trackerClosedAt: string;
    event: string;
    outcome: 'merged' | 'declined';
    landing?: LandingVerdict;
}

export interface MajorSettlement {
    proof: MajorDisposition;
    at: string;
    jobId?: string;
    priorProofs?: MajorDisposition[];
    successor?: string;
}

/** A specific operator-reviewed observation of one unpublished dashboard pickup. */
export interface DashboardRetirement {
    project: string;
    key: string;
    job: string;
    stop: string;
    repositoryNode: string;
    issueNode: string;
    hold: string;
    fingerprint: string;
}

export interface DashboardReceipt {
    intent: DashboardRetirement;
    request: string;
    at: string;
    board: { project: string; item: string; field: string; option: string; revision: string; disposition: string };
}

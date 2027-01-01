export type FeatureErrorCode = 'source-unavailable' | 'review-state' | 'stale-round' | 'revision-change' | 'changed-precondition' | 'invalid-content' | 'unsupported' | 'ownership' | 'stale-command' | 'harness-action-required' | 'policy-disabled';
export class FeatureError extends Error {
    constructor(public code: FeatureErrorCode, message: string) { super(message); }
}

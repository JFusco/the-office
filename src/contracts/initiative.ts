import type { Role } from '../shared';

export const talents: Record<Role, readonly string[]> = {
    cto: ['Strategy', 'Architecture', 'Prioritization'],
    pm: ['Coordination', 'Planning', 'Dependencies'],
    developer: ['Implementation', 'Debugging', 'Optimization'],
    lead: ['Architecture', 'Maintainability', 'Code review'],
    qa: ['Regression testing', 'Accessibility', 'Browser testing'],
    it: ['Reliability', 'Diagnostics', 'Infrastructure'],
    analyst: ['Product discovery', 'Requirements', 'Usability'],
    knowledge: ['Research', 'Teaching', 'Knowledge gaps'],
};
/** Shared display targets. Only the server's readiness check authorizes delivery. */
export const trialTargets = { days: 14, assessed: 3 } as const;
export type Mode = 'off' | 'propose' | 'limited';
export interface Experience {
    id: string; owner: Role; at: string; text: string; topic: string; source: string;
    assignment?: string; context: string; status: 'verified' | 'observation' | 'contradicted' | 'unavailable' | 'retired';
    notes: { at: string; text: string }[];
}
export interface Specialty {
    owner: Role; topic: string; count: number; level: 'Developing' | 'Demonstrated' | 'Established' | 'Reassess';
}
export interface Suggestion {
    category: 'documentation' | 'tests' | 'bug' | 'goal' | 'learning' | 'product';
    change: string; benefit: string; alternative: string; risk: string; reproduction: string;
    criteria: string[]; paths: string[];
}
export interface Contribution {
    author: Role | 'owner'; at: string; text: string; evidence: string[];
    verdict: 'support' | 'challenge' | 'uncertain' | 'no-change';
    phase: 'investigate' | 'prepare' | 'discuss' | 'decide' | 'assess' | 'prioritize' | 'input';
}
export interface Inquiry {
    harperId?: string; grant?: string; base?: string; regressionHead?:string;
    id: string; owner: Role; question: string; at: string; updated: string; exploration: boolean;
    participants: Role[]; posts: Contribution[]; meetingAt?: string; endedAt?: string;
    phase: Exclude<Contribution['phase'], 'input'> | 'done';
    state: 'open' | 'no-change' | 'proposed' | 'declined' | 'deferred' | 'accepted' | 'delivery' | 'verified';
    proposal?: Suggestion; decision?: string; followUp?: string; assignee?: Role;
    improvement?: string; outcome?: string; retryAt?: string; error?: string; failures?: number;
    changes: { at: string; text: string }[];
}
export interface Team {
    grant?: string;
    version: 1; revision: number; repository: string; mode: Mode; since?: string; imported?: boolean;
    memories: Experience[]; inquiries: Inquiry[]; active?: { claim: string; id: string; role: Role; at: string };
}
export interface Limits { investigations: number; meetings: number; turns: number }
export interface InitiativeControl {
    version: 1; revision: number; paused: boolean; limits: Limits; day: string; used: Limits;
    reservations?: string[]; lastProject?: string; explored: boolean; specialties: Specialty[];
}
export interface TeamView {
    github:boolean;
    suggestions: Record<string,{id:string;revision:number;statement:string;exact:boolean;filed:boolean;declined:boolean}>;
    team: Team; control: InitiativeControl; skills: Specialty[];
    preview: { eligible: number; skipped: number; byRole: Partial<Record<Role, number>> };
    trial: { days: number; assessed: number; ready: boolean; reasons: string[] };
    metrics: { accepted: number; declined: number; verified: number; duration: number; cost: number; unknown: number };
}

/** Shared by the scene, dock and the Outbox. */
export function employeeDecision(q: Inquiry, hasExact = false) {
    if (q.phase!=='done') return false;
    if (q.error) return true;
    return !!q.proposal && !q.harperId && !hasExact &&
        (q.state==='deferred' || (q.state==='accepted' && !q.grant)) &&
        !q.changes.some(change=>change.text.startsWith('Joe · accept · '));
}

import type { EffectIntent } from '../../src/shared';
import type { Store } from '../store/store';

type AssignmentRecord = Pick<EffectIntent, 'operation' | 'target' | 'payload'>;
const kinds = ['github-issue-assign', 'feature-assign', 'improvement-assign'];

function issueNumber(repository: string, effect: AssignmentRecord): number | undefined {
    if (!kinds.includes(effect.operation)) return;
    const prefix = `https://github.com/${repository}/issues/`;
    const payload = effect.payload as { key?: string; item?: { key?: string } };
    const key = effect.target === repository ? payload.key || payload.item?.key : '';
    const digits = key?.startsWith('GH-') ? key.slice(3) : effect.target.startsWith(prefix) ? effect.target.slice(prefix.length) : '';
    if (/^[1-9]\d*$/.test(digits) && Number.isSafeInteger(Number(digits))) return Number(digits);
}

function assignmentExists(store: Store, number: number, status: 'pending' | 'verified', except?: string): boolean {
    const states = status === 'pending' ? "('prepared','dispatching','uncertain')" : "('verified')";
    const rows = store.db.prepare(`SELECT body FROM effects WHERE status IN ${states}
        AND json_extract(body,'$.work.projectId') = ? AND json_extract(body,'$.operation') IN ('github-issue-assign','feature-assign','improvement-assign')`).all(store.project.id) as { body: string }[];
    return rows.some(row => {
        const effect: EffectIntent = JSON.parse(row.body);
        return effect.id !== except && issueNumber(store.project.repository, effect) === number;
    });
}

export const pendingIssueAssignment = (store: Store, number: number, except?: string) => assignmentExists(store, number, 'pending', except);
export const previouslyAssigned = (store: Store, number: number) => assignmentExists(store, number, 'verified');

/** Checked inside every GitHub assignment dispatch claim, including feature and maintenance publisher claims. */
export function overlappingAssignment(store: Store, intent: Readonly<EffectIntent>): string | undefined {
    const number = issueNumber(store.project.repository, intent);
    if (number && pendingIssueAssignment(store, number, intent.id)) return 'Another assignment to this issue awaits read-back';
}

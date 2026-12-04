import { workKey, type DependabotAdoption, type EffectIntent } from '../../../../src/shared';
import type { EffectWriter } from '../../../../src/contracts/write-identity';
import type { Store } from '../../../store/store';

export const TRACKER_WRITE_WINDOW_MS = 10_000;

function verifiedEffect(effect: EffectIntent, adoption: DependabotAdoption, operation: string, target: string, key: string): boolean {
    const id = `harness:${adoption.id}:${key}`;
    const suffix = effect.id.slice(id.length);
    const dispatched = Date.parse(effect.dispatchedAt), verified = Date.parse(effect.verifiedAt);
    return effect.status === 'verified' && effect.authorization === 'office-harness' && effect.attemptId === adoption.id &&
        effect.operation === operation && effect.target === target && (effect.expectedState as { key?: string })?.key === key &&
        effect.id.startsWith(id) && (!suffix || /^:retry-[1-9]\d*$/.test(suffix)) && dispatched <= verified;
}

export interface TrackerEffects {
    dispatched: number;
    verified: number;
    writer: EffectWriter;
    snapshot: string;
}

/** Bind the original adoption's two receipts without consulting or changing another work ledger. */
export function dependabotTrackerEffects(store: Store, adoption: DependabotAdoption, item: string, head: string): TrackerEffects | undefined {
    const work = { projectId: store.project.id, kind: 'delivery' as const, id: adoption.id };
    const prefix = `harness:${adoption.id}:`;
    const rows = store.db.prepare('SELECT body FROM effects WHERE work_key=?').all(workKey(work)) as { body: string }[];
    const effects = rows.map(row => JSON.parse(row.body) as EffectIntent).filter(effect =>
        !(effect.status === 'rejected' && !effect.dispatchedAt));
    const cardKey = `card-status:${item}`;
    const cardId = prefix + cardKey;
    const card = effects.filter(effect => (effect.operation === 'github-project-status' && effect.target === item) ||
        effect.id === cardId || effect.id.startsWith(`${cardId}:retry-`));
    const links = effects.filter(effect => (effect.operation === 'github-pr-body' && effect.target === adoption.url) || effect.id.startsWith(`${prefix}pr-body:${adoption.pr}:`));
    if (card.length !== 1 || links.length !== 1) return;
    const [status] = card, [link] = links;
    if (workKey(status.work) !== workKey(work) || workKey(link.work) !== workKey(work) ||
        !verifiedEffect(status, adoption, 'github-project-status', item, cardKey) ||
        !verifiedEffect(link, adoption, 'github-pr-body', adoption.url, `pr-body:${adoption.pr}:${head}`) ||
        (status.payload as { lane?: string })?.lane !== 'In review' || (status.receipt as { lane?: string })?.lane !== 'In review' ||
        (link.payload as { issue?: number })?.issue !== adoption.issue || (link.receipt as { head?: string })?.head !== head) return;
    const writer = status.writer;
    if (!writer?.login?.trim() || writer.projectId !== work.projectId || writer.repository !== store.project.repository ||
        writer.operation !== 'board-status' || writer.binding?.adapter !== status.operation || writer.binding.target !== item) return;
    const dispatched = Date.parse(status.dispatchedAt), verified = Date.parse(status.verifiedAt);
    if (Date.parse(link.verifiedAt) > dispatched || verified - dispatched > TRACKER_WRITE_WINDOW_MS) return;
    return { dispatched, verified, writer, snapshot: JSON.stringify([status, link]) };
}

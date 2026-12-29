import type { TimePublication } from '../../src/shared';
import { correctionAttempted } from './hours-correction-readback';
import { publishJiraTime } from './jira-time';
import type { Store } from '../store/store';
import { command } from '../workers/process';
const syncing = new WeakSet<Store>();
const FIELD = 'Time Spent (Hours)';
import { timeLedger } from './time-accounting';
import { publishableEntry, settlementPending } from './publishable';
import { boardHours, settleBoardHours, settlePreviousHours } from './settle-board-hours';
import { markUnsent, unsentDay } from './unsent-time';
import { boardItem, githubGraphql, numberField, numberValue, readNumber } from './board-number-field';
export { timeLedger, captureTime } from './time-accounting';
export class TimeLedger {
    constructor(private store: Store, private execute: typeof command = command) { }
    graphql(query: string, variables: Record<string, string | number>) { return githubGraphql(this.store, this.execute)(query, variables); }
    async sync(reconcileKey?: string) {
        if (syncing.has(this.store))
            return;
        syncing.add(this.store);
        try {
            await this.publish(reconcileKey);
        }
        finally {
            syncing.delete(this.store);
        }
    }
    private async publish(reconcileKey?: string) {
        if (this.store.project.provider === 'azure') {
            await publishJiraTime(this.store, this.execute, reconcileKey);
            return;
        }
        const ledger = timeLedger(this.store);
        if (!ledger.enabled || !ledger.githubField || this.store.project.provider !== 'github')
            return;
        const entry = reconcileKey ? ledger.entries.find(e => e.key === reconcileKey && e.status === 'uncertain') : publishableEntry(ledger, this.store.project.provider);
        if (!entry)
            return;
        // Never let a stale reconciliation, including a failed read, overwrite a correction or release a new write.
        const pending = reconcileKey && ledger.publications?.filter(row => row.key === entry.key && row.status === 'uncertain').at(-1);
        const correctionOwns = () => pending && (pending.status !== 'uncertain' || correctionAttempted(this.store, pending.id));
        if (correctionOwns()) return;
        const config = this.store.project.githubProject;
        if (!config) {
            entry.detail = 'No GitHub board configured.';
            this.store.save();
            return;
        }
        let attempted: TimePublication | undefined;
        this.store.save();
        try {
            const graphql = (query: string, variables: Record<string, string | number>) => this.graphql(query, variables);
            const { projectId, fieldId } = await numberField(graphql, config.owner, config.number, FIELD), project = { id: projectId };
            const item = await boardItem(graphql, projectId, Number(entry.key.slice(3)), this.store.project.repository);
            if (correctionOwns()) return;
            const current = numberValue(item, fieldId);
            const board = { key: entry.key, boardId: projectId, itemId: item.id, fieldId, current };
            const baselines = ledger.baselines ??= {}, saved = baselines[entry.key];
            // A reconcile asked for a day with no write outstanding has nothing to read back: it writes the current total, as a retry would.
            if (reconcileKey && !unsentDay(ledger, entry)) {
                const publication = pending;
                if (!publication || publication.itemId !== item.id || publication.fieldId !== fieldId)
                    throw new Error('Frozen publication identity is missing; legacy uncertainty requires explicit reconciliation');
                if (current !== publication.intendedValue)
                    throw new Error('Board hours differ from the exact attempted value; old values and negative reads do not establish non-execution');
                settleBoardHours(this.store, board, publication);
                return;
            }
            if (settlePreviousHours(this.store, entry, board)) return;
            if (saved && (saved.itemId !== item.id || current !== saved.lastWritten))
                throw new Error('Board hours changed outside the Office; reconcile before overwriting');
            const baseline = saved || { baseline: current ?? 0, lastWritten: current, itemId: item.id };
            if (!saved)
                baselines[entry.key] = baseline;
            const { hours, covered } = boardHours(ledger, entry.key, baseline.baseline);
            this.store.save();
            if (this.store.state.paused || !ledger.enabled || !ledger.githubField)
                throw new Error('Publishing settings changed before dispatch');
            const publication: TimePublication = { id: crypto.randomUUID(), provider: 'github', projectId: this.store.project.id, key: entry.key, status: 'dispatching', itemId: item.id, fieldId, worklogId: '', baseline: baseline.baseline, previousValue: current, intendedValue: hours, covered, payload: { project: project.id, item: item.id, field: fieldId, hours }, createdAt: this.store.clock.now().toISOString(), detail: '' };
            (ledger.publications ??= []).push(publication);
            entry.status = 'posting';
            this.store.save();
            attempted = publication;
            await this.graphql(`mutation($project:ID!,$item:ID!,$field:ID!,$hours:Float!){updateProjectV2ItemFieldValue(input:{projectId:$project,itemId:$item,fieldId:$field,value:{number:$hours}}){projectV2Item{id}}}`, { project: project.id, item: item.id, field: fieldId, hours });
            if (await readNumber(graphql, item.id, fieldId) !== hours)
                throw new Error('Saved board hours could not be read back');
            settleBoardHours(this.store, { ...board, current: hours }, publication);
        }
        catch (error) {
            if (correctionOwns()) return;
            if (attempted) attempted.status = 'uncertain';
            entry.status = 'uncertain';
            // Nothing was sent when the sync stopped before the write and no earlier write is unsettled: that day is tried again, not read back.
            // An ordinary sync records that on the day, so one that failed before its first baseline was read is retried too; a legacy uncertain day is not.
            if (!attempted && !reconcileKey && !settlementPending(ledger, entry.key)) entry.unsentReleases ??= 0;
            if (!attempted && unsentDay(ledger, entry)) markUnsent(entry, error, this.store.clock.now());
            // A write that was sent is read back by the Office itself (time-readback); only a day with nothing sent to read back waits for a person.
            else entry.detail = attempted ? `The hours write could not be confirmed. The Office reads the board back itself and repeats nothing unless the board shows it never landed: ${String(error)}`
                : `Time sync needs read-back; no automatic retry: ${String(error)}`;
        }
        finally {
            this.store.save();
        }
    }
}

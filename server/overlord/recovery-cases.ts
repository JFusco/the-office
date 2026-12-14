import { subjectKey, type Incident } from '../../src/contracts/incidents';
import { workKey, type ProgressionItem, type WorkRef } from '../../src/contracts/work';
import { hasReaderRecoveryEvidence, isFailedITReport } from '../conversations/recover-read-only';
import type { PlanningOwner } from '../incidents/action-planning';
import { planningCases } from './planning-recovery';
import { actionFacts } from '../incidents/action-facts';
import { repairWaitFor } from '../incidents/repair/repair-wait';
import { stoppedRecord } from '../incidents/sources/stopped-record';
import { repairSubject } from '../incidents/subject-digest';
import { dailyCheckpointRoute } from '../office/daily-checkpoint-route';
import { isNativeRecoveryStage, nativeRecoveryEvidence } from '../maintenance/recover-native';
import type { Store } from '../store/store';
import { digest } from './repair-case';

import { checkIncidents, ledger, type RecoveryTarget } from './check-incidents';

export interface RecoveryCase {
    key: string; projectId: string; id: string; route: 'source' | 'native' | 'reader' | 'planningWorker' | 'planningHarness' | 'planningRestart';
    rows: WorkRef[]; incidents: string[]; evidence: string;
}

/** An observed incident is a pointer, never a command. Recompute its facts from the owning stores.
 * Keep excluded members in the index so a partial request cannot bypass a held sibling. */
export function eligibleSubjects(incidents: Incident[], targets: RecoveryTarget[], stores: Map<string, Store>, fresh: Set<string>, owners: Map<string, string>,
    hours?: { projectId: string; entryId: string }[], owner?: PlanningOwner) {
    const subjects = new Map<string, { id: string; digest: string; stage: string } | null>();
    const live = ledger.parse({ incidents: incidents.map(item => ({ ...item, actionFacts: actionFacts(item, stores, undefined, undefined, owner) })) });
    const matches = new Set<string>();
    checkIncidents(live.incidents, fresh, owners, (target, proven) => {
        const sent = targets.find(t => t.id === target.id);
        if (!sent || sent.revision !== target.revision || digest(sent.digests) !== digest(target.digests)) return;
        if (!proven) return void matches.add(target.id);
        for (const s of incidents.find(row => row.id === target.id)!.subjects) {
            if (s.status === 'open' && proven.includes(repairSubject(s).digest))
                hours?.push({ projectId: s.projectId, entryId: s.id.slice('time:'.length) });
        }
    });
    for (const item of incidents) {
        const open = item.subjects.filter(s => s.status === 'open');
        const eligible = matches.has(item.id) && item.cause.source === 'stopped-work';
        for (const s of open) {
            const { subject, digest: hash } = repairSubject(s);
            subjects.set(subject, eligible && !subjects.has(subject) ? { id: item.id, digest: hash, stage: s.stage } : null);
        }
    }
    return subjects;
}

/** One unit of work per stopped run, even when its checkpoint is a second blocked row.
 * The incident collector may absorb a checkpoint only when it mirrors that exact run. */
export function recoveryCases(store: Store, items: ProgressionItem[], subjects: ReturnType<typeof eligibleSubjects>): RecoveryCase[] {
    const projectId = store.project.id, state = store.state;
    if (state.paused || state.draining) return [];
    const groups = new Map<string, ProgressionItem[]>();
    for (const item of items) {
        const { work } = item;
        if (work.projectId !== projectId || item.eligibility.state !== 'blocked' ||
            !['conversation', 'maintenance', 'checkpoint'].includes(work.kind)) continue;
        const runId = work.kind === 'checkpoint' ? state.coordination?.checkpoints.find(c => c.id === work.id)?.runId : work.id;
        if (!runId) continue;
        const key = (work.kind === 'conversation' ? 'message:' : 'run:') + runId;
        groups.set(key, [...groups.get(key) ?? [], item]);
    }
    const result = planningCases(store, items, subjects);
    for (const group of groups.values()) {
        const rows = group.map(i => i.work).sort((a, b) => workKey(a).localeCompare(workKey(b)));
        const message = rows.find(w => w.kind === 'conversation');
        const point = rows.find(w => w.kind === 'checkpoint');
        const run = rows.find(w => w.kind === 'maintenance');
        const checkpoint = point && state.coordination?.checkpoints.find(c => c.id === point.id);
        const id = message?.id ?? run?.id ?? checkpoint?.runId;
        if (!id || new Set(rows.map(workKey)).size !== rows.length || rows.length > (message ? 1 : 2)) continue;
        const original = state.maintenance?.runs.find(r => r.id === id);
        const route = dailyCheckpointRoute(store.project);
        const source = route === 'accessibility' && original?.stage === 'source-scan-failed';
        const reader = message && state.messages.find(m => m.id === id);
        if (message && (!reader || !isFailedITReport(reader))) continue;
        if (!message && (!original || !source && (route !== 'brain' || !isNativeRecoveryStage(original.stage)) ||
            checkpoint && (checkpoint.runId !== id || original.checkpointId !== checkpoint.id))) continue;
        const linked = new Map<string, string>();
        const ok = group.every(({ work, stage }) => {
            const record = stoppedRecord(state, work, stage);
            if (record?.standing !== 'stopped' || record.uncertainWrite || repairWaitFor(state, work, stage, store.clock.now()) ||
                record.retryAt && Date.parse(record.retryAt) > store.clock.now().getTime()) return false;
            const key = subjectKey(work);
            const match = subjects.get(key);
            if (match && match.stage === stage) {
                linked.set(match.id + '/' + match.digest, match.id);
                return true;
            }
            return !subjects.has(key) && work.kind === 'checkpoint' && !!run &&
                stoppedRecord(state, run, original!.stage)?.covers.some(([kind, key]) => kind === 'checkpoint' && key === work.id);
        });
        if (!ok || !linked.size) continue;
        const localEvidence = reader ? hasReaderRecoveryEvidence(store, reader)
            : !source && original && nativeRecoveryEvidence(store, original);
        const evidence = digest([Array.from(linked.keys()).sort(), rows,
            original?.endedAt ?? '', original?.status ?? '', original?.steps.length ?? 0, original?.readbackRetry ?? null,
            original?.reconciliation ?? null, reader?.readOnlyResolution ?? null,
            checkpoint?.endedAt ?? '', checkpoint?.status ?? '', ...(localEvidence ? [localEvidence] : [])]);
        result.push({ projectId, id, key: digest([projectId, message ? 'message' : 'maintenance', id,
            reader ? reader.createdAt : original!.endedAt]), route: message ? 'reader' : source ? 'source' : 'native',
            rows, incidents: [...new Set(linked.values())].sort(), evidence });
    }
    return result;
}

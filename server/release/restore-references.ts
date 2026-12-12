import type { DatabaseSync } from 'node:sqlite';
import type { EffectIntent, LessonReference, OfficeSnapshot, TimePublication } from '../../src/shared';
import { workKey, type WorkClaim } from '../../src/contracts/work';
import type { RedoPayload } from '../delivery/repairs/bot-redo/ledger';
import { supersedingDelivery } from '../conversations/slack/supersession-proof';
import { sha256 } from './restore-files';

const ids = (records?: { id: string }[]) => new Set((records ?? []).map(record => record.id));

function bindsJiraPublication(effect: EffectIntent, write: TimePublication, owner: string): boolean {
    const covered = (effect.expectedState as { covered?: TimePublication['covered'] } | null)?.covered;
    return write.projectId === owner && effect.work.projectId === owner &&
        effect.work.kind === 'reconciliation' && effect.work.id === 'time:' + write.key &&
        ['jira-worklog-add', 'jira-worklog-update'].includes(effect.operation) && effect.target === write.key &&
        Array.isArray(covered) && covered.length > 0 && covered.length === write.covered.length &&
        write.covered.every(day => covered.some(frozen => frozen.id === day.id && frozen.revision === day.revision && frozen.seconds === day.seconds));
}

/** Saved state is not a flat job list. An adoption can own a board Effect independently of its later job. */
export function restoreReferences(db: DatabaseSync, owner: string, state: OfficeSnapshot, gaps: string[],
    officeLessons: ReadonlyMap<string, number> = new Map()) {
    const c = state.coordination, k = state.knowledge, time = c?.time;
    const jobs = ids(c?.jobs), adoptions = ids(c?.adoptions), workers = ids(state.workLog);
    const requests = ids(c?.requests), deliveries = ids(state.deliveryQueue), entries = ids(time?.entries);
    const deliveryOwners = new Set([...jobs, ...adoptions, ...deliveries, ...ids(c?.alertIssues), ...ids(state.maintenance?.runs)]);
    for (const ticket of state.tickets) { deliveryOwners.add(ticket.key); deliveryOwners.add('ticket:' + ticket.key); }
    for (const job of c?.jobs ?? []) if (job.attestedMetadataRecheck) requests.add(job.attestedMetadataRecheck.id);
    const claims = new Set<string>(), effects = new Map<string, EffectIntent>(), completedReads = new Set<string>();
    const missing = (kind: string, id: string) => gaps.push(`${owner}: missing or inconsistent ${kind} ${id}`);
    const tables = new Set(db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all().map(row => row.name));
    const outstanding: string[] = [];
    for (const table of ['work_claims', 'effects'] as const) {
        if (!tables.has(table)) continue;
        for (const row of db.prepare('SELECT id,work_key,status,body FROM ' + table + ' ORDER BY id').iterate()) {
            const body = JSON.parse(String(row.body)) as EffectIntent | WorkClaim;
            const { id, status, work } = body;
            if (id !== row.id || status !== row.status || work.projectId !== owner || workKey(work) !== row.work_key)
                missing(table, String(row.id));
            if (table === 'work_claims') {
                claims.add(id);
                if (body.status === 'completed' && work.kind === 'reconciliation' && ['refresh', 'poll', 'observe-dependencies'].includes(body.stage))
                    completedReads.add(work.id);
            } else {
                effects.set(id, body as EffectIntent);
                if (!['verified', 'rejected'].includes(status)) outstanding.push(sha256(String(row.body)));
            }
            if (work.kind === 'delivery' && !deliveryOwners.has(work.id)) missing('delivery owner', work.id);
        }
    }
    if (tables.has('admissions')) {
        const owners = new Map<string, { has(id: string): boolean }>([
            ['claim', claims], ['effect', effects], ['delivery', deliveries], ['request', requests],
        ]);
        for (const { kind, ref } of db.prepare('SELECT kind,ref FROM admissions').iterate()) {
            if (kind === 'request' && completedReads.has(String(ref))) continue;
            if (!owners.get(String(kind))?.has(String(ref))) missing('admission ' + kind, String(ref));
        }
    }
    for (const worker of state.workLog ?? []) if (worker.claimId && !claims.has(worker.claimId)) missing('claim', worker.claimId);
    for (const job of c?.jobs ?? []) if (job.admission && (job.admission.jobId !== job.id || job.admission.projectId !== owner || job.admission.key !== job.key)) missing('job admission', job.id);
    for (const adoption of c?.adoptions ?? []) for (const redo of adoption.redos ?? []) {
        if (!redo.effectId) continue;
        const effect = effects.get(redo.effectId);
        const request = effect?.payload as RedoPayload | undefined;
        // The current route can change to a passive wait after retiring an unsent preparation.
        const retired = effect?.status === 'rejected' && !effect.dispatchedAt;
        if (!request || effect?.work.kind !== 'delivery' || request.project !== owner ||
            request.repository !== state.project?.repository || request.adoption !== adoption.id ||
            request.pr !== adoption.pr || request.pr !== redo.pr || request.sha !== redo.sha ||
            request.issue !== adoption.issue || request.issue !== redo.issue || request.bot !== (adoption.bot ?? 'dependabot') ||
            request.bot !== redo.bot || request.branch !== redo.branch || (!retired && redo.route && request.route !== redo.route))
            missing('adoption effect', redo.effectId);
    }

    for (const entry of time?.entries ?? []) for (const source of entry.sourceIds) if (!workers.has(source)) missing('time source', source);
    for (const write of time?.publications ?? []) {
        if (write.effectId) {
            const effect = effects.get(write.effectId);
            if (effect ? write.provider === 'jira' && !bindsJiraPublication(effect, write, owner)
                : write.provider !== 'jira' || write.status !== 'prepared')
                missing('time effect', write.effectId);
        }
        for (const day of write.covered) if (!entries.has(day.id)) missing('time entry', day.id);
    }
    for (const entry of time?.cost?.entries ?? []) if (entry.effectId && !effects.has(entry.effectId)) missing('cost effect', entry.effectId);
    const notices = ids(c?.notices?.entries), messages = ids(state.messages);
    for (const delivery of state.slackDeliveries ?? [])
        if (delivery.status === 'uncertain' && notices.has(delivery.requestId) && !supersedingDelivery(state, delivery))
            messages.add(delivery.requestId);
    const sources = new Map([['ticket-job', jobs], ['time', entries], ['maintenance', ids(state.maintenance?.runs)],
        ['checkpoint', ids(c?.checkpoints)], ['message', messages], ['merge-notice', notices], ['merge-approval', jobs]]);
    for (const item of state.outbox ?? []) if (item.status === 'open') {
        const [kind, ...rest] = item.id.split(':'), source = sources.get(kind);
        if (source && !source.has(rest.join(':'))) missing('outbox source', item.id);
    }

    const lessons = new Map((k?.lessons ?? []).filter(lesson => lesson.scope === 'project').map(lesson => [lesson.id, lesson.revision]));
    function checkCitation(ref: LessonReference) {
        const revision = (ref.scope === 'office' ? officeLessons : lessons).get(ref.id);
        if (!revision || ref.revision > revision) missing('lesson citation', ref.id);
    }
    // Accepted IDs outlive the bounded retrospective display. Historic stores may have only the record.
    const retros = new Set([...ids(k?.retrospectives), ...k?.consumed ?? []]);
    for (const lesson of k?.lessons ?? []) {
        if (lesson.sourceRetrospectiveId && !lesson.sourceRetrospectiveId.startsWith('seed:') && (!retros.has(lesson.sourceRetrospectiveId) || !lesson.evidence?.length))
            missing('lesson source', lesson.id);
    }
    for (const retro of k?.retrospectives ?? []) for (const id of retro.lessonIds) if (!lessons.has(id)) missing('retrospective lesson', id);
    for (const exposure of k?.exposures ?? []) {
        for (const ref of exposure.selected) checkCitation(ref);
        for (const { reference } of exposure.evidence ?? []) if (reference.lesson) checkCitation(reference.lesson);
    }
    for (const lookup of k?.lookups ?? []) for (const record of lookup.records) {
        if (record.outcome !== 'served') continue;
        for (const { reference } of record.selected) if (reference.lesson) checkCitation(reference.lesson);
    }
    for (const outcome of k?.outcomes ?? []) {
        for (const ref of outcome.lessons) checkCitation(ref);
        for (const reference of outcome.evidence ?? []) if (reference.lesson) checkCitation(reference.lesson);
    }
    // New seeded lessons on upgrade are allowed. Never lose a saved citation or change an outstanding write.
    return sha256(JSON.stringify([outstanding,
        (k?.lessons ?? []).filter(l => !l.sourceRetrospectiveId?.startsWith('seed:')).map(l => [l.id, l.sourceRetrospectiveId, l.evidence]),
        k?.exposures ?? [], k?.lookups ?? [], k?.outcomes ?? [], (k?.retrospectives ?? []).map(r => [r.id, r.lessonIds]),
        (time?.publications ?? []).filter(p => p.status === 'uncertain' || p.status === 'dispatching'),
        (state.slackDeliveries ?? []).filter(s => s.status === 'uncertain')]));
}

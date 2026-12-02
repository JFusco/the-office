import { DatabaseSync } from 'node:sqlite';
import { isDeepStrictEqual } from 'node:util';
import type { EffectIntent, OfficeSnapshot, WorkClaim } from '../../../../src/shared';
import { systemClock } from '../../../office/clock';
import { digest } from '../../../store/readback-evidence';
import { readSaved, savedText } from '../../../store/saved-state';
import type { Store } from '../../../store/store';
import type { Execute } from '../../board/project-graphql';
import { activeEffectId } from '../../harness/effect';
import { alertClosureNotice } from '../../intake/dependabot/alert-issue';
import { matchesCoveredCloseIntent } from './effects';
import { coveredIssueReadback } from './issue-readback';
import { assertOriginalClaims, originalClaimEvidence, originalWorkers } from './original-claims';
import { fixedHandoffObservation, matchesFixedObservation } from './prewriter';
import { coverageRows } from './projections';

/** Reconciliation checks one persisted terminal receipt against GitHub and both original projections. */
export async function verifyRetirement(path: string, project: Store['project'], jobId: string, execute: Execute) {
    const db = new DatabaseSync(path, { readOnly: true });
    function selected() {
        const saved = savedText(readSaved(db));
        if (!saved) throw new Error('Missing persisted project state.');
        const state: OfficeSnapshot = JSON.parse(saved);
        const jobs = state.coordination?.jobs?.filter((j) => j.id === jobId);
        const records = state.coordination?.alertIssues?.filter((r) => r.covered?.job === jobId);
        const job = jobs?.[0],
            record = records?.[0],
            binding = record?.covered,
            retired = binding?.retired;
        if (
            jobs?.length !== 1 ||
            records?.length !== 1 ||
            !job ||
            !record ||
            !binding ||
            !retired ||
            record.status !== 'resolved' ||
            job.status !== 'cancelled' ||
            binding.repository !== project.repository ||
            binding.project !== project.id ||
            job.key !== 'GH-' + record.issue ||
            binding.issue !== record.issue ||
            binding.alert !== record.alert ||
            !binding.issueNode ||
            binding.issueNode !== retired.issueNode ||
            record.id !== 'dependabot-alert-' + binding.alert
        )
            throw new Error('Missing exact persisted closeout.');
        const store = {
            db,
            project,
            state,
            clock: systemClock,
            getEffect<T = unknown>(id: string): EffectIntent<T> | undefined {
                const row = db.prepare('SELECT body FROM effects WHERE id=?').get(id);
                return row && JSON.parse(String(row.body));
            },
            activeClaims(): WorkClaim[] {
                return db
                    .prepare("SELECT body FROM work_claims WHERE status IN ('running','stopping')")
                    .all()
                    .map((row) => JSON.parse(String(row.body)));
            }
        };
        const writer = !!(binding.worker || retired.assessment || originalWorkers(store, job).length);
        if (writer) {
            assertOriginalClaims(store, job, binding);
            if (binding.queuedClaims || retired.queuedClaims || !retired.assessment || digest(retired.assessment) !== retired.evidence)
                throw new Error('Persisted original assessment differs from retirement.');
        } else {
            const hint = fixedHandoffObservation(store, job, record);
            const queuedClaims = originalClaimEvidence(store, job);
            if (binding.claim || binding.session || binding.admissions || job.stage !== 'implement' || !hint ||
                binding.stop !== hint.observedAt || !matchesFixedObservation(hint, retired.fixedAt) ||
                binding.resultDigest !== digest(hint) || !isDeepStrictEqual(binding.queuedClaims, queuedClaims) ||
                !isDeepStrictEqual(retired.queuedClaims, queuedClaims) ||
                retired.evidence !== digest({ observation: binding.resultDigest, queuedClaims }))
                throw new Error('Persisted fixed handoff differs from retirement.');
        }
        const rows = coverageRows(store, job, writer, true);
        if (
            rows.pm !== retired.pm ||
            rows.outbox !== retired.outbox ||
            (writer &&
                !state.outbox.some((row) => row.id === rows.outbox && row.ticket === job.key && row.status === 'resolved'))
        )
            throw new Error('Persisted projection differs from retirement.');
        for (const key of ['close-comment', 'close'] as const) {
            const id = activeEffectId(store, 'harness:' + record.id + ':' + key),
                effect = store.getEffect(id);
            const receipt = effect?.receipt as { id?: number; event?: number } | null | undefined;
            const providerId = key === 'close' ? receipt?.event : receipt?.id;
            if (!retired.effects.includes(id) || effect?.id !== id || effect.status !== 'verified' || !effect.dispatchedAt ||
                !matchesCoveredCloseIntent(store, record, effect, key) || !Number.isSafeInteger(providerId) ||
                providerId !== (key === 'close' ? retired.closeEvent : retired.comment))
                throw new Error('Missing verified original close Effect.');
        }
        return { store, record, binding, retired, rows };
    }
    try {
        db.exec('BEGIN');
        const before = selected();
        db.exec('COMMIT');
        const read = coveredIssueReadback({ store: before.store, execute }, before.record, before.retired.issueNode);
        const comment = await read.comment(alertClosureNotice(before.record.alert, 'fixed')),
            closed = await read.closure();
        db.exec('BEGIN');
        const after = selected();
        if (
            comment?.id !== after.retired.comment ||
            closed?.event !== after.retired.closeEvent ||
            !isDeepStrictEqual(before.binding, after.binding)
        )
            throw new Error('The provider or persisted retirement has changed.');
        return {
            project: project.id,
            job: jobId,
            issue: after.record.issue,
            alert: after.record.alert,
            ...after.rows,
            comment: comment.id,
            closed: closed.event
        };
    } finally {
        db.close();
    }
}

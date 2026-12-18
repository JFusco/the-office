import { withoutIdentifiers } from '../office/without-identifiers';
import type { ITFollowUp } from '../shared';

interface DeskRecord {
    followUp: ITFollowUp;
    alert?: { title: string; detail: string };
    source?: { failureKind?: string; requestId?: string };
}

function reason({ followUp, alert, source }: DeskRecord) {
    const detail = alert?.detail || followUp.detail;
    if (source?.failureKind === 'uncertain-effect') return 'The outcome of an earlier action is still unknown.';
    if (!alert && source?.requestId?.startsWith('learning:') && /workspace[ -]routing discovery/i.test(detail))
        return 'Retrospective workers reported trouble finding their workspace.';
    const text = withoutIdentifiers(followUp.ownerSteps?.why || alert?.title || followUp.title || detail)
        .trim().split(/\n|(?<=[.?!])\s/)[0].replace(/^Error:\s*/i, '').trim();
    if (!text) return 'An IT check needs review.';
    return text.length <= 110 ? text : text.slice(0, 109).replace(/\s+\S*$/, '') + '…';
}

/** Count reports, not distinct failures. Keep personal actions first, even among many repeated reports. */
export function deskBlockerSummary(records: DeskRecord[]) {
    const yours = records.filter(row => row.followUp.owner === 'You').length;
    const morgans = records.length - yours;
    const counts = new Map<string, { count: number; personal: boolean }>();
    for (const row of records) {
        const label = reason(row);
        const group = counts.get(label) ?? { count: 0, personal: false };
        group.count++;
        group.personal ||= row.followUp.owner === 'You';
        counts.set(label, group);
    }
    const reasons = [...counts].sort(([, a], [, b]) => Number(b.personal) - Number(a.personal) || b.count - a.count).slice(0, 3);
    const total = (n: number) => n + (n === 1 ? ' follow-up' : ' follow-ups');
    return {
        owners: [yours && 'You have ' + total(yours) + ' to review.', morgans && 'Morgan needs to review ' + total(morgans) + '.'].filter(Boolean).join(' '),
        reasons,
        remaining: records.length - reasons.reduce((sum, [, group]) => sum + group.count, 0),
    };
}

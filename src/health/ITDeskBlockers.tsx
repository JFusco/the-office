import { snapshotProjectId } from '../office/snapshot-project';
import { officeTime } from '../contracts/office-time';
import { withoutIdentifiers } from '../office/without-identifiers';
import type { OfficeSnapshot } from '../shared';
import { Button, Section, SectionTitle, mutedCopy } from '../ui';
import { itDiagnostics } from './it-diagnostics';
import { needsFollowUpOwner, outstandingFollowUps } from './outstanding-follow-ups';

export function ITDeskBlockers({ snapshot, onOpen }: { snapshot: OfficeSnapshot; onOpen: (id: string) => void }) {
    const diagnostics = itDiagnostics(snapshot.it, snapshotProjectId(snapshot));
    const blockers = outstandingFollowUps(diagnostics.followUps).filter(needsFollowUpOwner);
    if (!blockers.length) return null;
    return <Section aria-label="Why Ellis is blocked">
        <SectionTitle>Why Ellis is blocked</SectionTitle>
        {blockers.map(followUp => {
            const source = snapshot.it?.investigations?.find(entry => entry.id === followUp.id)?.source;
            const request = source?.requestId;
            const alert = request && snapshot.outbox.find(item => item.id === 'maintenance:' + request && item.status === 'open');
            const run = alert && snapshot.maintenance?.runs.find(item => item.id === request);
            const title = (alert && alert.title) || followUp.title || source?.ticket;
            return <article key={followUp.id} className="mt-3 grid gap-2 text-13 wrap-anywhere">
                {title && <strong>{withoutIdentifiers(title)}</strong>}
                {run && <p className={mutedCopy}>{run.stage} · {officeTime(run.requestedAt)}</p>}
                <p>{withoutIdentifiers((alert && alert.detail) || followUp.detail)}</p>
                <p>Follow-up owner: {followUp.owner}</p>
                {alert && <Button onClick={() => onOpen(alert.id)}>Open outbox item</Button>}
            </article>;
        })}
    </Section>;
}

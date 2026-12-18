import { snapshotProjectId } from '../office/snapshot-project';
import { officeTime } from '../contracts/office-time';
import { withoutIdentifiers } from '../office/without-identifiers';
import type { OfficeSnapshot } from '../shared';
import { Button, Section, SectionTitle, mutedCopy, summary } from '../ui';
import { deskBlockerSummary } from './desk-blocker-summary';
import { itDiagnostics } from './it-diagnostics';
import { needsFollowUpOwner, outstandingFollowUps } from './outstanding-follow-ups';

export function ITDeskBlockers({ snapshot, onOpen }: { snapshot: OfficeSnapshot; onOpen: (id: string) => void }) {
    const project = snapshotProjectId(snapshot);
    const diagnostics = itDiagnostics(snapshot.it, project);
    const blockers = outstandingFollowUps(diagnostics.followUps).filter(needsFollowUpOwner);
    if (!blockers.length) return null;
    const records = blockers.map(followUp => {
        const source = snapshot.it?.investigations?.find(entry => entry.id === followUp.id)?.source;
        const request = source?.requestId;
        const alert = request ? snapshot.outbox.find(item => item.id === 'maintenance:' + request && item.status === 'open') : undefined;
        const run = alert && snapshot.maintenance?.runs.find(item => item.id === request);
        return { followUp, source, alert, run };
    });
    const { owners, reasons, remaining } = deskBlockerSummary(records);
    const single = records.length === 1 && records[0].alert;
    const open = (id: string) => <Button onClick={() => onOpen(id)}>Open outbox item</Button>;
    return <Section aria-label="Why Ellis is blocked">
        <SectionTitle>Why Ellis is blocked</SectionTitle>
        <div className="mt-3 grid gap-2 text-13 wrap-anywhere">
            <strong>{owners}</strong>
            {reasons.map(([label, { count }]) => <p key={label}>
                {reasons.length > 1 && <strong>{count} × </strong>}{label}
            </p>)}
            {remaining > 0 && <p className={mutedCopy}>{remaining} more in the details.</p>}
            {single && open(single.id)}
            <details key={project}>
                <summary className={summary}>Follow-up details ({records.length})</summary>
                {records.map(({ followUp, source, alert, run }) => {
                    const title = alert?.title || followUp.title || source?.ticket;
                    return <article key={followUp.id} className="mt-3 grid gap-2">
                        {title && <strong>{withoutIdentifiers(title)}</strong>}
                        {run && <p className={mutedCopy}>{run.stage} · {officeTime(run.requestedAt)}</p>}
                        <p>{withoutIdentifiers(alert?.detail || followUp.detail)}</p>
                        <p>Follow-up owner: {followUp.owner}</p>
                        {!single && alert && open(alert.id)}
                    </article>;
                })}
            </details>
        </div>
    </Section>;
}

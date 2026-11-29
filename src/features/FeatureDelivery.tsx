import { useEffect, useState } from 'react';
import type { Feature, FeatureManifest } from '../contracts/features';
import { officeUrl, type OfficeSnapshot } from '../shared';
import { Button, mutedCopy, SectionTitle, summary, TextLink } from '../ui';
import { LoadingState } from '../ui/LoadingState';
import type { SendFeatureAction } from './FeatureWorkspace';

interface DeliveryProps {
    feature: Feature;
    snapshot: OfficeSnapshot;
    disabled: boolean;
    send: SendFeatureAction;
}

export function FeatureDelivery(props: DeliveryProps) {
    const { feature, snapshot } = props;
    const plan = feature.plans.at(-1);
    if (feature.phase === 'approval' && feature.manifest && plan) {
        return <ApprovalPreview key={[feature.id, feature.revision, plan.digest].join(':')} {...props} planDigest={plan.digest}/>;
    }
    return <TicketPreview feature={feature} snapshot={snapshot}/>;
}

function ApprovalPreview({ feature, snapshot, disabled, send, planDigest }: DeliveryProps & { planDigest: string }) {
    const { id, projectId, revision } = feature;
    const [preview, setPreview] = useState<{ manifest: FeatureManifest; digest: string }>();
    const [error, setError] = useState('');
    const [attempt, setAttempt] = useState(0);

    // The live snapshot is redacted. Bind approval to the same exact bytes shown in this preview.
    useEffect(() => {
        const controller = new AbortController();
        async function loadPreview() {
            try {
                const response = await fetch(officeUrl('/api/features/' + encodeURIComponent(id), projectId), { signal: controller.signal });
                if (!response.ok) throw new Error('Could not load the exact ticket preview.');
                const record: Feature = await response.json();
                if (record.id !== id || record.projectId !== projectId || record.revision !== revision || record.phase !== 'approval' ||
                    record.plans.at(-1)?.digest !== planDigest || !record.manifest) {
                    throw new Error('The approval changed. Reload the current ticket preview.');
                }
                const bytes = new TextEncoder().encode(JSON.stringify(record.manifest));
                const hash = await crypto.subtle.digest('SHA-256', bytes);
                const digest = Array.from(new Uint8Array(hash), value => value.toString(16).padStart(2, '0')).join('');
                if (!controller.signal.aborted) setPreview({ manifest: record.manifest, digest });
            } catch (error) {
                if (!controller.signal.aborted) setError(error instanceof Error ? error.message : String(error));
            }
        }
        void loadPreview();
        return () => controller.abort();
    }, [id, projectId, revision, planDigest, attempt]);

    if (error) return <div className="space-y-3">
        <p role="alert" className="text-tag-blocked-ink">{error}</p>
        <Button onClick={() => { setError(''); setAttempt(value => value + 1); }}>Reload ticket preview</Button>
    </div>;
    if (!preview) return <LoadingState>Loading exact ticket preview…</LoadingState>;
    return <>
        <TicketPreview feature={{ ...feature, manifest: preview.manifest }} snapshot={snapshot}/>
        <Button variant="primary" disabled={disabled || feature.paused}
            onClick={() => void send('approve', { planDigest, manifestDigest: preview.digest })}>
            Approve &amp; start delivery
        </Button>
    </>;
}

function TicketPreview({ feature, snapshot }: Pick<DeliveryProps, 'feature' | 'snapshot'>) {
    const items = feature.manifest?.items || [];
    return <section className="space-y-3">
        <SectionTitle>Ordered ticket preview</SectionTitle>
        {items.length ? <>
            <p className={mutedCopy}>Approval includes the exact changes below.</p>
            <ol className="list-decimal space-y-4 pl-5">
                {items.map(item => {
                    const publication = feature.publication.find(entry => entry.id === item.id);
                    const approval = feature.approvals.find(entry => entry.id === (publication?.startedApprovalId || publication?.approvalId));
                    const job = snapshot?.coordination?.jobs?.find(entry => entry.id === publication?.ownerId);
                    const ticket = snapshot?.tickets.find(entry => entry.key === publication?.key);
                    const progress = job ? job.stage + ' · ' + job.status : ticket?.pilot ? ticket.stage
                        : publication?.startedApprovalId ? 'Delivery started' : publication?.verified ? 'Publication verified' : 'Awaiting publication';
                    const blocker = job?.detail || ticket?.blocker;
                    const predecessor = items.find(entry => entry.id === item.predecessor);
                    return <li className="space-y-2" key={item.id}>
                        <h4 className="font-bold">{item.title}</h4>
                        <p className={mutedCopy}>{publication?.url
                            ? <TextLink href={publication.url} target="_blank" rel="noreferrer">{publication.key}</TextLink>
                            : item.key || 'New ticket'} · {progress}</p>
                        {approval && <p>Approved feature revision {approval.featureRevision}{publication?.startedApprovalId ? ' · retained for started work' : ''}</p>}
                        {job?.prUrl && <TextLink href={job.prUrl} target="_blank" rel="noreferrer">Pull request #{job.pr}</TextLink>}
                        {blocker && <p>{blocker}</p>}
                        <ul className="list-disc space-y-1 pl-5">{item.criteria.map(criterion => <li key={criterion}>{criterion}</li>)}</ul>
                        {predecessor && <p>Starts after verified completion of {predecessor.title}.</p>}
                        {job?.steps.filter(step => ['review', 'validate', 'ci'].includes(step.stage)).slice(-3).map((step, index) =>
                            <p key={index}>{step.stage}: {step.result.outcome} · {step.result.summary}</p>)}
                        <details>
                            <summary className={summary}>Exact provider changes</summary>
                            <pre className="whitespace-pre-wrap wrap-anywhere text-11">{JSON.stringify(item.operations, null, 2)}</pre>
                        </details>
                    </li>;
                })}
            </ol>
        </> : <p className={mutedCopy}>The technical plan will propose the ticket breakdown.</p>}
    </section>;
}

import { lazy, Suspense, type ReactNode } from 'react';
import type { Feature } from '../contracts/features';
import { DrawerTopic } from '../office/drawer/DrawerTopic';
import { officeUrl, type OfficeSnapshot } from '../shared';
import { Button, mutedCopy, SectionTitle, Tag, TextLink } from '../ui';
import { LoadingState } from '../ui/LoadingState';
import { FeatureDelivery } from './FeatureDelivery';
import type { SendFeatureAction } from './FeatureWorkspace';

const views = ['Brief', 'Plan', 'Review'] as const;
const MarkdownBody = lazy(async () => ({ default: (await import('../knowledge/content/MarkdownBody')).MarkdownBody }));

export function FeatureDocuments({ feature, snapshot, roundPending, disabled, send, feedback }: {
    feature: Feature;
    snapshot: OfficeSnapshot;
    roundPending: boolean;
    disabled: boolean;
    send: SendFeatureAction;
    feedback: ReactNode;
}) {
    const brief = feature.briefs.at(-1);
    const plan = feature.plans.at(-1);
    const { review } = feature;
    const privateDraft = feature.progression === 'private-draft';
    const documents = { Brief: brief, Plan: plan, Review: feature.reviewDocuments?.at(-1) };
    return <>
        {views.map(view => {
            if (privateDraft && view === 'Review') return null;
            const doc = documents[view];
            const approval = doc && feature.approvals.find(item => item.featureRevision === feature.revision &&
                (view === 'Brief' ? item.briefDigest : item.planDigest) === doc.digest);
            const state = privateDraft && view === 'Plan' ? (doc?.revision === feature.revision ? 'Private draft' : 'Previous private draft') : approval
                ? 'Accepted · ' + (approval.authority?.kind === 'policy' || approval.approver === 'policy' ? 'Project policy' : 'Joe')
                : view === 'Plan' && review?.status === 'complete' && review.acceptedDigest === doc?.digest ? 'Reviewed' : 'Draft';
            return <DrawerTopic key={view} title={view}>
                <div className="space-y-section-gap text-13 leading-body">
                    {view === 'Review' && <section className="space-y-2">
                        <SectionTitle>Independent plan review</SectionTitle>
                        <p className={mutedCopy}>{review ? review.status + ' · ' + review.stage : 'Alex’s plan will enter independent review when it is ready.'}</p>
                        {review?.researchDigest && <p className={mutedCopy}>Research accepted. Review revision {review.revision}.</p>}
                    </section>}
                    {doc ? <section className="space-y-3" aria-label={view + ' document'}>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <Tag>{state}</Tag>
                            <TextLink href={officeUrl('/api/features/' + encodeURIComponent(feature.id) + '/artifacts/' + encodeURIComponent(doc.id), feature.projectId)}
                                target="_blank" rel="noreferrer">Open complete {view.toLowerCase()}</TextLink>
                        </div>
                        <article className="min-w-0 [&>div>:first-child]:mt-0 [&>div>:last-child]:mb-0">
                            <Suspense fallback={<LoadingState>Loading document…</LoadingState>}>
                                <MarkdownBody text={doc.markdown} sourceHtml="text"/>
                            </Suspense>
                        </article>
                    </section> : view !== 'Review' && <p className={mutedCopy}>{view} will appear after the team finishes this phase.</p>}
                    {!privateDraft && view === 'Brief' && brief && feature.status === 'waiting' && feature.phase === 'discovery' && !roundPending &&
                        <Button variant="primary" disabled={disabled || feature.paused}
                            onClick={() => void send('create-plan', { briefDigest: brief.digest })}>Confirm brief &amp; create plan</Button>}
                    {feedback}
                </div>
            </DrawerTopic>;
        })}
        {!privateDraft && <DrawerTopic title="Delivery">
            <div className="space-y-section-gap text-13 leading-body">
                <FeatureDelivery feature={feature} snapshot={snapshot} disabled={disabled} send={send}/>
                {feedback}
            </div>
        </DrawerTopic>}
    </>;
}

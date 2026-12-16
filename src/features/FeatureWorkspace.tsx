import { useEffect, useRef, useState } from 'react';
import type { Feature } from '../contracts/features';
import { DrawerTopic } from '../office/drawer/DrawerTopic';
import { officeUrl, type OfficeSnapshot } from '../shared';
import { Button, mutedCopy } from '../ui';
import { LoadingState } from '../ui/LoadingState';
import { PanelHeader } from '../ui/PanelHeader';
import { FileText } from '../ui/icons';
import { FeatureConversation } from './FeatureConversation';
import { FeatureDocuments } from './FeatureDocuments';
import { LinkedFeatures } from './LinkedFeatures';
import { pendingRounds, roundAuthor } from './questions/pending-round';

const phases = ['discovery', 'plan', 'review', 'approval', 'delivery', 'complete'] as const;
export type SendFeatureAction = (action: string, values?: Record<string, unknown>) => Promise<boolean>;

interface FeatureWorkspaceProps {
    snapshot: OfficeSnapshot;
    onOpen: (project: string, id: string) => void;
}

export function FeatureWorkspace({ id, snapshot, onOpen }: FeatureWorkspaceProps & { id: string }) {
    const saved = snapshot.features?.find(record => record.id === id);
    if (!saved) return <p className={mutedCopy}>This feature is no longer available in this project.</p>;
    return <FeatureOverview saved={saved} snapshot={snapshot} onOpen={onOpen}/>;
}

function FeatureOverview({ snapshot, saved, onOpen }: FeatureWorkspaceProps & { saved: Feature }) {
    const [feature, setFeature] = useState(saved);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const inFlight = useRef(false);
    const readOnly = snapshot.mode === 'demo';
    useEffect(() => setFeature(saved), [saved]);

    const send: SendFeatureAction = async (action, values) => {
        if (inFlight.current || readOnly) return false;
        inFlight.current = true;
        setBusy(true);
        setError('');
        try {
            const response = await fetch(officeUrl('/api/features/' + encodeURIComponent(feature.id), feature.projectId), {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action, requestId: crypto.randomUUID(), expectedRevision: feature.revision, ...values }),
            });
            const body = await response.json();
            if (!response.ok) throw new Error(body.error || 'Feature operation failed');
            setFeature(current => current.revision > body.revision ? current : body);
            return true;
        } catch (error) {
            setError(error instanceof Error ? error.message : String(error));
            return false;
        } finally {
            inFlight.current = false;
            setBusy(false);
        }
    };

    const round = pendingRounds(feature)[0];
    const recovery = round && roundAuthor(round) === 'harness' ? round : undefined;
    const recoveryDetail = recovery?.questions.some(({ question }) =>
        question === feature.detail || question.startsWith(feature.detail + ' '));
    const disabled = busy || readOnly;
    const feedback = <>
        {busy && <LoadingState>Saving feature progress…</LoadingState>}
        {error && <p role="alert" className="mt-3 text-tag-blocked-ink">{error}</p>}
    </>;

    return <div className="min-w-0 space-y-section-gap text-13 leading-body">
        <div>
            <PanelHeader icon={<FileText size={26}/>}>{feature.title}</PanelHeader>
            <ol aria-label="Feature progress" className="mb-3 flex flex-wrap gap-x-3 gap-y-1 text-12 capitalize text-muted">
                {(feature.progression === 'private-draft' ? phases.slice(0, 2) : phases).map(phase => <li className="aria-[current=step]:border-b aria-[current=step]:font-bold aria-[current=step]:text-ink"
                    key={phase} aria-current={feature.phase === phase ? 'step' : undefined}>{phase}</li>)}
            </ol>
            <p role="status">{recoveryDetail ? 'A recovery decision is waiting in Conversation.' : feature.detail}</p>
            <div className="mt-3 flex flex-wrap gap-2">
                <Button disabled={disabled} onClick={() => void send(feature.paused ? 'resume' : 'pause')}>
                    {feature.paused ? 'Resume feature' : 'Pause feature'}
                </Button>
                {feature.status === 'blocked' && <Button disabled={disabled} onClick={() => void send('reconcile')}>
                    Reconcile saved progress
                </Button>}
            </div>
            {feedback}
        </div>
        <nav aria-label="Feature topics">
            <FeatureDocuments feature={feature} snapshot={snapshot} roundPending={!!round} disabled={disabled} send={send} feedback={feedback}/>
        </nav>
        <nav aria-label="Feature discussion and links">
            <DrawerTopic title="Conversation" detail={round ? (round === recovery ? 'Recovery decision' : 'Question waiting') : undefined}>
                <FeatureConversation feature={feature} round={round} disabled={disabled} send={send}/>
                {feedback}
            </DrawerTopic>
            <DrawerTopic title="Linked features" detail={feature.links?.length || undefined}>
                <LinkedFeatures feature={feature} projects={snapshot.projects} disabled={disabled} send={send} onOpen={onOpen}/>
                {feedback}
            </DrawerTopic>
        </nav>
    </div>;
}

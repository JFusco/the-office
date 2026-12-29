import { withoutIdentifiers } from '../office/without-identifiers';
import type { HumanAction, OfficeSnapshot } from '../shared';
import { Notice, summary } from '../ui';

/** The project selector may change before the health panel finishes loading its account probes. */
export function providerRecord(snapshot: Pick<OfficeSnapshot, 'project' | 'outbox'>) {
    const project = snapshot.project;
    if (!project) return;
    return snapshot.outbox?.find(item => item.id === project.provider &&
        item.observation?.provider === project.provider && item.observation.project === project.id &&
        item.observation.repository === project.repository);
}

export function providerNotice(snapshot: Pick<OfficeSnapshot, 'project' | 'outbox'>) {
    const record = providerRecord(snapshot);
    return record?.status !== 'resolved' ? record : undefined;
}

/** Keep operational evidence behind a disclosure. The message and action are shared with the Outbox. */
export function ProviderObservation({ item }: { item: HumanAction }) {
    const [detail, ...diagnostic] = withoutIdentifiers(item.detail).split('\n');
    return <Notice className="flex-col items-start" data-provider-observation={item.observation?.state}>
        <strong>{item.title}</strong>
        <p>{detail}</p>
        <p>{item.nextAction}</p>
        {diagnostic.length > 0 && <details><summary className={summary}>Check details</summary>
            <p className="whitespace-pre-wrap wrap-anywhere">{diagnostic.join('\n')}</p>
        </details>}
    </Notice>;
}

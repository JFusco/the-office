import type { BrainDelivery, LearningSignals } from '../contracts/knowledge';

const deliveryLabels: Record<BrainDelivery | 'unrecorded', string> = {
    supplied: 'Notes supplied', partial: 'Partial results', skipped: 'Search skipped',
    'no-match': 'No matching notes', unavailable: 'Brain unavailable',
    omitted: 'Omitted for space', unrecorded: 'Status unrecorded',
};

export function BrainDeliveryLine({ record }: { record: { brainDelivery?: BrainDelivery; brainOmitted?: number } }) {
    return <p className="my-3 text-12 leading-relaxed text-muted">
        External Brain · {deliveryLabels[record.brainDelivery ?? 'unrecorded']}
        {record.brainDelivery === 'partial' && ' · Some notes could not be verified.'}
        {!!record.brainOmitted && ` · ${record.brainOmitted} notes left out for space`}
    </p>;
}

/** Check counts describe operations. They have a different denominator from assignments and citations. */
export function LearningEvidence({ signals }: { signals: LearningSignals }) {
    const { checks, brain, repeatedStops, frequentOmissions, unanswered, awaitingSupport } = signals;
    return <div className="mt-5 grid gap-4 border-t border-section-rule pt-4 text-12 leading-relaxed">
        <div>
            <h4 className="font-heading text-15">Independent checks</h4>
            <p className="mt-1 text-muted">These checks compare specific actions with retained evidence. A citation alone cannot confirm an action.</p>
            <dl className="mt-3 grid grid-cols-3 gap-3 max-compact:grid-cols-1">
                {([['Confirmed', checks.confirmed], ['Contradicted', checks.contradicted], ['Inconclusive', checks.unknown]] as const)
                    .map(([label, count]) => <div className="flex flex-wrap items-baseline justify-between gap-2 rounded-7 bg-paper px-3 py-2" key={label}>
                        <dt>{label}</dt><dd className="font-heading text-18">{count}</dd>
                    </div>)}
            </dl>
        </div>
        <div>
            <h4 className="font-heading text-15">External Brain at dispatch</h4>
            <dl className="mt-2 grid grid-cols-2 gap-x-6 max-compact:grid-cols-1">
                {(Object.keys(deliveryLabels) as (keyof typeof deliveryLabels)[]).filter(k => k !== 'unrecorded' || brain[k])
                    .map(k => <div className="flex justify-between gap-2 border-b border-section-rule py-1.5" key={k}>
                        <dt>{deliveryLabels[k]}</dt><dd className="font-emphasis">{brain[k] ?? 0}</dd>
                    </div>)}
            </dl>
            {!!brain.unrecorded && <p className="mt-2 text-muted">Older assignments may have no recorded Brain status.</p>}
        </div>
        <details>
            <summary className="cursor-pointer font-emphasis">Gaps and follow-up</summary>
            <ul className="mt-2 grid gap-1 text-muted">
                <li>Repeated stops after guidance · {repeatedStops}</li>
                <li>Methods awaiting a second repository · {awaitingSupport}</li>
                <li>Lookups with no matching technical note · {unanswered}</li>
                <li>Technical notes left out for space · {signals.omittedNotes ?? 'Unrecorded'}</li>
                {!frequentOmissions.length && <li>No lesson was repeatedly omitted for space.</li>}
                {frequentOmissions.map(({ lesson, count, title }) =>
                    <li key={lesson.scope + lesson.id + lesson.revision} className="wrap-anywhere">
                        Omitted {count} times · {title || (lesson.scope === 'office' ? 'Office lesson' : 'Project lesson')} · revision {lesson.revision}
                    </li>)}
            </ul>
        </details>
    </div>;
}

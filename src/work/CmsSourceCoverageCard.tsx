import { officeTime } from '../contracts/office-time';
import type { CmsSourceCoverageView } from '../contracts/cms-source-coverage';
import { Card, Tag, TextLink, summary } from '../ui';

export function CmsSourceCoverageCard({ report }: { report?: CmsSourceCoverageView }) {
    if (!report) return null;
    return <Card as="article">
        <h4 className="text-11 leading-relaxed font-semibold">Reported coverage gap</h4>
        <Tag className="self-start" tone="waiting">Unverified · Unassigned</Tag>
        <p className="leading-body">Weekly maintenance reported zero release entries at the registered source.</p>
        <TextLink href={report.source.url} target="_blank" rel="noreferrer">{report.source.label} ↗</TextLink>
        <p className="leading-body">Verify the gap with independently authenticated raw captures of the registered index and the comparison page. Reproduce it with the pinned extractor, then verify the exact source’s existing issue and current assignment.</p>
        <details>
            <summary className={summary}>Contributing weekly reviews ({report.contributions.length})</summary>
            <ul className="flex flex-col gap-2">
                {report.contributions.map(({ runId, observedAt }) => <li key={runId} className="break-all">
                    <time dateTime={observedAt}>{officeTime(observedAt, 'second')}</time>
                    <span className="block">{runId}</span>
                </li>)}
            </ul>
        </details>
    </Card>;
}

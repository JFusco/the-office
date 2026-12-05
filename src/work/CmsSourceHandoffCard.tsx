import { officeTime } from '../contracts/office-time';
import { CMS_COVERAGE_SOURCE, type CmsSourceHandoffView } from '../contracts/cms-source-coverage';
import { Card, TextLink, summary } from '../ui';

export function CmsSourceHandoffCard({ handoff }: { handoff?: CmsSourceHandoffView }) {
    if (!handoff) return null;
    return <Card as="article">
        <h4 className="text-11 leading-relaxed font-semibold">Verified source coverage gap</h4>
        <TextLink href={CMS_COVERAGE_SOURCE.url} target="_blank" rel="noreferrer">{CMS_COVERAGE_SOURCE.label}</TextLink>
        <TextLink href={handoff.issue.url} target="_blank" rel="noreferrer">Source repair issue #{handoff.issue.number}</TextLink>
        <p className="leading-body">
            GitHub listed {handoff.assignee} as the assignee on{' '}
            <time dateTime={handoff.verifiedAt}>{officeTime(handoff.verifiedAt, 'second')}</time>.
        </p>
        <details>
            <summary className={summary}>Verified observations ({handoff.observedAt.length})</summary>
            <ul>
                {handoff.observedAt.map((at, index) => <li key={`${at}:${index}`}>
                    <time dateTime={at}>{officeTime(at)}</time>
                </li>)}
            </ul>
        </details>
    </Card>;
}

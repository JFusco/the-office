import type { MaintenanceRun } from '../shared';
import { officeTime } from '../contracts/office-time';
import { Card, TextLink, summary } from '../ui';

export function FollowUpOperations({ runs, repository }: { runs: MaintenanceRun[]; repository?: string }) {
    const checked = runs.filter(run => run.followUpReadback && ['blocked', 'interrupted'].includes(run.status));
    if (!checked.length) return null;
    const prefix = `https://github.com/${repository}/issues/`;
    return <Card as="article">
        <h4 className="text-11 leading-relaxed font-semibold">Changes from unfinished follow-ups</h4>
        {checked.reverse().map(run => {
            const check = run.followUpReadback!;
            return <details key={run.id}>
                <summary className={summary}>Follow-up from {officeTime(run.startedAt, 'second')}</summary>
                <p className="leading-body">{check.summary}</p>
                <ul className="flex flex-col gap-2">
                    {check.receipts.map(receipt => <li key={receipt.id}>
                        {repository && receipt.target.startsWith(prefix) && /^[1-9]\d*(?:#issuecomment-[1-9]\d*)?$/.test(receipt.target.slice(prefix.length))
                            ? <TextLink href={receipt.target} target="_blank" rel="noreferrer">{receipt.action} ↗</TextLink>
                            : receipt.action}
                        <span className="block">{receipt.detail}</span>
                    </li>)}
                </ul>
                <small>Checked {officeTime(check.checkedAt, 'second')}</small>
            </details>;
        })}
    </Card>;
}

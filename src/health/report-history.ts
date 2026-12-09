import type { ITFollowUp, ITReport } from '../shared';

/** The latest reports, newest first; a follow-up appears once, under the newest report that carries it. */
export function reportHistory(reports: ITReport[], count = 4): { report: ITReport; followUps: ITFollowUp[] }[] {
    const shown = new Set<string>();
    return reports.slice(-count).reverse().map(report => ({ report, followUps: report.followUps.filter(followUp => {
        if (shown.has(followUp.id)) return false;
        shown.add(followUp.id);
        return true;
    }) }));
}

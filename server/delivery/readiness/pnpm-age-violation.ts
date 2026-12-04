import { sanitize } from '../../office/security';
import { stripVTControlCharacters } from 'node:util';
import semver from 'semver';
import type { PackageAgeFailure } from '../../../src/contracts/failed-check-diagnosis';

const instant = '(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(?:\\.\\d{1,9})?Z)';
const logged = new RegExp(`^${instant} (.*)$`);
const packageId = '((?:@[a-z0-9][a-z0-9._-]*/)?[a-z0-9][a-z0-9._-]*@\\d+\\.\\d+\\.\\d+(?:-[0-9A-Za-z.-]+)?(?:\\+[0-9A-Za-z.-]+)?)';
const packageRow = new RegExp(`^  ${packageId} was published at ${instant}, within the minimumReleaseAge cutoff \\(${instant}\\)$`);
const violation = '[ERR_PNPM_MINIMUM_RELEASE_AGE_VIOLATION]';
const install = '##[group]Run pnpm install --frozen-lockfile';

function milliseconds(text: string): number {
    const value = Date.parse(text);
    // Date.parse normalizes some invalid calendar dates. Compare the canonical date and clock fields.
    return Number.isFinite(value) && new Date(value).toISOString().slice(0, 19) === text.slice(0, 19) ? value : NaN;
}

export type InstallStep = { number: number; started_at: string; completed_at: string };
export type TimedAgeViolation = Omit<PackageAgeFailure, 'eligibleAt'> & { reportedAt: number };

export function installStepContains(step: InstallStep, at: number) {
    const start = milliseconds(step.started_at), end = milliseconds(step.completed_at);
    // The job metadata is second-granular, so the completion second includes its subsecond log lines.
    return start <= at && at < end + (step.completed_at.includes('.') ? 1 : 1000);
}

/** A single too-recent frozen-lockfile entry in the failed install step's own output. */
export function readPnpmAgeViolation(log: string, step: InstallStep): TimedAgeViolation | undefined {
    const rows = stripVTControlCharacters(log).split(/\r?\n/).map(line => line.match(logged));
    const starts = rows.flatMap((row, index) => row?.[2] === install && installStepContains(step, milliseconds(row[1])) ? [index] : []);
    if (starts.length !== 1) return;
    const output = rows.slice(starts[0] + 1);
    const end = output.findIndex(row => row?.[2].startsWith('##[group]Run '));
    const stepRows = end === -1 ? output : output.slice(0, end);
    const hits = stepRows.flatMap((row, index) => row?.[2].includes(violation) && installStepContains(step, milliseconds(row[1])) ? [index] : []);
    if (hits.length !== 1) return;
    const header = stepRows[hits[0]]!, detail = stepRows[hits[0] + 1];
    if (header[2] !== `${violation} 1 lockfile entries failed verification:` || !detail) return;
    const reportedAt = milliseconds(header[1]), detailAt = milliseconds(detail[1]);
    if (stepRows.slice(hits[0] + 2).some(row => row && installStepContains(step, milliseconds(row[1])) &&
        /^  (?:\S+@\S+|\.\.\.)/.test(row[2]))) return;
    const match = detail[2].match(packageRow);
    if (!match || sanitize(match[1]) !== match[1] || match[1].length > 214 || !installStepContains(step, detailAt) || detailAt < reportedAt) return;
    const [, packageVersion, published, cutoff] = match;
    if (!semver.valid(packageVersion.slice(packageVersion.lastIndexOf('@') + 1))) return;
    const publishedAt = milliseconds(published), cutoffAt = milliseconds(cutoff);
    if (!(cutoffAt < publishedAt && publishedAt <= reportedAt)) return;
    return { packageVersion, publishedAt: new Date(publishedAt).toISOString(), cutoffAt: new Date(cutoffAt).toISOString(), reportedAt };
}

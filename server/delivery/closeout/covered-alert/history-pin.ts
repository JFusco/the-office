import { isDeepStrictEqual } from 'node:util';
import type { DependabotAlertIssue } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { readRepo } from '../../intake/dependabot/qualify';
import { isSha, type Execute } from '../../publication/original-git';
import { HistoryRefusal } from './history-budget';

export function historyProject({ id, repository, target, repo }: Pick<Store['project'], 'id' | 'repository' | 'target' | 'repo'>) {
    if (!/^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?\/[a-z\d_.-]{1,100}$/i.test(repository) ||
        ['.', '..', '.git'].includes(repository.split('/')[1].toLowerCase()) ||
        !target || /[\x00-\x20\x7f~^:?*\[\\]/.test(target) || target.includes('..') ||
        target === '@' || target.includes('@{') || target.endsWith('.') || target.split('/').some(part => !part || part.startsWith('.') || part.endsWith('.lock')))
        throw new HistoryRefusal('The configured repository or target ref is invalid.');
    return { id, repository, target, repo };
}

export const historyOid = (value: unknown): value is string => isSha(value) && !/^0+$/.test(value);

export function trackingIdentity(record: DependabotAlertIssue) {
    return { id: record.id, issue: record.issue, alert: record.alert, package: record.package };
}

export async function readFixedAlert(store: Store, execute: Execute, record: DependabotAlertIssue) {
    const alert = await readRepo(store, execute, 'dependabot/alerts/' + record.alert);
    const { dependency, security_advisory: advisory, security_vulnerability: vulnerability } = alert ?? {};
    const manifest = dependency?.manifest_path;
    if (
        alert?.number !== record.alert ||
        alert.html_url !== 'https://github.com/' + store.project.repository + '/security/dependabot/' + record.alert ||
        alert.state !== 'fixed' || typeof alert.fixed_at !== 'string' ||
        !Number.isFinite(Date.parse(alert.fixed_at)) || Date.parse(alert.fixed_at) > store.clock.now().getTime() ||
        alert.dismissed_at || alert.auto_dismissed_at ||
        dependency?.package?.name !== record.package || dependency.package.ecosystem !== 'npm' ||
        vulnerability?.package?.name !== record.package || vulnerability.package.ecosystem !== 'npm' ||
        typeof advisory?.ghsa_id !== 'string' || !advisory.ghsa_id || advisory.withdrawn_at ||
        typeof vulnerability.vulnerable_version_range !== 'string' || !vulnerability.vulnerable_version_range ||
        typeof dependency.version_requirement !== 'string' || !dependency.version_requirement ||
        typeof manifest !== 'string' || !/^(?:[a-zA-Z0-9_.-]+\/)*pnpm-lock\.yaml$/.test(manifest) ||
        manifest.split('/').some((part) => part === '.' || part === '..')
    ) throw new HistoryRefusal('The exact dependency alert has no current fixed reading.');
    return {
        manifest: manifest as string, advisory: advisory.ghsa_id as string, range: vulnerability.vulnerable_version_range as string,
        requirement: dependency.version_requirement as string, fixedAt: alert.fixed_at as string,
    };
}

async function targetOid(store: Store, execute: Execute, target: string) {
    const { ref, object } = (await readRepo(store, execute, 'git/ref/heads/' + encodeURIComponent(target))) ?? {};
    if (ref !== 'refs/heads/' + target || object?.type !== 'commit' || !historyOid(object.sha)) throw new HistoryRefusal('Missing current target commit.');
    return object.sha;
}

export type HistoryPin = Awaited<ReturnType<typeof pinHistory>>;

export async function pinHistory(store: Store, execute: Execute, record: DependabotAlertIssue) {
    const project = historyProject(store.project), tracking = trackingIdentity(record);
    const episode = await readFixedAlert(store, execute, record);
    const oid = await targetOid(store, execute, project.target);
    return { project, tracking, episode, oid };
}

export function assertHistoryIdentity(store: Store, record: DependabotAlertIssue, pin: HistoryPin) {
    if (!isDeepStrictEqual(pin.project, historyProject(store.project)) || !isDeepStrictEqual(pin.tracking, trackingIdentity(record)))
        throw new HistoryRefusal('The configured project or tracked alert changed.');
}

export async function compareHistoryTarget(store: Store, execute: Execute, pin: HistoryPin) {
    if (!isDeepStrictEqual(pin.project, historyProject(store.project)) || await targetOid(store, execute, pin.project.target) !== pin.oid)
        throw new HistoryRefusal('The live target changed during the observation.');
}

export async function compareFixedAlert(store: Store, execute: Execute, record: DependabotAlertIssue, pin: HistoryPin) {
    assertHistoryIdentity(store, record, pin);
    if (!isDeepStrictEqual(pin.episode, await readFixedAlert(store, execute, record)))
        throw new HistoryRefusal('The fixed observation changed during history verification.');
}

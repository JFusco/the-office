/**
 * FROZEN test-only pre-migration reader. Do not edit.
 *
 * Provenance: verbatim copy of server/time/jira-time.ts at commit
 * 8e3a56aec7109f143b07345a3b17381a773c8561 (blob c69b3426607ccc8da9f72b5834f7472894167366),
 * taken before the Jira worklog Effects migration. Only import paths are rewritten.
 * It stands in for the previous build's publish/reconcile/requeue logic in rollback tests; it does
 * not identify the deployed rollback binary.
 */
import { twgProfile } from '../../server/jira-azure/twg-connection';
import type { TimeEntry, TimePublication } from '../../src/shared';
import type { TimeLedgerState } from '../../src/contracts/timing';
import { publishableEntry } from '../../server/time/publishable';
import type { Store } from '../../server/store/store';
import { command } from '../../server/workers/process';
import { jiraBinding } from '../../server/office/project-bindings';
import { captureTime } from '../../server/time/time-accounting';
import { easternDay, easternInstant } from '../../server/office/clock';
const label = 'Office agent effort';
const propertyKey = 'officeEntryId';
const locks = new Set<string>();
const envelope = (raw: string): any => {
    const result = JSON.parse(raw);
    if (result.error || result.ok === false)
        throw new Error('Jira worklog transport did not confirm success');
    return result;
};
const data = (raw: string): any => envelope(raw).data;
const localId = (value: string) => value.split('/').at(-1)!;
/** One selected TWG connection, complete pagination and property read-back. */
export class JiraWorklogs {
    constructor(private execute: typeof command, private site: string, public connection = `twg:${site}`, private profile: string[] = []) {
        if (connection !== `twg:${site}`)
            throw new Error('Unverified Jira worklog connection');
    }
    private async call(action: string, args: string[], write = false, whole = false): Promise<any> {
        const result = envelope(await this.execute('twg', ['jira', 'workitem', 'worklog', action, ...args, '--site', this.site, ...this.profile, '-o', 'json', '--output-summary', 'none'], { timeout: 60000, readOnly: !write }));
        return whole ? result : result.data;
    }
    async get(key: string, id: string): Promise<any> { const result = await this.call('get', ['--issue-id', key, '--id', id, '--expand', 'properties']); return result?.worklog || result; }
    async list(key: string): Promise<any[]> {
        const logs: any[] = [];
        let after = '';
        do {
            const result = await this.call('query', ['--issue-id', key, '--first', '100', '--expand', 'properties', ...(after ? ['--after', after] : [])], false, true);
            // TWG v2 returns the page as a bare array with pageInfo beside it; older output nests both.
            const page = Array.isArray(result?.data) ? { nodes: result.data, pageInfo: result.pageInfo } : result?.data?.worklogs || result?.data;
            const nodes = Array.isArray(page?.nodes) ? page.nodes : Array.isArray(page?.edges) ? page.edges.map((edge: any) => edge.node) : Array.isArray(page?.items) ? page.items : null;
            if (!nodes || typeof page.pageInfo?.hasNextPage !== 'boolean')
                throw new Error('Jira worklog pagination coverage is unverified');
            for (const node of nodes) {
                if (!node?.id)
                    throw new Error('Jira worklog identity missing');
                const log = Array.isArray(node.properties) ? node : await this.get(key, node.id);
                if (!Array.isArray(log.properties))
                    throw new Error('Jira worklog property expansion is unavailable');
                logs.push(log);
            }
            const cursor = page.pageInfo.endCursor ?? page.pageInfo.nextCursor;
            if (page.pageInfo.hasNextPage && (!cursor || cursor === after))
                throw new Error('Jira worklog pagination did not advance');
            after = page.pageInfo.hasNextPage ? cursor : '';
        } while (after);
        return logs;
    }
    async save(publication: TimePublication): Promise<any> {
        const payload = publication.payload as {
            started: string;
            property: string;
            text: string;
        };
        const args = ['--issue-id', publication.key, '--time-spent-seconds', String(publication.intendedValue), '--started', payload.started, '--comment', payload.text, '--comment-format', 'plain', '--properties-json', JSON.stringify([{ key: propertyKey, value: payload.property }]), '--adjust-estimate', 'leave', '--notify-users', 'false', '--expand', 'properties'];
        if (publication.worklogId)
            args.push('--id', publication.worklogId);
        const result = await this.call(publication.worklogId ? 'update' : 'add', args, true);
        return result?.worklog || result;
    }
}
export async function publishJiraTime(store: Store, execute: typeof command, reconcileKey?: string): Promise<void> {
    const ledger = store.state.coordination?.time;
    if (reconcileKey && ledger && requeueNeverSent(store, ledger, reconcileKey))
        return;
    if (!ledger?.enabled || ledger.jiraEnabled === false || !ledger.jiraActivatedAt || !ledger.jiraConnection)
        return;
    if (!reconcileKey)
        captureTime(store);
    const entry = reconcileKey ? ledger.entries.find(entry => entry.key === reconcileKey && entry.status === 'uncertain') : publishableEntry(ledger, store.project.provider, entry => entry.date < easternDay(store.clock.now()) && entry.date >= easternDay(new Date(ledger.jiraActivatedAt!)));
    if (!entry)
        return;
    const lock = `${store.project.id}:${entry.key}`;
    if (locks.has(lock))
        return;
    locks.add(lock);
    let publication: TimePublication | undefined;
    try {
        const jira = jiraBinding(store.project);
        const identity = data(await execute('twg', ['whoami', ...twgProfile(jira), '-o', 'json', '--output-summary', 'none'], { readOnly: true, timeout: 60000 }));
        if (identity?.accountId !== jira.account)
            throw new Error('Jira worklog author is not the configured Office account');
        const adapter = new JiraWorklogs(execute, jira.site, ledger.jiraConnection, twgProfile(jira)), marker = `${store.project.id}:${entry.id}`;
        const logs = await adapter.list(entry.key), identified = logs.filter(log => log.properties.some((property: any) => property.key === propertyKey && property.value === marker));
        if (identified.length > 1)
            throw new Error('Multiple Jira worklogs have the Office identity');
        if (reconcileKey) {
            publication = ledger.publications?.find(publication => publication.provider === 'jira' && publication.key === entry.key && publication.status === 'uncertain');
            if (!publication || identified.length !== 1 || !matches(identified[0], publication))
                throw new Error('Uncertain Jira submission has no unique exact read-back; it cannot be resent');
        }
        else {
            const prior = ledger.publications?.filter(publication => publication.provider === 'jira' && publication.covered.some(covered => covered.id === entry.id) && publication.status === 'verified').at(-1);
            if (entry.worklogId && (!identified[0] || localId(identified[0].id) !== localId(entry.worklogId)))
                throw new Error('Previously identified Jira worklog is missing; never recreate it');
            if (identified[0] && (!prior || !matches(identified[0], prior)))
                throw new Error('Jira worklog changed externally; preserve the human edit');
            const started = easternInstant(entry.date, 12).toISOString().replace('Z', '+0000');
            publication = { id: crypto.randomUUID(), provider: 'jira', projectId: store.project.id, key: entry.key, status: 'prepared', itemId: entry.id, fieldId: '', worklogId: entry.worklogId || '', baseline: null, previousValue: prior?.intendedValue ?? null, intendedValue: entry.seconds, covered: [{ id: entry.id, revision: entry.revision || 1, seconds: entry.seconds }], payload: { started, author: jira.account, property: marker, text: `${label} · ${store.project.name} · ${entry.key} · ${entry.date}` }, createdAt: store.clock.now().toISOString(), detail: '' };
            (ledger.publications ??= []).push(publication);
            store.save();
            if (store.state.paused || !ledger.enabled)
                throw new Error('Jira publishing paused before dispatch');
            publication.status = 'dispatching';
            entry.status = 'posting';
            store.save();
            const saved = await adapter.save(publication);
            if (!saved?.id)
                throw new Error('Jira did not return a saved worklog identity');
            publication.worklogId = localId(saved.id);
            store.save();
            const observed = await adapter.get(entry.key, publication.worklogId);
            if (!matches(observed, publication))
                throw new Error('Saved Jira worklog identity, seconds, date, author, label or properties did not match');
        }
        publication.status = 'verified';
        entry.worklogId = localId(identified[0]?.id || publication.worklogId);
        entry.status = 'posted';
        entry.detail = `${label}: ${publication.intendedValue}s verified; estimates preserved.`;
        entry.url = `${jira.site}/browse/${entry.key}`;
        store.emit('time-posted', entry.detail, 'pm', entry.key);
    }
    catch (error) {
        if (publication?.status === 'dispatching')
            publication.status = 'uncertain';
        entry.status = 'uncertain';
        entry.detail = `Jira time needs read-back; no automatic resubmission: ${String(error)}`;
    }
    finally {
        store.save();
        locks.delete(lock);
    }
}
/**
 * A day left uncertain with no dispatched attempt failed before anything reached Jira (a read or
 * identity check), so there is nothing to read back. Reconciling it queues it to publish again;
 * no provider call is needed. A dispatched attempt keeps the read-back-only rule.
 */
function requeueNeverSent(store: Store, ledger: TimeLedgerState, key: string): boolean {
    const dispatched = (entry: TimeEntry) => (ledger.publications || []).some(publication => publication.provider === 'jira' && ['dispatching', 'uncertain'].includes(publication.status) && publication.covered.some(covered => covered.id === entry.id));
    // A day with a known worklog is held for a human (missing worklog, measurement gap), never requeued here.
    const entry = ledger.entries.find(item => item.key === key && item.status === 'uncertain' && !item.worklogId && !dispatched(item));
    if (!entry)
        return false;
    entry.status = 'pending';
    entry.detail = `No Jira write was attempted; queued to publish again. Previously: ${entry.detail}`;
    store.emit('time-requeued', `${entry.key} ${entry.date}: no Jira write was attempted; queued to publish again.`, 'pm', entry.key);
    store.save();
    return true;
}
function matches(log: any, publication: TimePublication): boolean {
    const payload = publication.payload as {
        started: string;
        author: string;
        property: string;
        text: string;
    };
    return !!log?.id && (!publication.worklogId || localId(log.id) === localId(publication.worklogId)) && log.author?.accountId === payload.author && log.timeSpentSeconds === publication.intendedValue && easternDay(new Date(log.started)) === easternDay(new Date(payload.started)) && JSON.stringify(log.comment).includes(payload.text) && Array.isArray(log.properties) && log.properties.some((property: any) => property.key === propertyKey && property.value === payload.property);
}

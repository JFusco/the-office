import { noticeMayRun } from '../triage/work-authority';
import { command, CommandFailure } from '../workers/process';
import { lookupSentNothing } from './recipient-lookup-evidence';
import { withHarnessWork } from '../delivery/harness/harness-work';
import { withSlackDirectory, type DirectoryConnection } from './slack/directory-connection';
import { providerEmail } from './slack/provider-email';
import { resolveRecipient, checkWorkspaceBindings } from './slack/resolve-recipient';
import { z } from 'zod';
import type { Store } from '../store/store';
import type { Engine } from '../scheduling/engine';
import { SlackMessages } from './slack';
import type { MergeNotice } from '../../src/shared';
import { sendGoalNotice } from '../leadership/send-goal-notice';
import { sendMaintenanceNotice } from '../maintenance/brain/send-maintenance-notice';
import { channelNoticeAuthorized, queueChannelNotice } from './channel-notice';
import { shippedSummary, type MergedPR } from './merge-summary';
export const NoticeSettings = z.object({ enabled: z.boolean(), recipients: z.enum(['assignee', 'reporter', 'both']), workspace: z.string().trim().min(1).max(100), mappings: z.string().max(6000) }).strict();
export function noticeState(store: Store) { return store.state.coordination!.notices ??= { policy: { enabled: false, recipients: 'both', workspace: 'Verndale', mappings: '', enabledAt: '' }, entries: [] }; }
export function configureNotices(store: Store, input: unknown) { const state = noticeState(store), settings = NoticeSettings.parse(input); state.policy = { ...state.policy, ...settings, enabledAt: settings.enabled ? (state.policy.enabled ? state.policy.enabledAt : new Date().toISOString()) : '' }; store.emit('merge-notices-configured', `${store.project.name} merge Slack notices ${settings.enabled ? 'enabled' : 'disabled'}.`, 'pm'); }
export function queueMergeNotice(store: Store, input: {
    key: string;
    deliveryId?: string;
    prUrl: string;
    mergeCommit: string;
    mergedAt: string;
    summary: string;
    pr?: MergedPR;
    assignees: {
        id: string;
        email?: string;
    }[];
    reporter?: {
        id: string;
        email?: string;
    };
}) {
    if (!noticeMayRun(store.state.coordination!, input, store.state)) return;
    const { policy, entries } = noticeState(store);
    queueChannelNotice(store, { ...input, text: mergeText(store, input) });
    if (!policy.enabled || !policy.enabledAt || !Number.isFinite(Date.parse(input.mergedAt)) || Date.parse(input.mergedAt) < Date.parse(policy.enabledAt))
        return void store.save();
    const recipients = policy.recipients === 'assignee' ? input.assignees : policy.recipients === 'reporter' ? [input.reporter] : [...input.assignees, input.reporter];
    for (const person of recipients) {
        if (!person?.id)
            continue;
        const event = `${store.project.repository}:${input.prUrl}:${input.mergeCommit}:${person.id}`;
        if (entries.some(e => e.event === event))
            continue;
        entries.push({ id: crypto.randomUUID(), event, key: input.key, ...(input.deliveryId && { deliveryId: input.deliveryId }), prUrl: input.prUrl, mergeCommit: input.mergeCommit, identity: person.id, email: person.email || '', text: mergeText(store, input), createdAt: new Date().toISOString(), status: 'queued', detail: 'Waiting for the Office to verify the Slack recipient.' });
    }
    store.save();
}
/** What shipped, from the merged PR's own title and body; blank lines separate headline, summary, changes and footer. */
const mergeText = (store: Store, input: { key: string; prUrl: string; summary: string; mergeCommit: string; pr?: MergedPR }) => {
    const shipped = shippedSummary(input.pr);
    return [
        `${store.project.name} · ${input.key} ${shipped.title ? `shipped: ${shipped.title}` : 'shipped'}`,
        shipped.summary,
        shipped.changes.map(change => `- ${change}`).join('\n'),
        `PR: ${input.prUrl} · merge ${input.mergeCommit.slice(0, 7)}\n${input.summary}`,
    ].filter(Boolean).join('\n\n');
};
export function retryRecipientLookup(store: Store, key: string, noticeId?: string) {
    const matches = noticeState(store).entries.filter(n => n.key === key && n.status === 'blocked' &&
        !n.channel && (noticeId === undefined || n.id === noticeId));
    if (matches.length > 1) throw new Error('Multiple blocked Slack notices match this ticket. Specify one noticeId. No notice was queued.');
    const [notice] = matches;
    if (!notice || store.state.slackDeliveries?.some(d => d.requestId === notice.id))
        throw new Error('Only a blocked notice with no Slack delivery attempt can be retried');
    const work = (store.state.workLog || []).filter(w => w.requestId === notice.id).at(-1);
    if (!work || !lookupSentNothing(work))
        throw new Error('Only a recipient lookup that was interrupted, blocked, finished or failed without an effect of unknown outcome can be retried');
    notice.status = 'queued';
    notice.detail = 'No previous delivery attempt. The Office can send this notice once recipient verification passes.';
    store.emit('notice-recipient-recheck', notice.detail, 'pm', key);
}
export class MergeNotifications {
    constructor(private store: Store, private engine: Engine, private execute: typeof command = command, private directory: DirectoryConnection = withSlackDirectory) { }
    /** Channel posts have a configured, pre-verified target: no recipient lookup, same durable send and read-back. */
    private async postToChannel(notice: MergeNotice) {
        if (!channelNoticeAuthorized(this.store, notice) || !noticeMayRun(this.store.state.coordination!, notice, this.store.state)) {
            notice.status = 'cancelled'; notice.detail = 'Channel notifications disabled or changed before delivery.'; this.store.save(); return;
        }
        notice.status = 'working'; this.store.save();
        try {
            const delivery = await new SlackMessages(this.store, this.engine.agents).sendNotification(notice.id, { ...notice.resolved!, targetType: 'channel', text: notice.text });
            notice.status = 'sent'; notice.detail = delivery.permalink;
        } catch (error) {
            notice.status = this.store.state.slackDeliveries?.some(d => d.requestId === notice.id) ? 'uncertain' : 'blocked';
            notice.detail = String(error);
        } finally { this.store.save(); }
    }
    async pump(id?: string) {
        const { policy, entries } = noticeState(this.store), notice = entries.find(n => n.status === 'queued' && (!id || n.id === id));
        if (!notice || !noticeMayRun(this.store.state.coordination!, notice, this.store.state))
            return;
        if (notice.kind === 'goal') return sendGoalNotice(this.store, this.engine.agents, notice);
        if (notice.kind === 'maintenance') return sendMaintenanceNotice(this.store, this.engine.agents, notice);
        if (notice.channel) return this.postToChannel(notice);
        if (!policy.enabled) {
            notice.status = 'cancelled';
            notice.detail = 'Notifications disabled before delivery.';
            this.store.save();
            return;
        }
        // Channel settings are separate; changing them never cancels a person DM mid-lookup.
        const personPolicy = () => { const { channel: _channel, ...rest } = noticeState(this.store).policy; return JSON.stringify(rest); };
        const policyVersion = personPolicy();
        notice.status = 'working';
        this.store.save();
        try {
            const { engine } = this;
            const result = await withHarnessWork({ store: this.store, engine }, notice, 'pm', 'slack-recipient', async control => {
                try {
                    notice.email = '';
                    notice.email = await providerEmail(this.store.project, notice, this.execute, control);
                    const input = { identity: notice.identity, email: notice.email, workspace: policy.workspace,
                        mappings: policy.mappings, get bindings() { return engine.slackIdentityContext(); } };
                    return { target: await this.directory(control.signal, reads => resolveRecipient(input, reads)) };
                } catch (error) {
                    if (error instanceof CommandFailure && (error.category === 'uncertain-effect' || error.code)) throw error;
                    // A negative read is a completed lookup. No sender was dispatched.
                    return { error };
                }
            });
            if ('error' in result) throw result.error;
            const { target } = result;
            checkWorkspaceBindings(engine.slackIdentityContext(), target.targetId, target.workspaceId, target.needsBinding ?? false);
            // Deduplicate assignee/reporter identities that resolve to the same person.
            if (entries.some(other => other.id !== notice.id && other.prUrl === notice.prUrl && other.mergeCommit === notice.mergeCommit && other.resolved?.targetId === target.targetId && other.resolved.workspaceId === target.workspaceId && ['sent', 'working', 'uncertain'].includes(other.status))) {
                notice.status = 'cancelled';
                notice.detail = 'Same Slack person already covered by this merge notice.';
                return;
            }
            notice.resolved = { targetId: target.targetId, targetName: target.targetName, workspaceId: target.workspaceId };
            this.store.save();
            if (this.store.state.paused || notice.status !== 'working' || !noticeState(this.store).policy.enabled || personPolicy() !== policyVersion || !noticeMayRun(this.store.state.coordination!, notice, this.store.state)) {
                notice.status = 'cancelled';
                notice.detail = 'Notification settings changed during identity resolution.';
                return;
            }
            const delivery = await new SlackMessages(this.store, this.engine.agents).sendNotification(notice.id, { ...notice.resolved, targetType: 'person', text: notice.text });
            notice.status = 'sent';
            notice.detail = delivery.permalink;
        }
        catch (error) {
            notice.status = this.store.state.slackDeliveries?.some(d => d.requestId === notice.id) ? 'uncertain' : 'blocked';
            notice.detail = String(error);
        }
        finally {
            this.store.save();
        }
    }
}
export function reconcileNoticeConfirmations(store: Store) {
    let changed = false;
    for (const notice of store.state.coordination?.notices?.entries || []) {
        if (!['uncertain', 'working', 'blocked'].includes(notice.status))
            continue;
        const delivery = store.state.slackDeliveries?.find(delivery => delivery.requestId === notice.id && delivery.status === 'confirmed');
        if (delivery) {
            notice.status = 'sent';
            notice.detail = delivery.permalink;
            changed = true;
        }
    }
    if (changed)
        store.emit('notices-reconciled', 'Merge notification delivery verified; no message resent.', 'pm');
}

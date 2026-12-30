import { jiraTriageSource } from '../triage/settings';
import { jiraBinding } from '../office/project-bindings';
import { randomUUID } from 'node:crypto';
import { ingest } from './workflow';
import { enumerateIntakeList } from './intake-enumeration';
import { githubFailureMatchesProject, githubInventoryMatchesProject, pendingMailForProject, type Ticket } from '../../src/shared';
import { pendingGitHubMailbox } from '../../src/work/github-mailbox';
import { currentOutbox } from '../conversations/current-outbox';
import type { Engine } from '../scheduling/engine';

export function requestMail(this: Engine, scheduled = false) {
    const { state, project } = this.store;
    if (state.paused)
        throw new Error('The office is paused');
    const prior = pendingMailForProject({ pendingMail: state.pendingMail, project });
    state.pendingMail = { scheduled: scheduled || !!prior?.scheduled, requestedAt: prior?.requestedAt || new Date().toISOString(), id: prior?.id || randomUUID(),
        ...(project.provider === 'github' && { github: { project: project.id, repository: project.repository } }) };
    if (state.intake.status === 'blocked') {
        if (project.provider === 'github') {
            if (pendingGitHubMailbox(state, this.store.clock.now().getTime()))
                state.intake.githubFailure ??= { project: project.id, repository: project.repository, since: githubInventoryMatchesProject({ github: state.github, project }) ? state.intake.lastChecked : '' };
        } else {
            state.intake.status = 'idle';
            state.intake.error = '';
        }
    }
    if (!prior)
        this.store.emit('mail-check-queued', 'Morgan will check the mailbox when the current ticket finishes.', 'pm');
    else
        this.store.save();
}

export async function drainMail(this: Engine) {
    const pending = this.store.state.pendingMail;
    if (!pending || this.store.state.paused || this.busy || this.agents.active.size || this.store.state.intake.status === 'working' || this.store.state.nightlyDispatching)
        return false;
    const project = this.store.project;
    this.store.state.pendingMail = undefined;
    if (!pendingMailForProject({ pendingMail: pending, project })) {
        this.store.save();
        return true;
    }
    if (project.provider !== 'github') this.store.save();
    await this.checkMail(pending.scheduled);
    return true;
}

export async function checkMail(this: Engine, scheduled = false) {
    if (this.store.state.paused)
        throw new Error('The office is paused');
    if (this.store.state.intake.status === 'working')
        return;
    if (this.store.project.provider === 'github') {
        const { state, project } = this.store, intake = state.intake;
        const firstFailure = pendingGitHubMailbox(state, this.store.clock.now().getTime());
        if (firstFailure) {
            intake.githubFailure ??= { project: project.id, repository: project.repository, since: githubInventoryMatchesProject({ github: state.github, project }) ? intake.lastChecked : '' };
            intake.status = 'working';
        }
        this.store.save();
        try {
            const held = await this.github.poll();
            const github = state.github;
            if (held) {
                if (firstFailure) intake.githubFailure!.quotaUntil = held.until;
                else if ((github?.error && githubFailureMatchesProject(state)) ||
                    (github?.board?.error && githubInventoryMatchesProject(state))) github.mailboxQuotaUntil = held.until;
                return;
            }
            if (!github || github.status === 'working' || !githubFailureMatchesProject(state) ||
                firstFailure && pendingGitHubMailbox(state, this.store.clock.now().getTime())) return;
            // A GitHub mailbox mirrors the provider's observation and its successful timestamp.
            const lastChecked = githubInventoryMatchesProject(state) ? github.observedAt : '';
            Object.assign(intake, { status: github.error ? 'blocked' : 'idle', lastChecked, error: github.error });
            if (github.error) intake.githubFailure = { project: project.id, repository: project.repository, since: lastChecked };
            else delete intake.githubFailure;
        } finally {
            if (intake.status === 'working') intake.status = 'blocked';
            if (firstFailure) state.outbox = currentOutbox(this.store);
            this.store.save();
        }
        return;
    }
    this.store.state.intake.status = 'working';
    this.store.state.intake.error = '';
    this.store.emit('mail-check', `PM is checking the ${jiraBinding(this.store.project).projectKey} mailbox`, 'pm');
    try {
        const binding = jiraBinding(this.store.project);
        if (scheduled) {
            const { reason } = jiraTriageSource(binding);
            if (reason) throw new Error(reason);
        }
        const result = { tickets: await enumerateIntakeList(this.jira.execute, binding) as Ticket[] | null };
        if (!result.tickets) {
            const read = await this.agents.intake();
            if (!read.complete)
                throw new Error(read.blocker || 'Incomplete board pagination');
            result.tickets = read.tickets as Ticket[];
        }
        ingest(this.store.project, this.store.state, result.tickets);
        this.store.state.intake = { ...this.store.state.intake, status: 'idle', lastChecked: new Date().toISOString(), error: '' };
        this.store.emit('mail-delivered', result.tickets.length ? `${result.tickets.length} eligible ticket${result.tickets.length === 1 ? '' : 's'} delivered to the PM mailbox.` : `No new tickets. Your ${jiraBinding(this.store.project).projectKey} backlog has been checked.`, 'pm');

    }
    catch (e) {
        this.store.state.intake.status = 'blocked';
        this.store.state.intake.error = String(e);
        this.store.emit('mail-blocked', String(e), 'pm');
    }
}

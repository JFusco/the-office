import type { ReadAttempt } from './read-observation';
import { JiraOperations } from '../jira-azure/jira-operations';
import { randomUUID } from 'node:crypto';
import { Agents } from '../workers/agents';
import { officeCapacity, type OfficeCapacity } from '../office/projects';
import { GitHubMonitor } from '../github/github';
import { noQuotaHold, type QuotaGate } from '../github/quota-governor';
import { GitHubMaintenance } from '../maintenance/maintenance';
import { BrainMaintenance } from '../maintenance/brain/brain-maintenance';
import { AzureMonitor } from '../jira-azure/azure';
import { Store } from '../store/store';
import { command } from '../workers/process';
import { requestMail, drainMail, checkMail } from '../jira-azure/mailbox';
import { requestDelivery, drainDelivery, startPilot, enableNightly, dispatchNightly, resume } from '../jira-azure/pilot-delivery';
import { requestMaintenance, reconcileMaintenance, drainMaintenance } from '../maintenance/maintenance-dispatch';
import { run } from '../jira-azure/ticket-stage-runner';
import { observe } from './provider-observation';
import { captureTicketEvidence } from '../features/handoff/ticket-evidence';
import { FeatureWorkflow } from '../features/workflow';
export class Engine {
    implementationOwnership: import('../jira-azure/implementation-continuation/intent').OwnershipRead = async () => ({ complete: false, fresh: false });
    features: FeatureWorkflow;
    captureEvidence = captureTicketEvidence;
    slackIdentityContext: () => {
        targetId: string;
        workspaceId: string;
        permalink: string;
        confirmedAt: string;
    }[] = () => [];
    owner = randomUUID();
    jira: JiraOperations;
    agents: Agents;
    ctoAgents: Agents;
    itAgents: Agents;
    knowledgeAgents: Agents;
    /** Called synchronously after a project commits a potentially shared observation. */
    synchronizeMethods?: () => void;
    azure: AzureMonitor;
    github: GitHubMonitor;
    maintenance: GitHubMaintenance;
    private localBusy = false;
    get busy() { return this.localBusy || this.capacity.limit <= 1 && !!(this.capacity.lane && this.capacity.lane !== this.store.project.id); }
    set busy(value: boolean) {
        // Concurrent delivery: busy is per project; the scheduler admits only one stage per project.
        if (this.capacity.limit > 1) {
            this.localBusy = value;
            if (value) this.capacity.busy.add(this.store.project.id);
            else this.capacity.busy.delete(this.store.project.id);
            return;
        }
        if (value && this.capacity.lane && this.capacity.lane !== this.store.project.id)
            throw new Error('Another project owns the worker lane');
        this.localBusy = value;
        if (value)
            this.capacity.lane = this.store.project.id;
        else if (this.capacity.lane === this.store.project.id)
            this.capacity.lane = '';
    }
    heartbeat: ReturnType<typeof setInterval> | undefined;
    /** `quota` is the Office's GitHub quota governor (server/github/quota-governor.ts); without one nothing is held. */
    constructor(public store: Store, public capacity: OfficeCapacity = officeCapacity(), ctoCapacity: OfficeCapacity = officeCapacity(), itCapacity: OfficeCapacity = officeCapacity(), knowledgeCapacity: OfficeCapacity = officeCapacity(), readonly execute: typeof command = command, readonly quota: QuotaGate = noQuotaHold) { this.knowledgeAgents = new Agents(store, command, knowledgeCapacity); this.jira = new JiraOperations(store); this.itAgents = new Agents(store, command, itCapacity); this.ctoAgents = new Agents(store, command, ctoCapacity); this.agents = new Agents(store, command, capacity); this.features = new FeatureWorkflow(store, this.agents); this.azure = new AzureMonitor(store); this.github = new GitHubMonitor(store, execute, quota); this.maintenance = store.project.id === 'brain' ? new BrainMaintenance(store, this.agents) : new GitHubMaintenance(store, this.agents); }
    requestMail(scheduled = false) { return requestMail.call(this, scheduled); }
    async drainMail() { return drainMail.call(this); }
    async checkMail(scheduled = false) { return checkMail.call(this, scheduled); }
    requestDelivery(key: string, action: 'start-pilot' | 'resume-ticket', intakeStatus?: string, routing?: { binding?: import('../../src/contracts/features').FeatureBinding; automatic?: boolean; triage?: import('../../src/shared').DeliveryRequest['triage']; qaHandoff?: unknown; repairResume?: import('../../src/contracts/work').RepairResume; operator?: boolean }) { return requestDelivery.call(this, key, action, intakeStatus, routing); }
    async drainDelivery(selectedId?: string) { return drainDelivery.call(this, selectedId); }
    async startPilot(key: string, background = true, intakeStatus?: string, triage?: import('../../src/shared').DeliveryRequest['triage'], admission?: import('../../src/shared').DeliveryRequest) { return startPilot.call(this, key, background, intakeStatus, triage, admission); }
    enableNightly(authorization?: string) { return enableNightly.call(this, authorization); }
    async dispatchNightly() { return dispatchNightly.call(this); }
    async resume(key: string, background = true) { return resume.call(this, key, background); }
    requestMaintenance(scheduled = false) { return requestMaintenance.call(this, scheduled); }
    async reconcileMaintenance(id: string) { return reconcileMaintenance.call(this, id); }
    async drainMaintenance(selectedId?: string) { return drainMaintenance.call(this, selectedId); }
    pause() { this.store.state.paused = true; this.features.pause(); this.agents.pause(); this.ctoAgents.pause(); this.itAgents.pause(); this.knowledgeAgents.pause(); this.store.emit('paused', 'Office paused. Running workers are stopping; external effects require reconciliation.'); }
    unpause() { this.store.state.paused = false; this.store.state.draining = false; this.store.emit('resumed', 'Office resumed. Existing blocked work remains available for deliberate reconciliation.'); }
    async run(key: string) { return run.call(this, key); }
    async observe(attempt?: ReadAttempt) { return observe.call(this, attempt); }
}

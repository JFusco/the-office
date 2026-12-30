import { resumablePilots } from '../conversations/recheck';
import { previewEnabled } from '../knowledge/preview-store';
import { employeeDecisionCount, activeMeeting } from '../initiative/view';
import { scheduleInitiative } from '../initiative/schedule';
import { connectInitiative } from '../initiative/records';
import { restoreBlockedDecision } from '../delivery/recovery/board-block-disposition';
import { recoveryReadProject } from '../office/local-config';
import { presentDeliveryJob } from '../../src/work/work-summary';
import { writerOutbox } from '../conversations/writer-outbox';
import { deliveryTeamQueue } from './delivery-team-queue';
import { QuotaRouting } from '../workers/quota/routing';
import { QuotaObservations } from '../workers/quota/observations';
import { jiraQueueProgress } from '../jira-azure/queue-progress';
import { actionableCount } from '../../src/conversations/outbox-summary';
import { reconcileConversation } from '../conversations/reconcile-conversation';
import { maintainAssessmentWork } from '../features/handoff/maintenance';
import { reconcileStoppingClaims } from './stopping-claims';
import { offerOrdinaryRelease } from '../features/questions/release-ordinary';
import { pendingQuestions } from '../features/questions/pending-questions';
import { QuestionNotifications } from '../features/questions/question-notifications';
import { featurePolicy } from '../features/progression/policy';
import { FEATURE_PLANNING } from '../office/config';
import { leadershipContext } from '../knowledge/leadership-context';
import { knowledgeOfficeState,knowledgeEntries } from '../knowledge/office-state-view';
import { publicMaintenance } from '../maintenance/public-maintenance';
import { cmsHandoffView } from '../maintenance/cms-handoff/view';
import { knowledgeSnapshot,officeKnowledgeSnapshot } from '../knowledge/knowledge-snapshot';
import { CommittedBrain } from '../knowledge/brain/reader';
import { maintainLearning } from '../knowledge/learning-maintenance';
import { queueImprovements } from '../knowledge/queue-improvements';
import { reconcileBlockerFollowups } from '../knowledge/blocker-followups';
import { projectSlackDeliveries } from '../conversations/slack/project-deliveries';
import { recoverFeatures } from '../features/recovery';
import { backfillClaudeCost } from '../telemetry/claude-backfill';
import { markCaptureStart, reconcileUncapturedRuns } from '../telemetry/run-accounting';
import { diagnosticSnapshot } from '../it/diagnostic-snapshot';
import { DailyCTO } from '../leadership/daily-cto';
import { ControlStore } from '../store/control-store';
import { PreferencesStore } from '../office/preferences-store';
import { DeploymentFence } from '../office/deployment-fence';
import { HarperTick } from '../knowledge/brain/harper-tick';
import { InFlightOperations } from '../office/in-flight-operations';
import { randomUUID } from 'node:crypto';
import { Scheduler } from './scheduler';
import { systemClock } from '../office/clock';
import { scheduledWork } from './scheduled-work';
import { inventoryWorker } from '../workers/session-inventory-worker';
import { SessionBridge } from '../workers/session-bridge';
import { Coordinator } from './coordination';
import { resolve } from 'node:path';
import { Store } from '../store/store';
import { Engine } from './engine';
import { Conversations } from '../conversations/conversations';
import { PROJECTS, officeCapacity, projectById, projectData } from '../office/projects';
import { DELIVERY_CONCURRENCY, LOCAL_BINDINGS } from '../office/config';
import { hasUnsavedOfficeMirror, mirrorOfficeKnowledge, proposeOfficeLessons, synchronizeMethods } from '../knowledge/office-lessons';
import { checkedProjectKey } from '../knowledge/lesson-for-project';
import { seedOfficeLessons } from '../knowledge/seeded-office-lessons';
import { expireLessons, queueLessonIssueCheck } from '../knowledge/lesson-exits';
import { IncidentLedger } from '../incidents/incident-ledger';
import { ResumeControl } from '../incidents/repair/resume-control';
import { observeProjects } from '../incidents/observe-projects';
import { syncIncidents } from '../incidents/sync-incidents';
import type { OutboxObservation } from '../incidents/sources/outbox-items';
import type { DisplayReading } from '../incidents/display-installation';
import { storeTimings } from '../store/store-timings';
import { timedStep } from './step-timings';
import { spawnCommand } from '../workers/spawn-command';
import { GitHubCalls } from '../github/github-calls';
export class Offices {
    capacity = officeCapacity(DELIVERY_CONCURRENCY);
    ctoCapacity = officeCapacity();
    itCapacity = officeCapacity();
    knowledgeCapacity = officeCapacity();
    // One operation per project at a time: a project's observation and poll do not queue behind another project's.
    operationsCapacity = officeCapacity(Math.max(1, PROJECTS.length));
    scheduler = new Scheduler(this.capacity, systemClock, 'delivery', () => this.fenced());
    ctoScheduler = new Scheduler(this.ctoCapacity, systemClock, 'cto');
    itScheduler = new Scheduler(this.itCapacity, systemClock, 'it');
    knowledgeScheduler = new Scheduler(this.knowledgeCapacity, systemClock, 'knowledge');
    operationsScheduler = new Scheduler(this.operationsCapacity, systemClock, 'operations');
    control = new ControlStore();
    private workerQuota = new QuotaRouting(new QuotaObservations(this.control.db));
    preferences = new PreferencesStore(this.control.db);
    /** Read before any project store opens or any timer starts, so a restarted release begins fenced. */
    fence = new DeploymentFence(this.control.db);
    /** True while a deployment holds the fence. Fixtures built without the constructor have no fence. */
    fenced(): boolean { return this.fence ? this.fence.held() : false; }
    /** The office-wide incident record, on the control connection beside the fence (see server/incidents/). */
    incidents = new IncidentLedger(this.control.db);
    /** Whether automatic repair resumes are admitted, office-wide. Opening it writes nothing; it starts paused. */
    resumes = new ResumeControl(this.control.db);
    /** Reads every project's stopped work into the incident ledger; writes nothing to a project, and nothing at all while fenced. */
    observeIncidents(now = new Date(), display?: DisplayReading | null) {
        if (this.fenced()) return;
        const projects = observeProjects([...this.entries.values()], (entry, lane) => this.projection(entry, lane), now);
        const observations = projects.observations.map((observation): OutboxObservation => {
            const { store } = this.entries.get(observation.projectId)!;
            return { ...observation, readWriterOutbox: () => writerOutbox(store, observation.state,
                deliveryTeamQueue(store, observation.progression, this.sessions)) };
        });
        return syncIncidents(this.incidents, { ...projects, observations, display }, now);
    }
    /** Ticks and HTTP writes that started before the fence was taken; health reports busy until they end. */
    operations = new InFlightOperations();
    private harper = new HarperTick();
    dailyCTO = new DailyCTO(this.control, () => [...this.entries.values()], () => knowledgeEntries([...this.entries.values()]));
    serviceInstanceId = randomUUID();
    /** This instance's GitHub calls by source over the last hour, beside the account's rate limits (server/github/). Fixtures built without the constructor have none. */
    githubCalls: GitHubCalls;
    /** Main-thread time of each timer step since this service started (see ./step-timings). Fixtures built without the constructor have none. */
    stepTimings = storeTimings();
    step<T>(name: string, work: () => T): T { return timedStep(this.stepTimings, name, work); }
    snapshotSequence = 0;
    stores() { return new Map([...this.entries].map(([id, entry]) => [id, entry.store])); }
    projection(entry: typeof this.entries extends Map<string, infer E> ? E : never, lane = 'delivery') { return scheduledWork(entry, this.stores(), entry.store.clock.now(), lane, lane === 'knowledge' ? this.knowledgeOptions() : {}); }
    static currentWriterOutbox(office: Pick<Offices, 'entries' | 'projection' | 'sessions'>, store: Store) {
        const entry = office.entries.get(store.project.id);
        const queue = entry?.store === store
            ? deliveryTeamQueue(store, office.projection(entry), office.sessions)
            : deliveryTeamQueue(store, []);
        return writerOutbox(store, store.state, queue);
    }
    bindWriterOutbox({ store, engine }: { store: Store; engine: Engine }) {
        engine.agents.readWriterOutbox = () => Offices.currentWriterOutbox(this, store);
    }
    /** Harper's weekly roll-up waits for Avery's review and files office-wide proposals in the control store. */
    knowledgeOptions() {
        return { context:{stores:this.stores(),brain:new CommittedBrain()}, dailyStatus: (date: string) => this.control.forDate?.(date)?.status,
            propose: (store: Store, rollupId: string, proposals: Parameters<typeof proposeOfficeLessons>[3]) => { const ids = proposeOfficeLessons(this.control, store.project.id, rollupId, proposals, Object.fromEntries((knowledgeSnapshot(store.project.id,store.state.knowledge,checkedProjectKey(store.project))?.lessons || []).flatMap(lesson => lesson.evidence).map(proof => [proof.ref, proof]))); mirrorOfficeKnowledge(this.control, this.stores().values()); return ids; } };
    }
    sessions = SessionBridge.forOffice(() => [...this.entries.values()].map(e => e.store), inventoryWorker());
    entries = new Map<string, {
        store: Store;
        engine: Engine;
        conversations: Conversations;
        coordinator?: Coordinator;
    }>();
    private questionNotifications?: QuestionNotifications;
    questions() { return pendingQuestions(this.stores().values()); }
    questionEvents() {
        this.questionNotifications ??= new QuestionNotifications(() => this.questions());
        this.questionNotifications.observe(this.stores().values());
        return this.questionNotifications;
    }
    dispose() { this.questionNotifications?.dispose(); }
    constructor(private readonly raw: typeof spawnCommand = spawnCommand) {
        const attributionProject = recoveryReadProject(LOCAL_BINDINGS.recoveryReadAttribution, PROJECTS);
        this.githubCalls = new GitHubCalls(raw, this.serviceInstanceId, undefined, undefined, attributionProject);
        const execute = this.githubCalls.run;
        this.control.recover();
        for (const project of PROJECTS) {
            const root = projectData(project), store = new Store(resolve(root, 'office.sqlite'), project, root);
            connectInitiative(store,this.control.db);
            store.recover(this.fenced());
            this.workerQuota.observations.restore(store);
            try { markCaptureStart(store); backfillClaudeCost(store); } catch (error) { store.emit('accounting-unavailable', `Saved Claude cost estimates were not imported: ${String(error).slice(0, 300)}`); } // idempotent
            const engine = new Engine(store, this.capacity, this.ctoCapacity, this.itCapacity, this.knowledgeCapacity, execute, this.githubCalls.governor), conversations = new Conversations(store, engine, root);
            const timings = project.provider === 'github' ? this.githubCalls.registerPollTimings(project.id, () => store.clock.now().getTime()) : undefined;
            const notices = project.provider === 'github' ? this.githubCalls.registerMergeNoticeEvidence(project.id, () => store.clock.now().getTime()) : undefined;
            const recoveryReads = project.id === attributionProject ? this.githubCalls.recoveryReads : undefined;
            const coordinator = new Coordinator(store, engine, execute, timings, notices, recoveryReads);
            this.entries.set(project.id, { store, engine, conversations, coordinator });
        }
        for (const entry of this.entries.values()) {
            this.bindWriterOutbox(entry);
            entry.engine.synchronizeMethods = () => {
                this.sharingPending = true;
                this.refreshSharedMethods();
            };
            entry.store.listeners.add(({ kind }) => {
                if (['lesson-retired', 'lesson-reactivated', 'knowledge-configured', 'retrospective-completed'].includes(kind))
                    this.sharingPending = true;
            });
            for (const runtime of [entry.engine.agents,entry.engine.knowledgeAgents,entry.engine.itAgents,entry.engine.ctoAgents]) runtime.quota = this.workerQuota;
            for(const runtime of [entry.engine.agents,entry.engine.knowledgeAgents,entry.engine.itAgents,entry.engine.ctoAgents])runtime.knowledgeContext={stores:this.stores(),brain:new CommittedBrain()};
            entry.conversations.goalOffice = id => {
                const owners = [...this.entries.values()].filter(item => item.store.state.goals?.some(goal => goal.id === id));
                if (owners.length !== 1)
                    throw new Error('Goal has no unique owning store');
                return owners[0].conversations;
            };
            entry.engine.features.ownership = async key => { await this.sessions.refresh(); const owner=this.sessions.forProject(entry.store,key).ownership; return {status:owner.status==='clear'?'clear':owner.status==='owned'?'owned':'unknown',reason:owner.detail}; };
            entry.engine.implementationOwnership = async key => { await this.sessions.refresh(); return this.sessions.forProject(entry.store, key); };
            entry.coordinator!.sessionBridge = this.sessions;
            entry.coordinator!.dependencyStores = () => this.stores();
            entry.engine.slackIdentityContext = () => [...this.entries.values()].flatMap(({ store }) => (store.state.slackDeliveries || []).filter(d => d.status === 'confirmed' && d.targetType === 'person').map(d => ({ targetId: d.targetId, workspaceId: d.workspaceId, confirmedAt: d.updatedAt })));
            entry.conversations.projectOffice = name => {
                const target = [...this.entries.values()].find(e => e.store.project.id === name || e.store.project.name === name);
                if (!target)
                    throw new Error('Project is not configured for this Office');
                return target.conversations;
            };
            entry.engine.ctoAgents.ctoContext = () => leadershipContext([...this.entries.values()],entry.store.project.name);
        }
        this.dailyCTO.recover();
        this.refreshSharedMethods();
    }
    // A release starts fenced. Keep the full mirror pass pending even when no project has corroborating observations.
    private sharingStartupPending = true;
    private sharingPending = false;
    private refreshSharedMethods() {
        if (this.fenced()) return false;
        const stores = [...this.stores().values()];
        try {
            if (this.sharingStartupPending) {
                if (this.control.db.isTransaction || stores.some(store => store.db.isTransaction)) return false;
                seedOfficeLessons(this.control);
            }
            if (!synchronizeMethods(this.control, stores)) return false;
        } catch {
            this.sharingPending = true;
            return false;
        }
        this.sharingStartupPending = this.sharingPending = false;
        return true;
    }
    reconcileConversation(project: string, id: string, replacementProject: string, replacementId: string) {
        reconcileConversation(this.get(project).store, this.get(replacementProject).store, { id, replacementProject, replacementId }, new Date());
    }
    get(id = PROJECTS[0].id) { projectById(id); return this.entries.get(id)!; }
    /** `progressions` holds the delivery projection of each entry the caller has already computed. */
    summaries(progressions?: Map<unknown, ReturnType<Offices['projection']>>, teamQueue?: ReturnType<typeof deliveryTeamQueue>, questions = this.questions()) {
        return [...this.entries.values()].map(entry => {
            const progression = progressions?.get(entry) ?? this.projection(entry);
            const team = teamQueue ?? deliveryTeamQueue(entry.store, progression, this.sessions);
            const jobs = new Map(team.filter(row => row.project === entry.store.project.id).map(row => [row.job.id, row.progress]));
            const recoveries = new Map([...jobs].flatMap(([id, progress]) => progress?.request ? [[progress.request, id] as const] : []));
            const count = (state: 'working' | 'queued') => {
                const deliveries = new Set<string>();
                const other = progression.filter(item => {
                    const id = item.work.kind === 'delivery' ? item.work.id :
                        item.work.kind === 'reconciliation' ? recoveries.get(item.work.id) : undefined;
                    const progress = id ? jobs.get(id) : undefined;
                    if (!id || !progress) return item.eligibility.state === (state === 'working' ? 'running' : 'runnable');
                    if (progress.state === state) deliveries.add(id);
                    return false;
                }).length;
                return other + deliveries.size;
            };
            return { id: entry.store.project.id, name: entry.store.project.name, provider: entry.store.project.provider, paused: entry.store.state.paused,
                working: count('working'),
                queued: count('queued'),
                needsYou: employeeDecisionCount(entry.store) + questions.filter(round => round.projectId === entry.store.project.id).length +
                    actionableCount({ ...entry.store.state, pilotResumes: resumablePilots(entry.store), outbox: writerOutbox(entry.store, entry.store.state, team) }) };
        });
    }
    snapshot(id = PROJECTS[0].id) {
        const store = this.get(id).store, recipient = checkedProjectKey(store.project);
        const questions = this.questions();
        const scoped = knowledgeOfficeState(id, store.state, recipient, store);
        const coordination = scoped.coordination && { ...scoped.coordination, jobs: scoped.coordination.jobs?.map(presentDeliveryJob) };
        const progressions=new Map([...this.entries.values()].map(entry => [entry, this.projection(entry)])),teamQueue=[...progressions].flatMap(([entry, progression]) => deliveryTeamQueue(entry.store, progression, this.sessions));return { ...scoped, coordination, pilotResumes: resumablePilots(store), ...(previewEnabled() && { brainSuggestions: true }), employeeDecisions:employeeDecisionCount(store), activeMeeting:activeMeeting(store), maintenance: publicMaintenance(this.get(id).store.project, scoped, cmsHandoffView(this.get(id).store)), featureQuestions: questions, featurePlanning: { assessment: featurePolicy(id, FEATURE_PLANNING).assessment.enabled, progression: featurePolicy(id, FEATURE_PLANNING).progression, policyDigest: featurePolicy(id, FEATURE_PLANNING).digest }, slackDeliveries: projectSlackDeliveries(this.get(id).store.state), preferences: this.preferences.read(), it: diagnosticSnapshot(this.get(id).store), serviceInstanceId: this.serviceInstanceId, snapshotSequence: ++this.snapshotSequence, outbox: writerOutbox(this.get(id).store, scoped, teamQueue), dailyCTO: this.control.summaries(), officeKnowledge: officeKnowledgeSnapshot(id,this.control.knowledge?.(),store.state.knowledge,recipient), progression: [...progressions.values()].flat().map(({ work, stage, rank, enqueuedAt, eligibility }) => ({ work, stage, rank, enqueuedAt, eligibility })), sessionVisibility: this.sessions.forProject(this.get(id).store), serverTime: new Date().toISOString(), projects: this.summaries(progressions, teamQueue, questions), ctoGoals: [...this.entries.values()].flatMap(({ store }) => store.state.goals || []), ctoMessages: [...this.entries.values()].flatMap(({ store }) => { const ids = new Set(store.state.messages.filter(m => m.to === 'cto' || m.from === 'cto' || m.recipients.includes('cto')).map(m => m.requestId)); return store.state.messages.filter(m => ids.has(m.requestId)).map(m => ({ ...m, contextProject: store.project.name })); }).sort((a, b) => a.createdAt.localeCompare(b.createdAt)), jiraQueueProgress: [...this.entries.values()].flatMap(({store}) => jiraQueueProgress(store.project, store.state, store.clock.now())), teamQueue, pmQueue: [...new Map([...this.entries.values()].flatMap(({ store }) => (store.state.coordination?.listener.reviews || []).map(review => ({ project: store.project.id, projectName: store.project.name, review }))).map(row => [`${row.project}:${row.review.key}`, row])).values()].sort((a, b) => a.review.queuedAt.localeCompare(b.review.queuedAt)) }; }
    private triageInitialized = false;
    async tick(now = new Date()) {
        if (this.step('tick: fence', () => this.fenced())) return;
        if (this.sharingStartupPending || this.sharingPending ||
            [...this.entries.values()].some(({ store }) => hasUnsavedOfficeMirror(store))) {
            const refreshed = this.step('tick: checked methods', () => this.refreshSharedMethods());
            if (!refreshed && this.sharingStartupPending) return;
        }
        // Registered before the first await: a fence taken meanwhile sees this tick as still busy.
        const run = async () => {
            if (!this.triageInitialized) {
                for (const { coordinator } of this.entries.values()) coordinator?.initializeTriage();
                this.triageInitialized = true;
            }
            this.step('tick: daily CTO collect', () => this.dailyCTO.collect(now));
            await this.step('tick: session refresh (start)', () => this.sessions.refresh());
            await Promise.allSettled([...this.entries.values()].map(({ coordinator }) =>
                coordinator ? this.step('tick: coordinator (start)', () => coordinator.tick(now)) : undefined));
            if (process.env.OFFICE_HARPER_SEND === '1') void this.harper?.start(this.stores(), this.operations, () => this.fenced());
        };
        return this.operations ? this.operations.run(run) : run();
    }
    async pump() {
        // While fenced only settlement of already-owned work runs: nothing is queued, offered or claimed.
        let fenced = this.step('pump: fence', () => this.fenced());
        if (!fenced && this.sharingStartupPending && !this.refreshSharedMethods()) return;
        const project = this.entries.values().next().value;
        const refresh = !fenced && project && this.workerQuota?.refresh(this.raw,project.store.project.repo,project.store.clock.now());
        if (refresh) {
            await (this.operations ? this.operations.run(() => refresh) : refresh);
            fenced = this.fenced();
        }
        if (!fenced) {
            try { this.step('pump: question events', () => this.questionEvents().refresh()); } catch { /* A malformed persisted round only delays question notifications. */ }
            for (const { store } of this.entries.values()) {
                this.step('pump: waiting board continuations', () => {
                    for (const job of store.state.coordination?.jobs || [])
                        if (job.status === 'queued' && job.stage === 'update-base' && job.stoppedCard)
                            restoreBlockedDecision(store, job, 'A hold or competing claim prevented the next scheduled stage.', 'waiting');
                });
                this.step('pump: recover features', () => recoverFeatures(store)); this.step('pump: maintain learning', () => maintainLearning(store)); this.step('pump: blocker follow-ups', () => reconcileBlockerFollowups(store));
                this.step('pump: queue improvements', () => queueImprovements(store)); this.step('pump: expire lessons', () => expireLessons(store)); this.step('pump: lesson issue check', () => queueLessonIssueCheck(store)); }
        }
        // Runs finished outside a worker (restart recovery, dead process) get their accounting here; async, never awaited.
        for (const { store } of this.entries.values()) void this.step('pump: uncaptured runs (start)', () => reconcileUncapturedRuns(store)).catch(() => { /* reported per run */ });
        for (const { store } of this.entries.values()) this.step('pump: stopping workers', () => {
            for (const work of store.state.workLog || [])
                if (work.status === 'stopping' && work.processId) {
                    try {
                        process.kill(-work.processId, 0);
                    }
                    catch (error) {
                        if ((error as NodeJS.ErrnoException).code === 'ESRCH') {
                            store.finishWork(work.id, 'interrupted', work.elapsedMs);
                            for (const claim of store.activeClaims().filter(claim => work.claimId ? claim.id === work.claimId : claim.work.id === work.requestId || claim.work.id === `ticket:${work.ticket}`)) {
                                const owns = (other: typeof work) => other.claimId ? other.claimId === claim.id : other.requestId === claim.work.id || claim.work.id === `ticket:${other.ticket}`;
                                if (!claim.stoppingObservationError && !claim.stoppingGroups?.length && !store.state.workLog?.some(other => other.id !== work.id && owns(other) && ['running', 'stopping'].includes(other.status)))
                                    store.finishClaim(claim.id, 'interrupted');
                            }
                        }
                    }
                }
        });
        for (const {store} of this.entries.values()) {
            this.step('pump: stopping claims', () => reconcileStoppingClaims(store));
            if (!fenced) this.step('pump: ordinary releases', () => { for (const feature of store.state.features || []) { const owner=this.sessions.forProject(store,feature.sourceTicket).ownership; offerOrdinaryRelease(store,feature,{status:owner.status==='clear'?'clear':owner.status==='owned'?'owned':'unknown',reason:owner.detail}); } });
        }
        if (fenced) return;
        const entries = [...this.entries.values()];
        const queues = (lane: string) => {
            const queues = entries.map(entry => ({ store: entry.store, items: this.step(`pump: projection ${lane}`, () => this.projection(entry, lane)) }));
            const report = lane === 'cto' ? this.step('pump: pending CTO report', () => this.dailyCTO.pending()) : undefined;
            if (report && queues[0])
                queues[0].items.push({ store: entries[0].store, work: { projectId: entries[0].store.project.id, kind: 'daily-cto', id: report.id }, stage: 'daily-cto', rank: 3, enqueuedAt: report.collectedAt, eligibility: { state: 'runnable', reason: 'Daily all-project assessment is due', owner: 'Avery', nextCheckAt: null }, identity: () => String(this.control.get(report.id)?.revision), execute: () => this.dailyCTO.pump(report), allowPaused: true });
            return queues;
        };
        // Independent lanes are reserved synchronously before any model is invoked.
        const stopping = (lane: import('../../src/shared').ExecutionLane) => this.step(`pump: stopping ${lane}`, () =>
            [...this.entries.values()].some(entry => entry.store.activeClaims().some(claim => claim.status === 'stopping' && (claim.lane || 'delivery') === lane)
                || entry.store.state.workLog?.some(work => work.status === 'stopping' && (work.lane || (work.role === 'cto' ? 'cto' : work.role === 'it' ? 'it' : work.role === 'knowledge' ? 'knowledge' : 'delivery')) === lane)));
        for (const entry of entries) this.step('pump: assessment work', () => maintainAssessmentWork(entry));
        let occupied = false;
        const schedule = (lane: string, scheduler: Scheduler) => {
            const items = queues(lane);
            occupied ||= items.some(q => q.items.some(i => i.eligibility.state === 'runnable'));
            return this.step(`pump: schedule ${lane} (start)`, () => scheduler.pump(items, lane === 'delivery' ? () => stopping(lane) : undefined));
        };
        await Promise.allSettled([stopping('cto') ? Promise.resolve() : schedule('cto', this.ctoScheduler), stopping('it') ? Promise.resolve() : schedule('it', this.itScheduler), schedule('operations', this.operationsScheduler), stopping('knowledge') ? Promise.resolve() : schedule('knowledge', this.knowledgeScheduler), stopping('delivery') ? Promise.resolve() : schedule('delivery', this.scheduler)]);
        await scheduleInitiative(this, occupied);
    }
}

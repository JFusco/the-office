import historicalProject from '../../src/contracts/historical-project.json' with { type: 'json' };
import historicalInstallation from './historical-installation.json' with { type: 'json' };
import type { OfficeProject } from '../../src/shared';
import type { LegacyJiraConnection } from './local-config';
import { legacyProjectPrompt } from './legacy-project-prompt';

/** Delivery stages whose start moves the Jira issue to a status. */
export type JiraStatusStage = 'understand' | 'code-review' | 'repair-review' | 'preview' | 'qa' | 'retest';

/** One project's Jira connection and workflow, resolved at start-up. */
export interface JiraBinding {
    site: string;
    cloudId: string;
    /** Jira accountId used for assignment and actor checks. */
    account: string;
    /** Keychain account of this project's Jira API token; absent for the legacy single-account Jira entry. */
    credentialAccount?: string;
    /** Saved TWG login profile for this project's Jira calls; absent means TWG's default login. */
    twgProfile?: string;
    projectKey: string;
    board: number;
    /** When present, this list replaces board membership as the intake source. */
    intakeListUrl?: string;
    statuses: {
        intake: readonly { name: string; id: string }[];
        stages: Readonly<Record<JiraStatusStage, string>>;
        readyForStaging: string;
        blocked: string;
        /** The status of a ticket verified on staging with its promotion pull request open. Absent: the Office moves nothing after staging. */
        readyForProduction?: string;
        /** The status of a ticket and its sub-tasks once it is in production. */
        done?: string;
    };
}

/** One project's Azure DevOps connection and the staging deployment the Office observes. */
export interface AzureBinding {
    organization: string;
    project: string;
    repositoryId: string;
    deployment: {
        environment: string;
        subscription: string;
        resourceGroup: string;
        containerApp: string;
        container: string;
        healthPath: string;
        /** `cos`: 2xx plus the COS health JSON; `http-ok`: 2xx only. */
        healthy: 'cos' | 'http-ok';
    };
    /** Where a change goes after staging: the branch promoted to and the pipeline that deploys it. Absent: the Office stops at staging. */
    production?: { branch: string; pipeline: string };
}

/** The project-specific text and values a delivery assignment renders. */
export interface PromptBinding {
    /** The AUTHORITY sentences of a delivery assignment. */
    authority: string;
    /** The BROWSER PREVIEW ONLY guidance; empty renders no preview line. */
    preview: string;
    /** Whether documented HTML is an allowed Jira format when ADF is unavailable. */
    htmlFallback: boolean;
    /** PM-managed statuses an intake ticket may move through without stopping work, in order. */
    preflightStatuses: readonly string[];
    /** What an assignment's REPOSITORY line serializes. Never credentials. */
    repository: Readonly<object>;
}

export interface ProjectBindings { jira: JiraBinding; azure: AzureBinding; prompt: PromptBinding }

function frozen<T>(value: T): T {
    if (value && typeof value === 'object' && !Object.isFrozen(value)) { Object.values(value).forEach(frozen); Object.freeze(value); }
    return value;
}

/**
 * Historical Jira and Azure bindings: its connection comes from the original installation’s top-level connection, and its
 * workflow and deployment values are the ones that were written into the code.
 */
export function legacyProjectBindings(connection: LegacyJiraConnection): ProjectBindings {
    return frozen({
        jira: {
            site: connection.site, cloudId: connection.cloudId, account: connection.account, projectKey: historicalProject.key, board: connection.board,
            ...(connection.intakeListUrl === undefined ? {} : { intakeListUrl: connection.intakeListUrl }),
            statuses: {
                intake: [{ name: 'To Do', id: '10000' }, { name: 'Open', id: '1' }],
                stages: { understand: 'In Progress', 'code-review': 'Code Review', 'repair-review': 'Code Review', preview: 'Ready for QA', qa: 'QA', retest: 'QA' },
                readyForStaging: 'Ready for Staging',
                blocked: 'Blocked',
                readyForProduction: 'Ready for Production',
                done: 'Done',
            },
        },
        azure: {
            organization: connection.organization, project: connection.project, repositoryId: connection.repositoryId,
            deployment: { ...historicalInstallation.staging, healthy: 'cos' },
            production: { branch: 'production', pipeline: 'prod-deploy' },
        },
        prompt: legacyProjectPrompt(connection),
    });
}

/** Bindings by project id: every Azure project with explicit blocks, and the original project when it only has a top-level connection. */
export function projectBindings(projects: readonly Pick<OfficeProject, 'id' | 'provider'>[], connection: LegacyJiraConnection, explicit: ReadonlyMap<string, ProjectBindings> = new Map()): ReadonlyMap<string, ProjectBindings> {
    return new Map(projects.filter(project => project.provider === 'azure' && (project.id === historicalProject.id || explicit.has(project.id))).map(project => [project.id, explicit.get(project.id) ?? legacyProjectBindings(connection)] as const));
}

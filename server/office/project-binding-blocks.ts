import historicalProject from '../../src/contracts/historical-project.json' with { type: 'json' };
import type { z } from 'zod';
import type { LegacyJiraConnection } from './local-config';
import { legacyProjectBindings, type ProjectBindings } from './project-bindings-config';
import { projectListScope } from '../jira-azure/intake-scope';
import { azureSchema, jiraSchema } from './binding-block-schemas';
import { parseOwnBindingBlocks, type OwnBindingBlocks } from './own-binding-blocks';
import { parsed } from './parse-config-block';

/** The original project's explicit `jira` and `azure` blocks, validated against the original installation’s connection. */
export interface LegacyBindingBlocks { jira: z.infer<typeof jiraSchema>; azure: z.infer<typeof azureSchema> }
/** A project's validated explicit blocks: the original project's, or another Jira/Azure project's own (with `prompt`). */
export type BindingBlocks = LegacyBindingBlocks | OwnBindingBlocks;

/** Independently bound projects supply their own workflow, credentials and prompt authority.
 * The original installation may extend its connection only when both destinations match. */
export function parseBindingBlocks(project: { id: string; provider: string; jira?: unknown; azure?: unknown; prompt?: unknown }, connection: LegacyJiraConnection | undefined): BindingBlocks | undefined {
    const fail = (reason: string): never => { throw new Error(`Project "${project.id}": ${reason}`); };
    const hasJira = 'jira' in project, hasAzure = 'azure' in project, hasPrompt = 'prompt' in project;
    if (project.provider === 'azure' && project.id !== historicalProject.id) return parseOwnBindingBlocks(project);
    if (!hasJira && !hasAzure && !hasPrompt) return undefined;
    if (project.provider !== 'azure') fail(`${hasJira ? 'jira' : hasAzure ? 'azure' : 'prompt'} is only supported for provider "azure"`);
    if (hasPrompt) fail('prompt requires the rules phase');
    if (hasJira !== hasAzure) fail('jira and azure must be supplied together');
    const jira = parsed(project.id, 'jira', jiraSchema, project.jira), azure = parsed(project.id, 'azure', azureSchema, project.azure);
    if (jira.statuses !== undefined) fail('jira.statuses requires the rules phase');
    if (jira.projectKey !== historicalProject.key) fail(`jira.projectKey other than "${historicalProject.key}" requires the rules phase`);
    if (jira.intakeListUrl === undefined && !(jira.board! > 0)) fail('jira.board must be a positive integer when jira.intakeListUrl is absent');
    try { projectListScope({ site: jira.site, board: jira.board ?? 0, account: jira.account, intakeListUrl: jira.intakeListUrl, projectKey: historicalProject.key }); }
    catch { fail('jira.intakeListUrl must be the configured site\'s project list for the configured assignee'); }
    if (!connection) fail(`jira and azure require the legacy ${historicalProject.id} block until the rules phase`);
    const legacy: [string, unknown, unknown][] = [
        ['jira.site', jira.site, connection!.site], ['jira.cloudId', jira.cloudId, connection!.cloudId], ['jira.account', jira.account, connection!.account],
        ['jira.board', jira.board ?? connection!.board, connection!.board], ['jira.intakeListUrl', jira.intakeListUrl, connection!.intakeListUrl],
        ['azure.organization', azure.organization, connection!.organization], ['azure.project', azure.project, connection!.project], ['azure.repositoryId', azure.repositoryId, connection!.repositoryId],
    ];
    for (const [path, value, before] of legacy)
        if (value !== before) fail(`${path} conflicts with legacy ${historicalProject.id}.${path.split('.')[1]}`);
    return { jira, azure };
}

/** The resolved bindings for explicit blocks: the legacy workflow values with the configured connection, profile, credential and deployment. */
export function explicitBindings(connection: LegacyJiraConnection, blocks: LegacyBindingBlocks): ProjectBindings {
    const legacy = legacyProjectBindings(connection), { jira, azure } = blocks, deployment = azure.deployment;
    return Object.freeze({
        jira: Object.freeze({
            ...legacy.jira,
            ...(jira.twgProfile === undefined ? {} : { twgProfile: jira.twgProfile }),
            ...(jira.credentialAccount === undefined ? {} : { credentialAccount: jira.credentialAccount }),
        }),
        azure: Object.freeze({
            ...legacy.azure,
            deployment: Object.freeze({
                environment: deployment.environment ?? 'staging', subscription: deployment.subscription, resourceGroup: deployment.resourceGroup,
                containerApp: deployment.containerApp, container: deployment.container ?? deployment.containerApp,
                healthPath: deployment.healthPath ?? '/api/health', healthy: deployment.healthy,
            }),
        }),
        prompt: legacy.prompt,
    });
}

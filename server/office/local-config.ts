import historicalProject from '../../src/contracts/historical-project.json' with { type: 'json' };
import { assertAlertAssessors, type AlertAssessor } from './alert-assessors';
import { assertQuotaSettings, type QuotaSetting } from '../workers/quota/routes';
import { assertWriterRoutes, type WriterRoute } from '../workers/writer-route-config';
import { AUTO_ADOPT_BOTS } from '../delivery/intake/dependency-bots/effective-auto-adopt';
import { projectListScope } from '../jira-azure/intake-scope';
import { assertFeaturePlanningConfig, type FeaturePlanningBindings } from '../features/progression/policy';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { OfficeProject } from '../../src/shared';
import { GOAL_EVIDENCE_LIMITS, goalEvidencePath } from '../leadership/goal-evidence';
import { assertModelOverrides, type ModelOverrides } from '../telemetry/model-routes';
import { parseProjectPolicy, type ProjectPolicyInput } from './project-policy-config';
import { parseBindingBlocks, type BindingBlocks } from './project-binding-blocks';
import { assertUniqueProjectKeys } from './jira-project-keys';
import { parseGitHubApp, type GitHubAppConfig } from '../github/identity/app-config';
/** A project entry as written in office-config.json. `policy`, `jira`, `azure` and `prompt` configure start-up and never reach the saved project. */
export type ProjectInput = OfficeProject & { policy?: ProjectPolicyInput; jira?: unknown; azure?: unknown; prompt?: unknown; bindingBlocks?: BindingBlocks };
export interface LegacyJiraConnection {
    goalEvidencePaths?: string[];
    site: string;
    cloudId: string;
    board: number;
    /** Explicit replacement for a removed Jira board; no automatic fallback. */
    intakeListUrl?: string;
    account: string;
    repo: string;
    organization: string;
    project: string;
    repository: string;
    repositoryId: string;
    target: string;
}
/** Optional observation input fails off. Match the projects used by the running Office. */
export function recoveryReadProject(value: unknown, projects: readonly Pick<OfficeProject, 'id' | 'provider'>[]) {
    if (!value || typeof value !== 'object' || Array.isArray(value) || Object.keys(value).length !== 1 || !Object.hasOwn(value, 'project'))
        return;
    const { project } = value as { project: unknown };
    if (typeof project === 'string' && projects.some(candidate => candidate.id === project && candidate.provider === 'github'))
        return project;
}
export interface LocalBindings {
    recoveryReadAttribution?: unknown;
    featurePlanning?: FeaturePlanningBindings;
    legacyJira?: LegacyJiraConnection;
    projects?: ProjectInput[];
    holds?: Record<string, string>;
    legacyAutomation?: string;
    /** Cross-project delivery stages that may run at once (1..3); absent means 1. */
    delivery?: { alertAssessors?: AlertAssessor[]; concurrency?: number; writerRoutes?: WriterRoute[]; quotaRoutes?: QuotaSetting[] };
    /** Per-role Codex model and effort pins; absent roles use the built-in routes. */
    models?: ModelOverrides;
    /** The Office GitHub App's public identifiers and write routes; absent means every route selects the operator. */
    githubApp?: GitHubAppConfig;
}
export function localBindings(dataRoot: string): LocalBindings {
    if (process.env.VITEST || process.env.NODE_ENV === 'test')
        return {};
    const path = resolve(dataRoot, 'office-config.json');
    if (!existsSync(path))
        return {};
    const raw = JSON.parse(readFileSync(path, 'utf8'));
    const previous = raw[historicalProject.id];
    if (previous !== undefined && raw.legacyJira !== undefined)
        throw new Error('Configure only one legacy Jira connection');
    const { [historicalProject.id]: originalConnection, ...settings } = raw;
    const config: LocalBindings = originalConnection === undefined ? settings : { ...settings, legacyJira: originalConnection };
    if (config.projects && (!Array.isArray(config.projects) || config.projects.some(project => !project.id || !project.name || !['github', 'azure'].includes(project.provider) || !project.repo || !project.repository || !project.target) || new Set(config.projects.map(project => project.id)).size !== config.projects.length))
        throw new Error('Local project bindings are incomplete or duplicated');
    for (const project of config.projects || [])
        if ('policy' in project) project.policy = parseProjectPolicy(project, project.policy);
    if (config.legacyJira && (typeof config.legacyJira.board !== 'number' || ['site', 'cloudId', 'account', 'repo', 'organization', 'project', 'repository', 'repositoryId', 'target'].some(key => typeof config.legacyJira![key as keyof LegacyJiraConnection] !== 'string' || !config.legacyJira![key as keyof LegacyJiraConnection])))
        throw new Error('Local Jira/Azure binding is incomplete');
    if (config.legacyJira) projectListScope({ ...config.legacyJira, projectKey: historicalProject.key });
    // The original project and its top-level connection name one destination; code reads it from the project.
    for (const project of config.projects || [])
        if (config.legacyJira && project.id === historicalProject.id && project.provider === 'azure')
            for (const field of ['repo', 'repository', 'target'] as const)
                if (project[field] !== config.legacyJira[field]) throw new Error(`Project "${project.id}": ${field} conflicts with legacy ${historicalProject.id}.${field}`);
    for (const project of config.projects || [])
        if (project.checks !== undefined && (!Array.isArray(project.checks) || !project.checks.length || project.checks.length > 8 || project.checks.some(check => !check || typeof check.name !== 'string' || !/^[\w:.-]{1,60}$/.test(check.name) || !Array.isArray(check.command) || !check.command.length || check.command.some(part => typeof part !== 'string' || !part) || check.timeoutMs !== undefined && (!Number.isInteger(check.timeoutMs) || check.timeoutMs < 1000 || check.timeoutMs > 60 * 60000))))
            throw new Error('Project checks must be named argv commands with an optional timeout');
    for (const project of config.projects || [])
        if (project.autoAdopt !== undefined && (project.provider !== 'github' || !Array.isArray(project.autoAdopt) || project.autoAdopt.some(bot => !(AUTO_ADOPT_BOTS as readonly string[]).includes(bot)) || new Set(project.autoAdopt).size !== project.autoAdopt.length))
            throw new Error('Project autoAdopt must list unique supported dependency bots on a GitHub project');
    // Always assigned, so a raw `bindingBlocks` key in the file can never bypass validation.
    // A block this build cannot honor stops start-up; it is never ignored or saved.
    for (const project of config.projects || [])
        project.bindingBlocks = parseBindingBlocks(project, config.legacyJira);
    assertUniqueProjectKeys(config.projects || []);
    assertModelOverrides(config.models);
    assertFeaturePlanningConfig(config.featurePlanning);
    if (config.githubApp !== undefined) config.githubApp = parseGitHubApp(config.githubApp, config.projects);
    if (config.delivery !== undefined && (!config.delivery || typeof config.delivery !== 'object' ||
        Array.isArray(config.delivery) || Object.keys(config.delivery).some(key => !['concurrency','writerRoutes','quotaRoutes','alertAssessors'].includes(key))))
        throw new Error('Delivery concurrency and writerRoutes require a supported delivery configuration');
    assertAlertAssessors(config.delivery?.alertAssessors,config.projects);
    assertWriterRoutes(config.delivery?.writerRoutes);
    assertQuotaSettings(config.delivery?.quotaRoutes);
    for (const route of config.delivery?.writerRoutes || []) {
        if (config.projects && !config.projects.some(p => p.id === route.project && p.provider === 'github' && p.repository === route.repository))
            throw new Error('Delivery writer route does not match a configured GitHub project');
    }
    const concurrency = config.delivery?.concurrency;
    if (config.delivery !== undefined && (typeof config.delivery !== 'object' || config.delivery === null || concurrency !== undefined && (!Number.isInteger(concurrency) || concurrency < 1 || concurrency > 3)))
        throw new Error('Delivery concurrency must be an integer from 1 to 3');
    for (const value of [config.legacyJira, ...(config.projects || [])]) {
        const paths = value?.goalEvidencePaths;
        if (paths !== undefined && (!Array.isArray(paths) || paths.length > GOAL_EVIDENCE_LIMITS.paths || paths.some(path => !goalEvidencePath(path)) || new Set(paths).size !== paths.length))
            throw new Error('Goal evidence paths must be a bounded unique Markdown allowlist');
    }
    return config;
}

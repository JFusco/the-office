import type { ModelRoute } from '../telemetry/model-routes';
import type { RepairRoute } from '../telemetry/repair-routes';

/** Only the repair checkout is supplied. No resumes, user-configured tools or approval escalation. */
export function codexRepairArguments(route: RepairRoute, schemaPath: string, cwd: string) {
    if (route.provider !== 'codex') throw new Error('Unexpected Codex repair route');
    return [...invocation(schemaPath, cwd, route), '--ignore-user-config', '--ignore-rules',
        '--sandbox', route.readOnly ? 'read-only' : 'workspace-write',
        '-c', 'approval_policy="never"', '-c', 'web_search="disabled"', '-c', 'agents.enabled=false',
        '-c', 'features.multi_agent=false', '-c', 'features.multi_agent_v2=false', '-'];
}

function invocation(schemaPath: string, cwd: string, route?: Pick<ModelRoute, 'model' | 'effort'>) {
    const args = ['exec', '--json', '--skip-git-repo-check', '--color', 'never', '--output-schema', schemaPath, '--cd', cwd];
    // Exactly one model and one effort, so a run never silently inherits ~/.codex/config.toml.
    if (route) args.push('--model', route.model, '-c', `model_reasoning_effort="${route.effort}"`);
    return args;
}

/** Keep native exec streaming; this change deliberately introduces no App Server. */
export function codexArguments(schemaPath: string, cwd: string, readOnly: boolean, route?: Pick<ModelRoute, 'model' | 'effort'>, sourceReviewDeny?: string): string[] {
    const args = invocation(schemaPath, cwd, route);
    if (sourceReviewDeny !== undefined) {
        if (!readOnly || !route) throw new Error('Restricted source review requires an explicit Codex reader route');
        return [...args, '--ignore-user-config', '--ignore-rules',
            '-c', 'default_permissions="office_source_review"',
            '-c', `permissions.office_source_review={extends=":read-only",filesystem={${JSON.stringify(sourceReviewDeny)}="deny"}}`,
            '-c', 'approval_policy="never"', '-c', 'web_search="disabled"',
            '-c', 'agents.enabled=false', '-c', 'features.multi_agent=false', '-c', 'features.multi_agent_v2=false'];
    }
    return readOnly ? [...args, '--sandbox', 'read-only', '-c', 'approval_policy="on-request"', '-c', 'approvals_reviewer="auto_review"'] : [...args, '--approve-for-me'];
}

export function codexDiscussionArguments(schemaPath: string, cwd: string, route: Pick<ModelRoute,'model'|'effort'>) {
    const disabled = ['apps','shell_tool','unified_exec','in_app_browser','multi_agent','multi_agent_v2'];
    return [...invocation(schemaPath,cwd,route),'--ignore-user-config','--ignore-rules','--sandbox','read-only',
        '-c','approval_policy="never"','-c','web_search="disabled"','-c','agents.enabled=false',
        ...disabled.flatMap(name=>['-c','features.'+name+'=false'])];
}

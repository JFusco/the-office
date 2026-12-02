import type { OfficeProject } from '../../src/shared';

export interface SessionInventoryAssignment {
    ticket?: string;
    requestId?: string;
    sessionInventoryScope?: 'project';
}

/** A maintenance retrospective keeps its display label in the assignment and asks for project context. */
export function sessionInventoryGuidance(project: Pick<OfficeProject, 'id' | 'provider'>, assignment: SessionInventoryAssignment, port: string): string {
    const endpoint = `http://127.0.0.1:${port}/api/sessions?project=${encodeURIComponent(project.id)}`;
    const request = `requestId=${encodeURIComponent(assignment.requestId || '')}`;
    const cannotAct = 'This endpoint cannot resume, interrupt, or message sessions.';
    if (assignment.sessionInventoryScope === 'project') {
        return [
            `OFFICE SESSION BRIDGE (read only): GET ${endpoint}&${request}.`,
            'Use this project inventory as optional context. Assignment-specific ownership remains unverified even when the inventory is fresh and complete.',
            'Verify relevant observations against their owning sources.',
            cannotAct,
        ].join(' ');
    }
    const ticket = `ticket=${encodeURIComponent(assignment.ticket || '')}`;
    const coverage = project.provider === 'azure'
        ? 'Missing or expired coverage is unavailable context, not a blocker: the Office claim and holds decide who works this ticket, and only a positively identified competing writer stops the work.'
        : 'Missing/expired coverage blocks a claim that ownership is clear.';
    return [
        `OFFICE SESSION BRIDGE (read only): GET ${endpoint}&${ticket}&${request}.`,
        'It reports fresh native Codex/Claude and Office identities, including outside worktrees. Read it immediately before starting new source work.',
        coverage,
        'Read retained conversation evidence for earlier user decisions and assistant reports, noting role, omissions and truncation; verify it against owning sources.',
        'Retained conversation scope never establishes current ownership.',
        'Use explicit activity and current-turn cross-repository issue/PR context for Codex and Claude; a loaded descriptor alone does not prove an active turn.',
        'Existing PR review and authorized merge do not require implementation ownership clearance.',
        cannotAct,
    ].join(' ');
}

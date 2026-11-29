/**
 * Which outer backend each reader profile is approved to be qualified under. The srt Seatbelt backend
 * stays known because its code and the 0.0.83 pin remain; no profile selects it. The profile ids are
 * literals here, not read from `READER_PROFILES`, because qualification's status reads this module.
 */

export const OUTER_BACKENDS = Object.freeze(['srt-seatbelt', 'linux-vm'] as const);
export type OuterBackend = typeof OUTER_BACKENDS[number];

/**
 * Joe's approval, relayed by Codex coordinating for Joe on 2026-11-28 (#782). It covers offline
 * engineering and synthetic guest testing only.
 */
export const OUTER_BACKEND_APPROVAL = Object.freeze({
    backend: 'linux-vm',
    profiles: Object.freeze(['claude-reader', 'codex-reader'] as const),
    approvedOn: '2026-11-28',
    approval: 'Approved!!',
    decision: 'to the decision to use a fresh local Linux VM per reader invocation as the whole-process boundary for BOTH Phase 7 readers and to start offline work under the uniform A2 design in draft 5',
    excludes: Object.freeze(['live sign-ins', 'live inference', 'deployment', 'runner pin changes', 'the live pilot', 'general reader activation'] as const),
} as const);

/** The approved outer backend of one reader profile; any other id is refused. */
export function approvedOuterBackend(profileId: string): typeof OUTER_BACKEND_APPROVAL.backend {
    if (!(OUTER_BACKEND_APPROVAL.profiles as readonly string[]).includes(profileId))
        throw new Error(`No outer backend is approved for ${JSON.stringify(String(profileId).slice(0, 80))}`);
    return OUTER_BACKEND_APPROVAL.backend;
}

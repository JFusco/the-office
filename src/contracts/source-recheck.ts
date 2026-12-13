/** A later, read-only comparison. Original checkpoint and run statuses stay unchanged. */
export interface SourceRecheck {
    packetId: string;
    sha256: string;
    latest: { run: number; attempt: number; revision: string };
    issueCount: number;
    checkedAt: string;
    /** Exact historical baseline omissions left open for source review. */
    gaps: { issue: number; key: string; priorRun: string; priorSha256: string }[];
    /** Binds this comparison to one exact failed run and checkpoint. */
    proof: string;
}

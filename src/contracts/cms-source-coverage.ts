export const CMS_COVERAGE_SOURCE = {
    projectId: 'cms-field-vocabulary',
    id: 'optimizely-paas.release-notes-index',
    label: 'Optimizely CMS 12 release notes index',
    url: 'https://docs.optimizely.com/cms-12/release-notes',
    report: 'cms12-release-index-zero-entries-v1',
} as const;

export type CmsSourceCoverageReport = typeof CMS_COVERAGE_SOURCE.report;

export interface CmsSourceCoverageMode {
    version: 1;
    origin: 'manual' | 'checkpoint';
}

export function cmsSourceCoverageProject(project: { id: string; provider: string }) {
    return project.id === CMS_COVERAGE_SOURCE.projectId && project.provider === 'github';
}

export function cmsSourceCoverageMode(value: unknown): value is CmsSourceCoverageMode {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
    const mode = value as Partial<CmsSourceCoverageMode>;
    return Object.keys(mode).length === 2 && mode.version === 1 &&
        (mode.origin === 'manual' || mode.origin === 'checkpoint');
}

export interface CmsSourceHandoffView {
    issue: { number: number; url: string };
    assignee: string;
    verifiedAt: string;
    observedAt: string[];
}

export interface CmsSourceCoverageView {
    id: string;
    source: { label: string; url: string };
    contributions: { runId: string; observedAt: string }[];
}

import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { projectById } from '../../../server/office/projects';
import { initialSnapshot } from '../../../server/store/store';
import { CMS_COVERAGE_SOURCE } from '../../../src/contracts/cms-source-coverage';
import { CmsSourceCoverageCard } from '../../../src/work/CmsSourceCoverageCard';
import { GitHubPanel } from '../../../src/work/GitHubPanel';

test('the Maintenance drawer keeps the unverified, unassigned reports visible after a newer daily run', () => {
    const project = projectById(CMS_COVERAGE_SOURCE.projectId);
    const contributions = [
        { runId: 'd317dba0-16ea-4db9-be73-0c931d40bf31', observedAt: '2026-11-23T21:05:00.000Z' },
        { runId: 'd317dba0-16ea-4db9-be73-0c931d40bf32', observedAt: '2026-11-30T21:05:00.000Z' },
    ];
    const snapshot = {
        ...initialSnapshot(), project,
        maintenance: {
            runs: [{ id: 'daily', weekly: false, status: 'completed' as const, stage: 'complete',
                requestedAt: '', startedAt: '', endedAt: '', error: '', steps: [] }],
            ledger: '', lastDaily: '', lastWeekly: '',
            cmsSourceCoverage: { id: 'grouped-report', source: { label: CMS_COVERAGE_SOURCE.label, url: CMS_COVERAGE_SOURCE.url }, contributions },
        },
    };
    const html = renderToStaticMarkup(createElement(GitHubPanel, { snapshot, act: () => {}, busy: false }));
    expect(html).toContain('completed · complete');
    expect(html).toContain('Reported coverage gap');
    expect(html).toContain('Unverified · Unassigned');
    expect(html).toContain('independently authenticated raw captures');
    expect(html).toContain('pinned extractor');
    expect(html).toContain('existing issue and current assignment');
    expect(html).toContain(CMS_COVERAGE_SOURCE.url);
    for (const row of contributions) {
        expect(html).toContain(row.runId);
        expect(html).toContain(row.observedAt);
    }
    expect(renderToStaticMarkup(createElement(CmsSourceCoverageCard))).toBe('');
});

test('the Maintenance drawer renders a first dated source handoff independently of any weekly run', () => {
    const project = projectById(CMS_COVERAGE_SOURCE.projectId);
    const issueUrl = 'https://github.com/JFusco/cms-field-vocabulary/issues/123';
    const snapshot = {
        ...initialSnapshot(), project,
        maintenance: {
            runs: [], ledger: '', lastDaily: '', lastWeekly: '',
            cmsSourceHandoff: { issue: { number: 123, url: issueUrl }, assignee: 'fictional-maintainer',
                verifiedAt: '2026-12-02T21:00:00.000Z', observedAt: ['2026-12-02T20:00:00.000Z'] },
        },
    };
    const html = renderToStaticMarkup(createElement(GitHubPanel, { snapshot, act: () => {}, busy: false }));
    expect(html).toContain('Verified source coverage gap');
    expect(html).toContain(CMS_COVERAGE_SOURCE.label);
    expect(html).toContain(issueUrl);
    expect(html).toContain('GitHub listed fictional-maintainer');
    expect(html).toContain('2026-12-02T21:00:00.000Z');
    expect(html).toContain('2026-12-02T20:00:00.000Z');
    expect(html).not.toContain('Unverified · Unassigned');
});

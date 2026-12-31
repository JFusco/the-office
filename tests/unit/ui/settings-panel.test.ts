import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { SettingsPanel } from '../../../src/office/settings/SettingsPanel';
import { TriageForm } from '../../../src/office/settings/TriageForm';
import { MergeCloseoutForm } from '../../../src/office/settings/MergeCloseoutForm';
import { SlackNoticesForm } from '../../../src/office/settings/SlackNoticesForm';
import { TimeForm } from '../../../src/office/settings/TimeForm';
import { OFFICE_PREFERENCE_DEFAULTS } from '../../../src/shared';

const coordination = { enabled: true, checkpoints: [], listener: { lastCheckedAt: '', nextCheckAt: '', error: '', assigned: [], reviews: [] } };
const snap = (provider: 'azure' | 'github', mode: 'live' | 'demo' = 'live', extra: object = {}) => ({ mode, project: { id: provider === 'azure' ? 'cec' : 'brain', name: provider === 'azure' ? 'CEC' : 'Brain', provider }, coordination: { ...coordination, triage: { enabled: true, assignee: 'FixtureUser', generation: 1 }, ...extra }, github: { board: { lanes: ['Ready', 'Approved'] } } }) as any;
const controller = { preferences: { ...OFFICE_PREFERENCE_DEFAULTS }, displayed: { ...OFFICE_PREFERENCE_DEFAULTS }, pending: '' as const, feedback: null, writable: true, save: async () => { } };
const panel = (snapshot: any) => renderToStaticMarkup(createElement(SettingsPanel, { snapshot, preferences: controller, osReduced: false }));

test('orders the Office, configuration and project blocks and shows PR closeout only for GitHub', () => {
    const github = panel(snap('github')), azure = panel(snap('azure'));
    const order = ['data-settings-block="office"', 'data-settings-block="sound"', 'data-settings-block="configuration"', 'data-settings-block="project"'].map(marker => github.indexOf(marker));
    expect(order.every((index, i) => index > 0 && (i === 0 || index > order[i - 1]))).toBe(true);
    expect(github).toContain('Project · Brain'); expect(github).toContain('Office PR closeout');
    expect(azure).toContain('Project · CEC'); expect(azure).not.toContain('Office PR closeout');
    for (const html of [github, azure]) for (const label of ['Save triage settings', 'Save Slack notifications', 'Save goal notifications', 'Save time settings']) expect(html).toContain(label);
});
test('replaces project forms with a tour notice while Office preferences stay present', () => {
    const html = panel(snap('azure', 'demo'));
    expect(html).toContain('Project settings are unavailable during the illustrative tour');
    expect(html).not.toContain('Save triage settings');
    expect(html).toContain('Reduced motion');
});
test('project forms keep provider defaults, saved values, explanations and demo guards', () => {
    expect(renderToStaticMarkup(createElement(TriageForm, { snapshot: snap('github') }))).toContain('enters Backlog');
    expect(renderToStaticMarkup(createElement(TriageForm, { snapshot: snap('azure') }))).toContain('in To Do');
    expect(renderToStaticMarkup(createElement(TriageForm, { snapshot: snap('azure', 'live', { triage: { enabled: false, assignee: 'FixtureOwner', generation: 2 } }) }))).toContain('FixtureOwner');
    expect(renderToStaticMarkup(createElement(MergeCloseoutForm, { snapshot: snap('github') }))).toContain('No release or deployment is authorized');
    const slack = renderToStaticMarkup(createElement(SlackNoticesForm, { snapshot: snap('github', 'live', { notices: { policy: { enabled: true, recipients: 'assignee', workspace: 'Fixture workspace', mappings: '' }, entries: [] } }) }));
    expect(slack).toContain('value="Fixture workspace"'); expect(slack).toContain('No historical messages are sent');
    const local = renderToStaticMarkup(createElement(TimeForm, { snapshot: snap('github') }));
    expect(local).toContain('Track ticket time in the Office');
    expect(local).toContain('Update Est. Cost (USD)');
    expect(local).not.toContain('Time Spent (Hours)');
    const demo = renderToStaticMarkup(createElement(TimeForm, { snapshot: snap('azure', 'demo') }));
    expect(demo).not.toContain('Publish confirmed Jira effort');
    expect(demo.match(/disabled=""/g)?.length).toBeGreaterThanOrEqual(2);
});

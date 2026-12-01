import { expect, test } from 'vitest';
import { homedir } from 'node:os';
import { DATA } from '../../../../server/office/config';
import { maintenanceRoots, POLICIES, policyTemplate } from '../../../../server/workers/qualification/policy-templates';
import { templateFor } from '../../../../server/workers/maintenance-invocation';
import { DEFAULT_REGISTRY, ISOLATED_EDITOR_V2 } from '../../../../server/workers/maintenance-launch';

test('each policy maps to the one template the runtime launches, with the live Office data root and home protected', () => {
    expect(maintenanceRoots()).toEqual({ officeData: DATA, home: homedir() });
    for (const [policy, entry] of Object.entries(POLICIES)) {
        const template = policyTemplate(policy);
        expect(template).toEqual(templateFor(entry.provider, { kind: entry.kind, browser: entry.browser, isolation: entry.isolation,
            version: entry.version, registry: entry.version === 2 ? [] : DEFAULT_REGISTRY }, maintenanceRoots()));
        expect([template.policy, template.provider], policy).toEqual([policy, entry.provider]);
    }
    expect(() => policyTemplate('codex-editor')).toThrow(/Unknown policy/);
    expect(policyTemplate('claude-editor-isolated').network).toEqual({ allowed: DEFAULT_REGISTRY });
    const offline = policyTemplate(ISOLATED_EDITOR_V2);
    expect(offline.network).toEqual({ allowed: [] });
    expect(offline.settings).toMatchObject({ sandbox: { network: {
        strictAllowlist: true, allowedDomains: [], allowUnixSockets: [], allowLocalBinding: false,
    } } });
    expect(() => templateFor('claude', { kind: 'editor', isolation: 'private', version: 2, registry: DEFAULT_REGISTRY }, maintenanceRoots()))
        .toThrow(/no worker network allowance/);
});

import { readFileSync } from 'node:fs';
import type { DisplaySpec } from '../../../server/incidents/display-spec';
import { DISPLAY_PROBE } from '../../../server/incidents/display-check';
import { sha } from '../../../server/store/readback-evidence';

/** Reconstruct the reviewed pair entirely in memory, on either side of each delivery. */
export function displaySources(spec: DisplaySpec) {
    const source = readFileSync(spec.file, 'utf8');
    let before: string, after: string;
    switch (spec.probe) {
        case DISPLAY_PROBE:
            before = source.replace(/^(    unclassified: .*\n)(    failed: .*\n)/m, '$2$1');
            after = before.replace(/^(    failed: .*\n)(    unclassified: .*\n)/m, '$2$1');
            break;
        case 'slack-activity-expiry-v1':
        case 'slack-activity-expiry-v2': {
            const insertion = [
                "        const detail = service.id === 'slack' && service.kind === 'activity'",
                "            ? service.detail.replace(/^Within the last 24 hours, a message /, 'The last recorded message ')",
                '            : service.detail;',
            ].join('\n') + '\n';
            before = source.replace(insertion, '').replace('? detail :', '? service.detail :');
            after = before.replace('        return { ...service,', insertion + '$&').replace('? service.detail :', '? detail :');
            break;
        }
        case 'build-observation-skew-v1': {
            const oldAge = "    const age = server + delta - Date.parse(build.observedAt || '');";
            const newAge = [
                "    const observed = Date.parse(build.observedAt || '');",
                '    const age = server + delta - observed;',
            ].join('\n');
            before = source.replace(newAge, oldAge).replace('observed > server + 2000', 'age < -2000');
            after = before.replace(oldAge, newAge).replace('age < -2000', 'observed > server + 2000');
            break;
        }
        default: throw Error('Missing display fixture');
    }
    if (sha(before) !== spec.before || sha(after) !== spec.after || source !== before && source !== after)
        throw Error('Unreviewed display bytes');
    return { before, after };
}

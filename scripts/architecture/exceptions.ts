import { z } from 'zod';
import type { Audit } from './audit';

// A behavioral test can exercise an operation through its public owner.
const reasons = z.record(z.string(), z.strictObject({
    test: z.string().min(1),
    reason: z.string().trim().min(1),
}));

export function indirectTests(raw: string, current?: Audit) {
    const entries = reasons.parse(JSON.parse(raw));
    const evidence = new Set<string>();
    for (const [path, { test }] of Object.entries(entries)) {
        evidence.add(path);
        // An old stale entry must not block the change that removes it.
        if (!current) continue;
        if (!current.modules.get(path)?.behavior || current.tested.has(path))
            throw new Error('Remove stale indirect test exception for ' + path);
        if (!current.testFiles.has(test)) throw new Error('Missing indirect unit test ' + test + ' for ' + path);
        const reachable = new Set([test]);
        for (const file of reachable) {
            for (const target of current.imports.get(file) ?? []) reachable.add(target);
            if (reachable.has(path)) break;
        }
        if (!reachable.has(path)) throw new Error(test + ' has no import path to ' + path);
    }
    return evidence;
}

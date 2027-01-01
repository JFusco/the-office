import { cycles } from './cycles';
import { resolver } from './dependencies';
import { moduleFacts } from './module-facts';
import type { Snapshot } from './snapshot';

export type Audit = ReturnType<typeof audit>;
export const sizeLimit = 300;

export function audit(files: Snapshot) {
    const resolve = resolver(files);
    const graph = new Map<string, string[]>(), imports = new Map<string, string[]>();
    const tested = new Set<string>(), violations = new Set<string>();
    const modules = new Map<string, ReturnType<typeof moduleFacts>>();
    const testFiles = new Set<string>();
    const bodies = new Map<string, string[]>();
    for (const [path, text] of files) {
        if (path.endsWith('.json') || path.endsWith('.yml')) continue;
        const facts = moduleFacts(path, text);
        const eager = new Set<string>(), runtime = new Set<string>();
        for (const ref of facts.dependencies) {
            if (path.startsWith('src/contracts/') && /^(react|react-dom)(\/|$)/.test(ref.specifier))
                violations.add(path + ' depends on ' + ref.specifier + ' in a shared contract');
            if (ref.typeOnly) continue;
            const target = resolve(path, ref.specifier);
            if (!target) continue;
            runtime.add(target);
            if (!ref.lazy) eager.add(target);
            if (facts.testCase) tested.add(target);
        }
        imports.set(path, [...runtime]);
        if (facts.test) {
            if (facts.testCase) testFiles.add(path);
            continue;
        }
        if (/(^|\/)(utils|helpers|services|types)\/|(^|\/)(utils|helpers)\.[cm]?[jt]sx?$/i.test(path))
            violations.add(path + ' needs a domain and responsibility-specific name');
        for (const name of facts.globals) violations.add(path + ' references browser global ' + name);
        for (const { body, line } of facts.bodies) {
            const sites = bodies.get(body) ?? [];
            sites.push(path + ':' + line);
            bodies.set(body, sites);
        }
        modules.set(path, facts);
        graph.set(path, [...eager]);
    }
    // Follow intermediate barrels outside src, including lazy imports. Only the first
    // edge entering server matters, even when many views reach the same bad edge.
    const seen = new Set<string>();
    function browser(path: string) {
        if (seen.has(path)) return;
        seen.add(path);
        for (const target of imports.get(path) ?? []) {
            if (target.startsWith('server/')) violations.add(path + ' loads ' + target + ' from browser code. Use import type for types.');
            else browser(target);
        }
    }
    for (const path of graph.keys()) if (path.startsWith('src/')) browser(path);
    const duplicates = [...bodies.values()].filter(sites => sites.length > 1);
    return { modules, graph, imports, tested, testFiles, violations, duplicates, cycles: cycles(graph) };
}

// Keep text and provider arguments out of evidence.
export function inventory(data: Audit) {
    const files = [...data.modules.values()].sort((a, b) => a.path.localeCompare(b.path));
    const names = (values: typeof files) => values.map(f => f.path);
    const counts = (metric: (f: typeof files[number]) => number, minimum = 1) =>
        Object.fromEntries(files.map(f => [f.path, metric(f)] as const).filter(([, n]) => n >= minimum).sort((a,b) => b[1]-a[1]));
    return {
        files: files.length, behavioral: files.filter(f => f.behavior).length,
        missingDirectTest: names(files.filter(f => f.behavior && !data.tested.has(f.path))),
        over300: counts(f => f.lines, sizeLimit + 1),
        branchPoints: counts(f => f.branches), staticDependencies: counts(f => data.graph.get(f.path)!.length),
        explicitAny: counts(f => f.any), cycles: data.cycles, duplicateBodies: data.duplicates,
        providerWrites: files.flatMap(f => f.writes.map(w => ({ path: f.path, ...w }))),
        sharedDefinitions: data.modules.get('src/shared.ts')?.definitions ?? [],
        violations: [...data.violations],
    };
}

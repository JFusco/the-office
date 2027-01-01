// Tarjan components identify every file that can load itself through static imports.
export function cycles(graph: Map<string, string[]>): string[][] {
    const index = new Map<string, number>(), low = new Map<string, number>();
    const active = new Set<string>(), stack: string[] = [], groups: string[][] = [];
    function visit(file: string) {
        const id = index.size;
        index.set(file, id);
        low.set(file, id);
        active.add(file);
        stack.push(file);
        for (const target of graph.get(file) ?? []) {
            if (!graph.has(target)) continue;
            if (!index.has(target)) {
                visit(target);
                low.set(file, Math.min(low.get(file)!, low.get(target)!));
            } else if (active.has(target)) {
                low.set(file, Math.min(low.get(file)!, index.get(target)!));
            }
        }
        if (low.get(file) !== id) return;
        const group: string[] = [];
        do {
            const member = stack.pop()!;
            active.delete(member);
            group.push(member);
        } while (group.at(-1) !== file);
        if (group.length > 1 || graph.get(file)?.includes(file)) groups.push(group.sort());
    }
    for (const path of graph.keys()) if (!index.has(path)) visit(path);
    return groups;
}

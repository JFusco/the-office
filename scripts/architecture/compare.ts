import { sizeLimit, type Audit } from './audit';
import { indirectTests } from './exceptions';

function additions(current: string[], before: string[]) {
    const remaining = [...before];
    return current.filter(item => {
        const index = remaining.indexOf(item);
        if (index < 0) return true;
        remaining.splice(index, 1);
        return false;
    });
}

export function compare(base: Audit, current: Audit, moved = new Map<string, string>(),
    currentExceptions = '{}', baseExceptions = '{}') {
    const errors = [...current.violations], review: string[] = [];
    const original = (path: string) => moved.get(path) ?? path;
    const indirect = indirectTests(currentExceptions, current);
    const former = indirectTests(baseExceptions);
    const oldDefinitions = base.modules.get('src/shared.ts')?.definitions ?? [];
    const definitions = current.modules.get('src/shared.ts')?.definitions ?? [];
    for (const item of additions(definitions, oldDefinitions))
        errors.push('src/shared.ts gained ' + item + '. Put new definitions in src/contracts/.');
    for (const item of additions(oldDefinitions, definitions))
        review.push('src/shared.ts lost ' + item + '. Check exports and existing readers.');

    const membership = new Map<string, string[]>();
    for (const group of base.cycles) for (const path of group) membership.set(path, group);
    for (const group of current.cycles) {
        const old = membership.get(original(group[0]));
        if (!old || group.some(path => !old.includes(original(path)))) {
            const added = group.filter(path => !membership.has(original(path)));
            errors.push('New or expanded static cycle (' + group.length + ' files): ' +
                (added.length ? added : group).join(', ') + '. Check re-exports and use import type for types.');
        } else {
            for (const path of group) {
                const previous = base.graph.get(original(path)) ?? [];
                for (const target of current.graph.get(path) ?? []) {
                    if (group.includes(target) && !previous.includes(original(target))) {
                        const edge = path + ' -> ' + target;
                        if (target === path) errors.push('New self-import ' + edge);
                        else review.push('New dependency inside existing cycle ' + edge);
                    }
                }
            }
        }
    }

    for (const [path, file] of current.modules) {
        const prior = base.modules.get(original(path));
        const hadTest = base.tested.has(original(path)) || former.has(original(path));
        if (file.behavior && !current.tested.has(path) && !indirect.has(path) && (!prior?.behavior || hadTest))
            errors.push(path + ' needs a focused unit test. Import the module or cite its indirect test in scripts/architecture/exceptions.json.');
        if (file.behavior && file.lines > sizeLimit && (!prior?.behavior || file.lines > prior.lines)) {
            const message = path + ' grew from ' + (prior?.lines ?? 0) + ' to ' + file.lines + ' lines.';
            if (!prior?.behavior || prior.lines <= sizeLimit) errors.push(message + ' Split by responsibility.');
            else review.push(message + ' Check that new behavior lives outside this large module.');
        }
        if (file.any > (prior?.any ?? 0)) review.push(path + ' added explicit any. Narrow the input.');
        const addedWrites = additions(file.writes.map(w => w.operation), prior?.writes.map(w => w.operation) ?? []);
        for (const operation of addedWrites) review.push(path + ' added ' + operation + '. Trace dispatch through Effects.');
    }
    for (const sites of current.duplicates) {
        const paths = sites.map(site => original(site.replace(/:\d+$/, '')));
        if (!base.duplicates.some(group => !additions(paths, group.map(site => site.replace(/:\d+$/, ''))).length))
            review.push('Check repeated logic in ' + sites.join(', '));
    }
    return { errors, review };
}

import { feed } from './feed';
import { gate } from './gate';
import { importer } from './importer';
import { invoice } from './invoice';
import { outbox } from './outbox';
import { panel } from './panel';
import { quiet } from './quiet';
import { rebalance } from './rebalance';
import { rollup } from './rollup';
import { search } from './search';

// Full proposed CommonJS sources, including the callers. No disk access or
// module loading in the launcher. The tests alone execute the fixed examples.
export const reviews = {
    M01: feed,
    M02: outbox,
    M03: panel,
    M04: gate,
    M05: invoice,
    M06: rollup,
    M07: search,
    M08: quiet,
    M09: rebalance,
    M10: importer,
} as const;

export const multiFileCases = Object.freeze(Object.keys(reviews).sort());

export function multiFileExcerpt(id: string) {
    if (!Object.hasOwn(reviews, id)) throw Error('Unknown multi-file review');
    const { change, contract, files, findings } = reviews[id as keyof typeof reviews];
    const source = Object.entries(files).map(([name, code]) => '// File ' + name + '\n' + code).join('\n\n');
    return [[change, contract].join('\n'), source, ...findings] as const;
}

import type { command } from '../../../server/workers/process';
import type { RepairBinding } from '../../../server/release/repair-binding';
import { AS_COMMITTED } from '../../../server/release/release-floor';
import { FROM, TO } from './deploy-world';

export const repair: RepairBinding = {
    incident: 'inc-0000000000000001', source: FROM, instance: 'instance-1',
    head: 'd'.repeat(40), tree: 'e'.repeat(40), merge: TO, review: 'f'.repeat(64),
    paths: ['src/health/Queue.tsx', 'tests/unit/ui/queue.test.ts'], repo: '/checkout',
};

export const rawDiff = repair.paths.map(path => ':100644 100644 ' + 'a'.repeat(40) + ' ' + 'b'.repeat(40) + ' M\0' + path + '\0').join('');

export function history(answers: Record<string, string> = {}): typeof command {
    return async (program, args, opts) => {
        if (program !== 'git' || opts?.cwd !== repair.repo || !opts.readOnly || opts.env !== AS_COMMITTED)
            throw Error('Unexpected command');
        if (Object.hasOwn(answers, args[0])) return answers[args[0]];
        switch (args[0]) {
            case 'remote': return 'https://github.com/JFusco/the-office.git';
            case 'rev-parse': return args[1] === '--is-shallow-repository' ? 'false' :
                args[2].startsWith('refs/') ? TO : args[2].slice(0, 40);
            case 'rev-list': return '';
            case 'show': return args.at(-1) === TO ? [TO, repair.tree, FROM, repair.head].join(' ') :
                [repair.head, repair.tree, FROM].join(' ');
            case 'diff-tree': return rawDiff;
            default: throw Error('Unexpected Git request');
        }
    };
}

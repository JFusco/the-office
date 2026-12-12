import { expect, test } from 'vitest';
import { RepairBinding, repairInvocation } from '../../../server/release/repair-binding';
import { PIN, TO } from './deploy-world';
import { OP } from './step-fixture';
import { repair } from './repair-fixture';

test('a separate controller verb binds all fields and forbids operator overrides', () => {
    const args = ['deploy-repair', TO, '--operation', OP, '--controller', PIN, JSON.stringify(repair)];
    expect(repairInvocation(args)).toEqual(repair);
    for (const operation of ['deploy-', 'end-20261120t030000z-0a0b0c0d', 'deploy-../foo', 'a'.repeat(80), OP + '\n'])
        expect(() => repairInvocation([...args.slice(0, 3), operation, ...args.slice(4)])).toThrow();
    for (const input of [['deploy', ...args.slice(1)], [...args, '--below-floor'], args.slice(0, 6),
        ['deploy-repair', PIN, ...args.slice(2)]]) expect(() => repairInvocation(input)).toThrow();
    for (const change of [{ repo: '../repo' }, { paths: repair.paths.slice().reverse() }, { review: '' },
        { paths: [...repair.paths, 'server/release/deploy.ts'] }, { paths: ['src/health/../office/main.ts', ...repair.paths] },
        { paths: [repair.paths[0]] }, { extra: true }]) expect(RepairBinding.safeParse({ ...repair, ...change }).success).toBe(false);
});

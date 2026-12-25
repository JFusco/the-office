import { AssertionError, deepStrictEqual, throws } from 'node:assert';

/** Run exactly the same comparison on the observation and a copy with one unsafe outcome. */
export function checkOutcome<T extends object, K extends keyof T>(observed: T, expected: NoInfer<T>, field: K, fault: NoInfer<T[K]>) {
    const check = (result: T) => deepStrictEqual(result, expected);
    check(observed);
    throws(() => check({ ...observed, [field]: fault }), AssertionError);
}

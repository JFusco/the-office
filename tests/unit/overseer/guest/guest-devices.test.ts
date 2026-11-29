import { expect, test } from 'vitest';
import { canonicalDevices, GuestIdentityError } from '../../../../server/overseer/guest/guest-devices';
import { deviceInput } from './guest-world';

const CANONICAL = [
    { role: 'packet', kind: 'block', readOnly: true },
    { role: 'scratch', kind: 'block', readOnly: false },
    { role: 'verdict', kind: 'serial', hostInput: false },
];

/** The field a refusal names. */
function refusal(entries: unknown): string {
    try { canonicalDevices(entries); }
    catch (error) {
        expect(error).toBeInstanceOf(GuestIdentityError);
        return (error as GuestIdentityError).field;
    }
    throw new Error('expected a refusal');
}

function permutations<T>(items: readonly T[]): T[][] {
    return items.length <= 1 ? [[...items]] : items.flatMap((item, index) => permutations([...items.slice(0, index), ...items.slice(index + 1)]).map(rest => [item, ...rest]));
}

test('every order of the three devices gives the same frozen canonical inventory', () => {
    const orders = permutations(CANONICAL);
    expect(orders).toHaveLength(6);
    for (const order of orders) {
        const devices = canonicalDevices(order.map(entry => ({ ...entry })));
        expect(devices).toEqual(CANONICAL);
        expect(Object.isFrozen(devices)).toBe(true);
        for (const device of devices) expect(Object.isFrozen(device)).toBe(true);
    }
});

test('the result is detached from its input', () => {
    const input = deviceInput();
    const devices = canonicalDevices(input);
    (input[1] as Record<string, unknown>).readOnly = false;
    input.pop();
    expect(devices).toEqual(CANONICAL);
    expect(() => { (devices[0] as { readOnly: boolean }).readOnly = false; }).toThrow(TypeError);
});

test('a missing or duplicated role is refused at the inventory', () => {
    for (const role of ['packet', 'scratch', 'verdict']) {
        expect(refusal(CANONICAL.filter(entry => entry.role !== role)), `missing ${role}`).toBe('devices');
        expect(refusal([...CANONICAL, CANONICAL.find(entry => entry.role === role)]), `duplicate ${role}`).toBe('devices');
    }
    expect(refusal([])).toBe('devices');
});

test('every role outside the closed vocabulary is refused at its role field', () => {
    for (const role of ['root', 'log', 'network', 'share', 'directory', 'vsock', 'socket', 'audio', 'console', 'clipboard', 'spice', 'usb', 'entropy', 'memory-balloon', 'graphics', '', 'PACKET'])
        expect(refusal([...CANONICAL, { role, kind: 'block', readOnly: true }]), role).toBe('devices[3].role');
    expect(refusal([{ kind: 'block', readOnly: true }, ...CANONICAL.slice(1)])).toBe('devices[0].role');
    expect(refusal([{ role: 7, kind: 'block', readOnly: true }])).toBe('devices[0].role');
});

test('a wrong kind or attribute, a missing attribute or an extra key is refused at that field', () => {
    const at = (index: number, entry: Record<string, unknown>) => CANONICAL.map((device, i) => i === index ? entry : device);
    expect(refusal(at(0, { role: 'packet', kind: 'serial', readOnly: true }))).toBe('devices[0].kind');
    expect(refusal(at(2, { role: 'verdict', kind: 'block', hostInput: false }))).toBe('devices[2].kind');
    expect(refusal(at(0, { role: 'packet', kind: 'block', readOnly: false }))).toBe('devices[0].readOnly');
    expect(refusal(at(1, { role: 'scratch', kind: 'block', readOnly: true }))).toBe('devices[1].readOnly');
    expect(refusal(at(2, { role: 'verdict', kind: 'serial', hostInput: true }))).toBe('devices[2].hostInput');
    expect(refusal(at(0, { role: 'packet', kind: 'block', readOnly: 'true' }))).toBe('devices[0].readOnly');
    expect(refusal(at(0, { role: 'packet', kind: 'block' }))).toBe('devices[0].readOnly');
    expect(refusal(at(1, { role: 'scratch', readOnly: false }))).toBe('devices[1].kind');
    expect(refusal(at(2, { role: 'verdict', kind: 'serial' }))).toBe('devices[2].hostInput');
    // A verdict port that admits host input is refused even beside its own attribute.
    expect(refusal(at(2, { role: 'verdict', kind: 'serial', hostInput: false, readOnly: true }))).toBe('devices[2].readOnly');
    // The first unexpected key, in lexical order, is the one reported.
    expect(refusal(at(0, { role: 'packet', kind: 'block', readOnly: true, zeta: 1, alpha: 2 }))).toBe('devices[0].alpha');
    expect(refusal(at(1, { role: 'scratch', kind: 'block', readOnly: false, network: 'nat' }))).toBe('devices[1].network');
});

test('malformed lists and entries are refused', () => {
    expect(refusal(undefined)).toBe('devices');
    expect(refusal({ 0: CANONICAL[0], length: 1 })).toBe('devices');
    expect(refusal('packet,scratch,verdict')).toBe('devices');
    const sparse = [CANONICAL[0], , CANONICAL[2]];
    expect(refusal(sparse)).toBe('devices');
    // A hole hidden by an extra key still names the missing element.
    expect(refusal(Object.assign([CANONICAL[0], , CANONICAL[2]], { note: 'x' }))).toBe('devices[1]');
    const extra = Object.assign([...CANONICAL], { note: 'x' });
    expect(refusal(extra)).toBe('devices');
    for (const entry of [null, 'packet', 7, [], new Map()])
        expect(refusal([entry, ...CANONICAL.slice(1)]), String(entry)).toBe('devices[0]');
    const withSymbol = { role: 'packet', kind: 'block', readOnly: true, [Symbol('x')]: 1 };
    expect(refusal([withSymbol, ...CANONICAL.slice(1)])).toBe('devices[0]');
});

/** The refusal itself, for assertions on its reason. */
function error(entries: unknown): GuestIdentityError {
    try { canonicalDevices(entries); }
    catch (caught) { expect(caught).toBeInstanceOf(GuestIdentityError); return caught as GuestIdentityError; }
    throw new Error('expected a refusal');
}

test('an accessor is refused at its field, as an accessor, without being invoked', () => {
    let invoked = false;
    const entry = { role: 'packet', kind: 'block', get readOnly() { invoked = true; return true; } };
    expect(error([entry, ...CANONICAL.slice(1)])).toMatchObject({ field: 'devices[0].readOnly', message: 'devices[0].readOnly: must be a data field, not an accessor' });
    expect(invoked).toBe(false);
    const list = [...CANONICAL];
    Object.defineProperty(list, 1, { get: () => { invoked = true; return CANONICAL[1]; }, enumerable: true });
    expect(error(list)).toMatchObject({ field: 'devices[1]', message: 'devices[1]: must be a data element, not an accessor' });
    expect(invoked).toBe(false);
});

test('entries are checked in index order, each value before the next entry is looked at', () => {
    const invalid = { role: 'packet', kind: 'serial', readOnly: true };
    const accessorLater = [invalid, ...CANONICAL.slice(1)];
    Object.defineProperty(accessorLater, 2, { get: () => CANONICAL[2], enumerable: true });
    expect(refusal(accessorLater)).toBe('devices[0].kind');
    expect(refusal(Object.assign([invalid, , CANONICAL[2]], { note: 'x' }))).toBe('devices[0].kind');
    // The later fault is reported once the earlier entries are valid.
    expect(refusal(Object.assign([CANONICAL[0], , CANONICAL[2]], { note: 'x' }))).toBe('devices[1]');
    // A bad value at an earlier index comes before a duplicate role later on.
    expect(refusal([CANONICAL[0], { role: 'scratch', kind: 'block', readOnly: true }, CANONICAL[0]])).toBe('devices[1].readOnly');
});

test('an accessor is refused even when the prototype of a descriptor offers a value', () => {
    const entry = { role: 'packet', kind: 'block', get readOnly() { return true; } };
    const list = [...CANONICAL];
    Object.defineProperty(list, 1, { get: () => CANONICAL[1], enumerable: true });
    let record: unknown, element: unknown;
    Object.defineProperty(Object.prototype, 'value', { value: true, configurable: true, writable: true });
    try {
        record = (() => { try { canonicalDevices([entry, ...CANONICAL.slice(1)]); } catch (caught) { return caught; } })();
        element = (() => { try { canonicalDevices(list); } catch (caught) { return caught; } })();
    } finally { delete (Object.prototype as { value?: unknown }).value; }
    expect(record).toMatchObject({ field: 'devices[0].readOnly', message: 'devices[0].readOnly: must be a data field, not an accessor' });
    expect(element).toMatchObject({ field: 'devices[1]', message: 'devices[1]: must be a data element, not an accessor' });
});

test('the inventory is read to its own length, whatever later length reads say', () => {
    let reads = 0;
    const lying = new Proxy([...CANONICAL], { get: (array, key, receiver) => key === 'length' ? (reads++ === 0 ? array.length : 1) : Reflect.get(array, key, receiver) });
    expect(canonicalDevices(lying)).toEqual(CANONICAL);
    const hiding = new Proxy([...CANONICAL], { ownKeys: array => [...Reflect.ownKeys(array).filter(key => key !== '2'), 'note'] });
    expect(refusal(hiding)).toBe('devices[2]');
    // A length that is not a count is refused as not an array at all.
    const unsized = new Proxy([...CANONICAL], {
        getOwnPropertyDescriptor: (array, key) => key === 'length' ? { value: 'three', writable: true, enumerable: false, configurable: false } : Reflect.getOwnPropertyDescriptor(array, key),
    });
    expect(error(unsized)).toMatchObject({ field: 'devices', message: 'devices: must be an array' });
    // A descriptor shorter than the ordinary length cannot hide a trailing hole.
    const holey = [...CANONICAL];
    holey.length = CANONICAL.length + 1;
    const shortened = new Proxy(holey, {
        getOwnPropertyDescriptor: (array, key) => key === 'length' ? { value: CANONICAL.length, writable: true, enumerable: false, configurable: false } : Reflect.getOwnPropertyDescriptor(array, key),
    });
    expect(error(shortened)).toMatchObject({ field: 'devices', message: 'devices: must be an array' });
});

test('only a plain array of plain records is read', () => {
    class Devices extends Array {}
    expect(refusal(Devices.from(CANONICAL))).toBe('devices');
    expect(refusal(Object.setPrototypeOf([...CANONICAL], Object.prototype))).toBe('devices');
    expect(refusal([Object.setPrototypeOf([], Object.prototype), ...CANONICAL.slice(1)])).toBe('devices[0]');
    // A record with no prototype at all is still a plain record.
    expect(canonicalDevices([Object.assign(Object.create(null), CANONICAL[0]), ...CANONICAL.slice(1)])).toEqual(CANONICAL);
});

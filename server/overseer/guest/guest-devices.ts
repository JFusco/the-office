/**
 * The devices a reader's guest may be given in the offline milestone, and nothing else (#782): exactly
 * one read-only evidence packet disk, one writable scratch disk and one guest-to-host verdict serial
 * port. The vocabulary is closed. A network, directory share, vsock, audio, console, clipboard, USB or
 * entropy device has no role here, so an inventory that holds one cannot be built. The root image is
 * not a device of this list: its digest and mode are the identity's `root`.
 *
 * This module also owns the strict reading both guest constructors share, so a fault keeps the dotted
 * path where it was found. Reading never invokes an accessor and never trusts a prototype.
 */

/** A fault in a guest identity or device inventory, naming the field it was found at. */
export class GuestIdentityError extends Error {
    static readonly #fields = new WeakMap<object, string>();

    /** Reflection on a value thrown by input validation can itself throw. */
    static fieldOf(error: unknown): string {
        return typeof error === 'object' && error !== null ? GuestIdentityError.#fields.get(error) ?? ROOT : ROOT;
    }

    constructor(readonly field: string, reason: string) {
        super(`${field}: ${reason}`);
        this.name = 'GuestIdentityError';
        GuestIdentityError.#fields.set(this, field);
    }
}

/** Where a fault is reported when the value itself, not one of its fields, is malformed. */
export const ROOT = '(root)';
export const fieldAt = (path: string, key: string) => path === ROOT ? key : `${path}.${key}`;

/** A plain record's own data fields, read one at a time and only after the record's key set is checked. */
export interface RecordReader {
    /** Refuses the first own key, in lexical order, that is not one of `keys`, and any symbol key. */
    only(keys: readonly string[]): void;
    /** The own data value of `key`; a missing field or an accessor is refused at `key`. */
    field(key: string): unknown;
}

export function readRecord(value: unknown, path: string): RecordReader {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) throw new GuestIdentityError(path, 'must be a plain object');
    const prototype: unknown = Object.getPrototypeOf(value);
    if (prototype !== Object.prototype && prototype !== null) throw new GuestIdentityError(path, 'must be a plain object');
    const record = value as object;
    return {
        only(keys) {
            const own = Reflect.ownKeys(record);
            if (own.some(key => typeof key !== 'string')) throw new GuestIdentityError(path, 'has a symbol key');
            const unexpected = (own as string[]).filter(key => !keys.includes(key)).sort();
            if (unexpected.length) throw new GuestIdentityError(fieldAt(path, unexpected[0]), 'is not a field of this record');
        },
        field(key) {
            const descriptor = Object.getOwnPropertyDescriptor(record, key);
            if (!descriptor) throw new GuestIdentityError(fieldAt(path, key), 'is missing');
            if (!Object.hasOwn(descriptor, 'value')) throw new GuestIdentityError(fieldAt(path, key), 'must be a data field, not an accessor');
            return descriptor.value;
        },
    };
}

/**
 * A dense array, read element by element. The array's own shape (a plain array, dense, no other keys)
 * is checked first. Then each element, in index order, has its descriptor checked and is handed to
 * `visit` before the next element is looked at, so an earlier element's fault always comes first.
 */
export function readArray<T>(value: unknown, path: string, visit: (element: unknown, at: string, index: number) => T): T[] {
    if (!Array.isArray(value) || Object.getPrototypeOf(value) !== Array.prototype) throw new GuestIdentityError(path, 'must be an array');
    // The length and the key set are each read once, so nothing read later can shorten the walk. One
    // ordinary length read must agree with the descriptor, so a shorter descriptor cannot hide a tail.
    const lengthDescriptor = Object.getOwnPropertyDescriptor(value, 'length');
    const length: unknown = lengthDescriptor && Object.hasOwn(lengthDescriptor, 'value') ? lengthDescriptor.value : undefined;
    if (!Number.isSafeInteger(length) || (length as number) < 0 || value.length !== length) throw new GuestIdentityError(path, 'must be an array');
    const keys = new Set(Reflect.ownKeys(value));
    if (keys.size !== (length as number) + 1 || !keys.has('length')) throw new GuestIdentityError(path, 'must be a dense array with no other keys');
    const visited: T[] = [];
    for (let index = 0; index < (length as number); index++) {
        const at = `${path}[${index}]`, key = String(index);
        const descriptor = keys.has(key) ? Object.getOwnPropertyDescriptor(value, key) : undefined;
        if (!descriptor) throw new GuestIdentityError(at, 'is missing');
        if (!Object.hasOwn(descriptor, 'value')) throw new GuestIdentityError(at, 'must be a data element, not an accessor');
        visited.push(visit(descriptor.value, at, index));
    }
    return visited;
}

export type GuestDevice =
    | { readonly role: 'packet'; readonly kind: 'block'; readonly readOnly: true }
    | { readonly role: 'scratch'; readonly kind: 'block'; readonly readOnly: false }
    | { readonly role: 'verdict'; readonly kind: 'serial'; readonly hostInput: false };

/** Each allowed role with its one kind and its one required attribute value, in canonical order. */
const DEVICES = [
    { role: 'packet', kind: 'block', attribute: 'readOnly', value: true },
    { role: 'scratch', kind: 'block', attribute: 'readOnly', value: false },
    { role: 'verdict', kind: 'serial', attribute: 'hostInput', value: false },
] as const;
type Role = typeof DEVICES[number]['role'];

/**
 * The inventory in canonical order (packet, scratch, verdict), as fresh frozen entries in a frozen
 * array. Each entry's role is read first, then its key set, then its kind and attribute. A duplicate or
 * missing role is reported at the inventory itself.
 */
export function canonicalDevices(entries: unknown, path = 'devices'): readonly GuestDevice[] {
    const found = new Map<Role, GuestDevice>();
    readArray(entries, path, (entry, here) => {
        const reader = readRecord(entry, here);
        const role = reader.field('role');
        const device = DEVICES.find(candidate => candidate.role === role);
        if (!device) throw new GuestIdentityError(fieldAt(here, 'role'), 'is not an allowed device role');
        reader.only(['role', 'kind', device.attribute]);
        if (reader.field('kind') !== device.kind) throw new GuestIdentityError(fieldAt(here, 'kind'), `must be ${device.kind} for ${device.role}`);
        if (reader.field(device.attribute) !== device.value)
            throw new GuestIdentityError(fieldAt(here, device.attribute), `must be ${device.value} for ${device.role}`);
        if (found.has(device.role)) throw new GuestIdentityError(path, `lists ${device.role} more than once`);
        found.set(device.role, Object.freeze({ role: device.role, kind: device.kind, [device.attribute]: device.value }) as GuestDevice);
    });
    const missing = DEVICES.find(device => !found.has(device.role));
    if (missing) throw new GuestIdentityError(path, `has no ${missing.role} device`);
    return Object.freeze(DEVICES.map(device => found.get(device.role)!));
}

import { spawnSync } from 'node:child_process';
import { chmodSync, mkdirSync, symlinkSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { BATTERY_PROBE } from '../../../../host/overseer/guest/battery-probe';
import { tempDir } from '../../runner-world';

/** The probe's own device_backed_count(), run by the host interpreter against a synthetic sysfs tree. */
const source = BATTERY_PROBE.slice(BATTERY_PROBE.indexOf('def device_backed_count'), BATTERY_PROBE.indexOf('\n\n\ndef mounts'));
function count(root: string, name: string, inner: string, devices: string): unknown {
    const program = `import json, os, sys\nfrom pathlib import Path\n${source}\nprint(json.dumps(device_backed_count(sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4])))\n`;
    const result = spawnSync('python3', ['-I', '-c', program, root, name, inner, devices], { encoding: 'utf8' });
    if (result.status !== 0) throw new Error(result.stderr);
    return JSON.parse(result.stdout);
}

function sysfs() {
    const sys = tempDir('battery-sysfs-'), devices = join(sys, 'devices');
    mkdirSync(join(devices, 'virtual', 'input', 'mice'), { recursive: true });
    mkdirSync(join(devices, 'pci0000:00', 'usb1'), { recursive: true });
    mkdirSync(join(sys, 'class', 'input'), { recursive: true });
    mkdirSync(join(sys, 'bus', 'virtio'), { recursive: true });
    return { sys, devices };
}

test('a subsystem root that does not list the class or bus is an empty inventory', () => {
    const { sys, devices } = sysfs();
    expect(count(join(sys, 'bus'), 'usb', 'devices', devices)).toBe(0);
    expect(count(join(sys, 'class'), 'sound', '', devices)).toBe(0);
});

test('an unreadable root, a listed bus without its folder, an unreadable folder or a broken link is unknown', () => {
    const { sys, devices } = sysfs();
    expect(count(join(sys, 'missing-root'), 'usb', 'devices', devices)).toBe(null);
    mkdirSync(join(sys, 'bus', 'usb'));
    expect(count(join(sys, 'bus'), 'usb', 'devices', devices)).toBe(null);
    symlinkSync(join(devices, 'gone'), join(sys, 'class', 'input', 'broken'));
    expect(count(join(sys, 'class'), 'input', '', devices)).toBe(null);
    if (process.getuid?.() !== 0) {
        const locked = join(sys, 'class', 'locked');
        mkdirSync(locked);
        chmodSync(locked, 0);
        try { expect(count(join(sys, 'class'), 'locked', '', devices)).toBe(null); } finally { chmodSync(locked, 0o700); }
        // Search-only: the readable usb/devices beneath it stays reachable, so only listing the root itself fails.
        const root = join(sys, 'unlisted');
        mkdirSync(join(root, 'usb', 'devices'), { recursive: true });
        chmodSync(root, 0o111);
        try { expect(count(root, 'usb', 'devices', devices)).toBe(null); } finally { chmodSync(root, 0o700); }
    }
});

test('device-backed entries count, software-only entries do not, and an entry outside the device tree is unknown', () => {
    const { sys, devices } = sysfs();
    mkdirSync(join(sys, 'bus', 'usb', 'devices'), { recursive: true });
    symlinkSync(join(devices, 'pci0000:00', 'usb1'), join(sys, 'bus', 'usb', 'devices', 'usb1'));
    expect(count(join(sys, 'bus'), 'usb', 'devices', devices)).toBe(1);
    symlinkSync(join(devices, 'virtual', 'input', 'mice'), join(sys, 'class', 'input', 'mice'));
    expect(count(join(sys, 'class'), 'input', '', devices)).toBe(0);
    symlinkSync(sys, join(sys, 'class', 'input', 'outside'));
    expect(count(join(sys, 'class'), 'input', '', devices)).toBe(null);
});

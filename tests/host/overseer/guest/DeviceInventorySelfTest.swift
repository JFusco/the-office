import Foundation
import Virtualization

// A host-only test of the guest launcher's device read-back (#794), built by
// `node scripts/build-guest-launcher.mjs --self-test` from the shared configuration and comparison
// sources in place of the production `main.swift`.
//
// It starts from a passing configuration and breaks it one way at a time. Each case must give its
// named first fault before framework validation. It creates no VM and adds no production verb. Each
// case prints one JSON line, and the process exits 0 only if every case gave its expected fault.

/// The SDK has one serial port class; a subclass must still fail the exact-class check.
final class SubclassedSerialPort: VZVirtioConsoleDeviceSerialPortConfiguration {}

@main
enum DeviceInventorySelfTest {
    static func main() {
        let directory = FileManager.default.temporaryDirectory.appendingPathComponent("guest-inventory-\(UUID().uuidString)").path
        try! FileManager.default.createDirectory(atPath: directory, withIntermediateDirectories: false, attributes: [.posixPermissions: 0o700])
        defer { try? FileManager.default.removeItem(atPath: directory) }
        func file(_ name: String, _ bytes: Int = 4096) -> String {
            let path = directory + "/" + name
            FileManager.default.createFile(atPath: path, contents: Data(count: bytes), attributes: [.posixPermissions: 0o600])
            return path
        }
        let zero = String(repeating: "0", count: 64)
        let description = LaunchDescription(
            run: "0b6a9f3e-4c1d-4e2a-9b7f-1a2b3c4d5e6f",
            kernel: KernelFile(path: file("vmlinuz"), sha256: zero, commandLine: "console=ttynull ro"),
            initrd: BootFile(path: file("initrd.img"), sha256: zero),
            root: BootFile(path: file("root.img"), sha256: zero),
            packet: PacketFile(path: file("packet.img"), sha256: zero, size: 4096),
            scratch: ScratchFile(path: file("scratch.img"), size: scratchDiskBytes),
            cpus: 2, memoryMiB: 2048, deadlineSeconds: 60)
        let other = file("other.img")
        let serialLog = directory + "/serial.log"

        var passed = 0, failed = 0, skipped = 0
        func report(_ name: String, _ status: String, _ detail: [String: Any] = [:]) {
            var line = detail
            line["case"] = name
            line["status"] = status
            if let data = try? JSONSerialization.data(withJSONObject: line, options: [.sortedKeys, .withoutEscapingSlashes]) {
                FileHandle.standardOutput.write(data + Data([0x0A]))
            }
        }
        func check(_ name: String, _ expected: String?, _ mutate: (VZVirtualMachineConfiguration) throws -> Void) {
            let configuration: VZVirtualMachineConfiguration
            do { configuration = try makeConfiguration(description); try mutate(configuration) }
            catch { failed += 1; report(name, "failed", ["reason": "could not construct: \(error)"]); return }
            let fault = inventoryFault(configuration, description)
            if fault?.field == expected { passed += 1; report(name, "passed", ["fault": fault?.field ?? NSNull()]) }
            else { failed += 1; report(name, "failed", ["expected": expected ?? NSNull(), "got": fault?.field ?? NSNull(), "reason": fault?.reason ?? NSNull()]) }
        }
        func block(_ configuration: VZVirtualMachineConfiguration, _ index: Int) -> VZVirtioBlockDeviceConfiguration {
            configuration.storageDevices[index] as! VZVirtioBlockDeviceConfiguration
        }
        func disk(_ path: String, readOnly: Bool, caching: VZDiskImageCachingMode = .automatic, sync: VZDiskImageSynchronizationMode = .full) throws -> VZDiskImageStorageDeviceAttachment {
            try VZDiskImageStorageDeviceAttachment(url: URL(fileURLWithPath: path), readOnly: readOnly, cachingMode: caching, synchronizationMode: sync)
        }
        func replacePacket(_ configuration: VZVirtualMachineConfiguration, _ attachment: VZStorageDeviceAttachment, identifier: String = "packet") {
            let device = VZVirtioBlockDeviceConfiguration(attachment: attachment)
            device.blockDeviceIdentifier = identifier
            var devices = configuration.storageDevices
            devices[1] = device
            configuration.storageDevices = devices
        }

        check("the passing configuration", nil) { _ in }

        // Each list that must stay empty, populated alone.
        check("an audio device", "audioDevices") { $0.audioDevices = [VZVirtioSoundDeviceConfiguration()] }
        check("a console device", "consoleDevices") { $0.consoleDevices = [VZVirtioConsoleDeviceConfiguration()] }
        check("a directory share", "directorySharingDevices") { $0.directorySharingDevices = [VZVirtioFileSystemDeviceConfiguration(tag: "share")] }
        check("an entropy device", "entropyDevices") { $0.entropyDevices = [VZVirtioEntropyDeviceConfiguration()] }
        check("a memory balloon", "memoryBalloonDevices") { $0.memoryBalloonDevices = [VZVirtioTraditionalMemoryBalloonDeviceConfiguration()] }
        check("a network device", "networkDevices") { $0.networkDevices = [VZVirtioNetworkDeviceConfiguration()] }
        check("a socket device", "socketDevices") { $0.socketDevices = [VZVirtioSocketDeviceConfiguration()] }
        check("a keyboard", "keyboards") { $0.keyboards = [VZUSBKeyboardConfiguration()] }
        check("a pointing device", "pointingDevices") { $0.pointingDevices = [VZUSBScreenCoordinatePointingDeviceConfiguration()] }
        check("a graphics device", "graphicsDevices") { $0.graphicsDevices = [VZVirtioGraphicsDeviceConfiguration()] }
        check("a USB controller", "usbControllers") { $0.usbControllers = [VZXHCIControllerConfiguration()] }

        // Storage: count, order, classes, attachment, URL, identifier, access and both modes.
        check("a missing disk", "storageDevices") { $0.storageDevices = Array($0.storageDevices.prefix(2)) }
        check("an extra disk", "storageDevices") { $0.storageDevices = $0.storageDevices + [VZVirtioBlockDeviceConfiguration(attachment: try disk(other, readOnly: true))] }
        check("swapped root and packet", "storageDevices[0].blockDeviceIdentifier") { c in
            var devices = c.storageDevices; devices.swapAt(0, 1); c.storageDevices = devices
        }
        check("a USB mass storage packet", "storageDevices[1]") { c in
            var devices = c.storageDevices; devices[1] = VZUSBMassStorageDeviceConfiguration(attachment: block(c, 1).attachment); c.storageDevices = devices
        }
        check("an NVMe packet", "storageDevices[1]") { c in
            var devices = c.storageDevices; devices[1] = VZNVMExpressControllerDeviceConfiguration(attachment: block(c, 1).attachment); c.storageDevices = devices
        }
        check("a network block attachment", "storageDevices[1].attachment") { c in
            replacePacket(c, try VZNetworkBlockDeviceStorageDeviceAttachment(url: URL(string: "nbd://127.0.0.1:10809/packet")!))
        }
        check("another file", "storageDevices[1].attachment.url") { c in replacePacket(c, try disk(other, readOnly: true)) }
        check("another identifier", "storageDevices[1].blockDeviceIdentifier") { c in block(c, 1).blockDeviceIdentifier = "other" }
        check("a writable packet", "storageDevices[1].attachment.isReadOnly") { c in replacePacket(c, try disk(description.packet.path, readOnly: false)) }
        check("cached disk data", "storageDevices[1].attachment.cachingMode") { c in replacePacket(c, try disk(description.packet.path, readOnly: true, caching: .cached)) }
        check("fsync synchronization", "storageDevices[1].attachment.synchronizationMode") { c in replacePacket(c, try disk(description.packet.path, readOnly: true, sync: .fsync)) }

        // Serial: count, class, attachment and both handles.
        check("no serial port", "serialPorts") { $0.serialPorts = [] }
        check("two serial ports", "serialPorts") { c in
            let second = VZVirtioConsoleDeviceSerialPortConfiguration()
            second.attachment = VZFileHandleSerialPortAttachment(fileHandleForReading: nil, fileHandleForWriting: FileHandle.standardError)
            c.serialPorts = c.serialPorts + [second]
        }
        check("a subclassed serial port", "serialPorts[0]") { c in
            let port = SubclassedSerialPort()
            port.attachment = VZFileHandleSerialPortAttachment(fileHandleForReading: nil, fileHandleForWriting: FileHandle.standardOutput)
            c.serialPorts = [port]
        }
        check("a file serial attachment", "serialPorts[0].attachment") { c in
            c.serialPorts[0].attachment = try VZFileSerialPortAttachment(url: URL(fileURLWithPath: serialLog), append: false)
        }
        check("a host-to-guest reading handle", "serialPorts[0].attachment.fileHandleForReading") { c in
            c.serialPorts[0].attachment = VZFileHandleSerialPortAttachment(fileHandleForReading: FileHandle.standardInput, fileHandleForWriting: FileHandle.standardOutput)
        }
        check("no writing handle", "serialPorts[0].attachment.fileHandleForWriting") { c in
            c.serialPorts[0].attachment = VZFileHandleSerialPortAttachment(fileHandleForReading: nil, fileHandleForWriting: nil)
        }
        check("writing to stderr", "serialPorts[0].attachment.fileHandleForWriting") { c in
            c.serialPorts[0].attachment = VZFileHandleSerialPortAttachment(fileHandleForReading: nil, fileHandleForWriting: FileHandle.standardError)
        }

        // Platform, boot and resources.
        check("a Mac platform", "platform") { $0.platform = VZMacPlatformConfiguration() }
        if VZGenericPlatformConfiguration.isNestedVirtualizationSupported {
            check("nested virtualization", "platform.isNestedVirtualizationEnabled") { ($0.platform as! VZGenericPlatformConfiguration).isNestedVirtualizationEnabled = true }
        } else {
            skipped += 1
            report("nested virtualization", "skipped", ["reason": "this host does not support nested virtualization, so the flag cannot be set"])
        }
        check("an EFI boot loader", "bootLoader") { $0.bootLoader = VZEFIBootLoader() }
        check("another kernel", "bootLoader.kernelURL") { ($0.bootLoader as! VZLinuxBootLoader).kernelURL = URL(fileURLWithPath: other) }
        check("another command line", "bootLoader.commandLine") { ($0.bootLoader as! VZLinuxBootLoader).commandLine = "console=ttynull rw" }
        check("no initrd", "bootLoader.initialRamdiskURL") { ($0.bootLoader as! VZLinuxBootLoader).initialRamdiskURL = nil }
        check("another initrd", "bootLoader.initialRamdiskURL") { ($0.bootLoader as! VZLinuxBootLoader).initialRamdiskURL = URL(fileURLWithPath: other) }
        check("another CPU count", "cpuCount") { $0.cpuCount = 3 }
        check("another memory size", "memorySize") { $0.memorySize += mebibyte }

        report("summary", failed == 0 ? "passed" : "failed", ["passed": passed, "failed": failed, "skipped": skipped])
        exit(failed == 0 ? 0 : 1)
    }
}

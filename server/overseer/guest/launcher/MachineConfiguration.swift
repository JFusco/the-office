import Foundation
import Virtualization

// The VM configuration, built from the launch description alone (#794). Every device list not set here
// keeps its documented default, "Empty by default", and `DeviceInventory.swift` reads every one back.

struct StorageRole { let identifier: String; let path: String; let readOnly: Bool }

/// Root, packet and scratch, in that order, with their guest-visible identifiers.
func storageRoles(_ description: LaunchDescription) -> [StorageRole] {
    [StorageRole(identifier: "root", path: description.root.path, readOnly: true),
     StorageRole(identifier: "packet", path: description.packet.path, readOnly: true),
     StorageRole(identifier: "scratch", path: description.scratch.path, readOnly: false)]
}

let mebibyte: UInt64 = 1_048_576

func memoryBytes(_ description: LaunchDescription) throws -> UInt64 {
    let (bytes, overflow) = UInt64(description.memoryMiB).multipliedReportingOverflow(by: mebibyte)
    guard !overflow else { throw fault(.invalidInput, "resources.memoryMiB", "overflows a byte count") }
    return bytes
}

func makeConfiguration(_ description: LaunchDescription) throws -> VZVirtualMachineConfiguration {
    let configuration = VZVirtualMachineConfiguration()

    let platform = VZGenericPlatformConfiguration()
    platform.isNestedVirtualizationEnabled = false
    configuration.platform = platform

    let boot = VZLinuxBootLoader(kernelURL: URL(fileURLWithPath: description.kernel.path))
    boot.commandLine = description.kernel.commandLine
    boot.initialRamdiskURL = description.initrd.map { URL(fileURLWithPath: $0.path) }
    configuration.bootLoader = boot

    let cpus = description.cpus
    guard cpus >= VZVirtualMachineConfiguration.minimumAllowedCPUCount, cpus <= VZVirtualMachineConfiguration.maximumAllowedCPUCount else {
        throw fault(.invalidInput, "resources.cpus", "is outside the framework's \(VZVirtualMachineConfiguration.minimumAllowedCPUCount)–\(VZVirtualMachineConfiguration.maximumAllowedCPUCount)")
    }
    let memory = try memoryBytes(description)
    guard memory >= VZVirtualMachineConfiguration.minimumAllowedMemorySize, memory <= VZVirtualMachineConfiguration.maximumAllowedMemorySize else {
        throw fault(.invalidInput, "resources.memoryMiB", "is outside the framework's memory limits")
    }
    configuration.cpuCount = cpus
    configuration.memorySize = memory

    var storage: [VZStorageDeviceConfiguration] = []
    for role in storageRoles(description) {
        let attachment: VZDiskImageStorageDeviceAttachment
        do {
            attachment = try VZDiskImageStorageDeviceAttachment(url: URL(fileURLWithPath: role.path), readOnly: role.readOnly,
                                                                 cachingMode: .automatic, synchronizationMode: .full)
        } catch {
            throw fault(.frameworkFailure, "\(role.identifier).attachment", "could not be created: \(error.localizedDescription)")
        }
        let device = VZVirtioBlockDeviceConfiguration(attachment: attachment)
        device.blockDeviceIdentifier = role.identifier
        storage.append(device)
    }
    configuration.storageDevices = storage

    let port = VZVirtioConsoleDeviceSerialPortConfiguration()
    // No reading handle: nothing the host writes can reach the guest.
    port.attachment = VZFileHandleSerialPortAttachment(fileHandleForReading: nil, fileHandleForWriting: FileHandle.standardOutput)
    configuration.serialPorts = [port]

    return configuration
}

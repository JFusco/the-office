import Foundation
import Virtualization

// The effective configuration read back and compared with the description before validation (#794).
// The comparison inspects the objects the framework will start, not the values the description asked
// for, so a wiring error is caught here and never reaches the guest. It is pure over a configuration;
// the native self-test hands it one deliberately wrong configuration at a time.

struct InventoryFault: Equatable { let field: String; let reason: String }

private func className(_ object: AnyObject?) -> String {
    guard let object else { return "nil" }
    return String(describing: type(of: object))
}

/// The eleven lists that must be empty, by the SDK's property names.
func emptyDeviceLists(_ configuration: VZVirtualMachineConfiguration) -> [(String, Int)] {
    [("audioDevices", configuration.audioDevices.count),
     ("consoleDevices", configuration.consoleDevices.count),
     ("directorySharingDevices", configuration.directorySharingDevices.count),
     ("entropyDevices", configuration.entropyDevices.count),
     ("memoryBalloonDevices", configuration.memoryBalloonDevices.count),
     ("networkDevices", configuration.networkDevices.count),
     ("socketDevices", configuration.socketDevices.count),
     ("keyboards", configuration.keyboards.count),
     ("pointingDevices", configuration.pointingDevices.count),
     ("graphicsDevices", configuration.graphicsDevices.count),
     ("usbControllers", configuration.usbControllers.count)]
}

/// The first field where the configuration differs from what the description requires, or nil.
func inventoryFault(_ configuration: VZVirtualMachineConfiguration, _ description: LaunchDescription) -> InventoryFault? {
    let differ = { (field: String, reason: String) in InventoryFault(field: field, reason: reason) }

    guard type(of: configuration.platform) == VZGenericPlatformConfiguration.self, let platform = configuration.platform as? VZGenericPlatformConfiguration else {
        return differ("platform", "is \(className(configuration.platform)), not VZGenericPlatformConfiguration")
    }
    if platform.isNestedVirtualizationEnabled { return differ("platform.isNestedVirtualizationEnabled", "must be false") }

    guard let loader = configuration.bootLoader, type(of: loader) == VZLinuxBootLoader.self, let boot = loader as? VZLinuxBootLoader else {
        return differ("bootLoader", "is \(className(configuration.bootLoader)), not VZLinuxBootLoader")
    }
    if !boot.kernelURL.isFileURL || boot.kernelURL.path != description.kernel.path { return differ("bootLoader.kernelURL", "is not the measured kernel") }
    if boot.commandLine != description.kernel.commandLine { return differ("bootLoader.commandLine", "is not the description's command line") }
    if boot.initialRamdiskURL?.path != description.initrd?.path || (boot.initialRamdiskURL.map { !$0.isFileURL } ?? false) {
        return differ("bootLoader.initialRamdiskURL", "is not the description's initrd")
    }

    if configuration.cpuCount != description.cpus { return differ("cpuCount", "is \(configuration.cpuCount), not \(description.cpus)") }
    guard let memory = try? memoryBytes(description), configuration.memorySize == memory else {
        return differ("memorySize", "is \(configuration.memorySize), not \(description.memoryMiB) MiB")
    }

    let roles = storageRoles(description)
    if configuration.storageDevices.count != roles.count { return differ("storageDevices", "has \(configuration.storageDevices.count) devices, not \(roles.count)") }
    for (index, (device, role)) in zip(configuration.storageDevices, roles).enumerated() {
        let at = "storageDevices[\(index)]"
        guard type(of: device) == VZVirtioBlockDeviceConfiguration.self, let block = device as? VZVirtioBlockDeviceConfiguration else {
            return differ(at, "is \(className(device)), not VZVirtioBlockDeviceConfiguration")
        }
        if block.blockDeviceIdentifier != role.identifier { return differ("\(at).blockDeviceIdentifier", "is \(block.blockDeviceIdentifier), not \(role.identifier)") }
        guard type(of: block.attachment) == VZDiskImageStorageDeviceAttachment.self, let disk = block.attachment as? VZDiskImageStorageDeviceAttachment else {
            return differ("\(at).attachment", "is \(className(block.attachment)), not VZDiskImageStorageDeviceAttachment")
        }
        if !disk.url.isFileURL || disk.url.path != role.path { return differ("\(at).attachment.url", "is not the \(role.identifier) file") }
        if disk.isReadOnly != role.readOnly { return differ("\(at).attachment.isReadOnly", "must be \(role.readOnly)") }
        if disk.cachingMode != .automatic { return differ("\(at).attachment.cachingMode", "must be automatic") }
        if disk.synchronizationMode != .full { return differ("\(at).attachment.synchronizationMode", "must be full") }
    }

    if configuration.serialPorts.count != 1 { return differ("serialPorts", "has \(configuration.serialPorts.count) ports, not 1") }
    let port = configuration.serialPorts[0]
    guard type(of: port) == VZVirtioConsoleDeviceSerialPortConfiguration.self else {
        return differ("serialPorts[0]", "is \(className(port)), not VZVirtioConsoleDeviceSerialPortConfiguration")
    }
    guard let attachment = port.attachment, type(of: attachment) == VZFileHandleSerialPortAttachment.self, let handles = attachment as? VZFileHandleSerialPortAttachment else {
        return differ("serialPorts[0].attachment", "is \(className(port.attachment)), not VZFileHandleSerialPortAttachment")
    }
    if handles.fileHandleForReading != nil { return differ("serialPorts[0].attachment.fileHandleForReading", "must be nil: the host gives the guest no input") }
    guard let writing = handles.fileHandleForWriting, writing.fileDescriptor == STDOUT_FILENO else {
        return differ("serialPorts[0].attachment.fileHandleForWriting", "must be stdout")
    }

    for (name, count) in emptyDeviceLists(configuration) where count != 0 { return differ(name, "has \(count) devices, not 0") }
    return nil
}

/// What `check` prints: the configuration as read back, with all thirteen device lists.
func inventoryDocument(_ configuration: VZVirtualMachineConfiguration) -> [String: Any] {
    let platform = configuration.platform as? VZGenericPlatformConfiguration
    let boot = configuration.bootLoader as? VZLinuxBootLoader
    var devices: [String: Any] = [:]
    for (name, count) in emptyDeviceLists(configuration) { devices[name] = Array(repeating: "device", count: count) }
    devices["storageDevices"] = configuration.storageDevices.map { device -> [String: Any] in
        let block = device as? VZVirtioBlockDeviceConfiguration
        let disk = block?.attachment as? VZDiskImageStorageDeviceAttachment
        return ["class": className(device), "identifier": block?.blockDeviceIdentifier ?? NSNull(), "attachment": className(block?.attachment),
                "path": disk?.url.path ?? NSNull(), "readOnly": disk?.isReadOnly ?? NSNull(),
                "cachingMode": disk.map { $0.cachingMode == .automatic ? "automatic" : "other" } ?? NSNull(),
                "synchronizationMode": disk.map { $0.synchronizationMode == .full ? "full" : "other" } ?? NSNull()]
    }
    devices["serialPorts"] = configuration.serialPorts.map { port -> [String: Any] in
        let handles = port.attachment as? VZFileHandleSerialPortAttachment
        return ["class": className(port), "attachment": className(port.attachment),
                "reading": handles?.fileHandleForReading == nil ? NSNull() : "handle",
                "writingDescriptor": handles?.fileHandleForWriting.map { Int($0.fileDescriptor) } ?? NSNull()]
    }
    return [
        "platform": ["class": className(configuration.platform), "nestedVirtualization": platform?.isNestedVirtualizationEnabled ?? NSNull()],
        "boot": ["class": className(configuration.bootLoader), "kernel": boot?.kernelURL.path ?? NSNull(),
                 "commandLine": boot?.commandLine ?? NSNull(), "initrd": boot?.initialRamdiskURL?.path ?? NSNull()],
        "resources": ["cpus": configuration.cpuCount, "memoryBytes": configuration.memorySize],
        "devices": devices,
    ]
}

import Foundation
import Virtualization

// The guest launcher's entry point (#794). The command is `guest-launcher check` or `guest-launcher run`.
// The launch description arrives on stdin.
//
// Both verbs:
// 1. decode the description strictly;
// 2. check the working directory is the run's allocation;
// 3. measure every input;
// 4. build the configuration;
// 5. read every device list back against the description;
// 6. validate.
//
// `check` then prints the observed inventory and exits 0 before any VM exists. `run` consumes the
// single-use hand-off and starts one guest, whose serial bytes alone go to stdout.

enum Verb: String { case check, run }

/// Stdin through end of file, refused at the first byte over the bound.
func readDescription() throws -> Data {
    var data = Data()
    var buffer = [UInt8](repeating: 0, count: 16_384)
    while true {
        let count = buffer.withUnsafeMutableBytes { read(STDIN_FILENO, $0.baseAddress, $0.count) }
        if count < 0 { if errno == EINTR { continue }; throw fault(.invalidInput, "stdin", "cannot be read (errno \(errno))") }
        if count == 0 { return data }
        data.append(contentsOf: buffer[0..<count])
        if data.count > descriptionMaxBytes { throw fault(.invalidInput, "stdin", "is over \(descriptionMaxBytes) bytes") }
    }
}

let arguments = CommandLine.arguments
guard arguments.count == 2, let verb = Verb(rawValue: arguments[1]) else {
    emit("refused", ["code": Int(ExitCode.usage.rawValue), "field": "argv", "reason": "must be exactly one verb: check or run"])
    exit(ExitCode.usage.rawValue)
}

do {
    let description = try decodeLaunchDescription(try readDescription())
    let cwd = try checkAllocation(description)
    let held = try measureFiles(description)
    let configuration = try makeConfiguration(description)
    if let difference = inventoryFault(configuration, description) {
        throw fault(.inventoryMismatch, difference.field, difference.reason)
    }
    do { try configuration.validate() }
    catch { throw fault(.frameworkFailure, "validate", error.localizedDescription) }

    switch verb {
    case .check:
        var document = try JSONSerialization.data(withJSONObject: inventoryDocument(configuration), options: [.sortedKeys, .withoutEscapingSlashes])
        document.append(0x0A)
        FileHandle.standardOutput.write(document)
        withExtendedLifetime(held) {}
        exit(ExitCode.success.rawValue)
    case .run:
        try consumeHandoff(cwd)
        let machine = MachineRun(configuration: configuration, deadlineSeconds: description.deadlineSeconds)
        withExtendedLifetime(held) {}
        machine.start()
    }
} catch let launcherFault as LauncherFault {
    refuse(launcherFault)
} catch {
    refuse(fault(.invalidInput, "launcher", "failed: \(error.localizedDescription)"))
}

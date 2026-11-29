import Foundation

// The launch description, version 1, decoded strictly (#794). The host builds it in
// `server/overseer/guest/launch-description.ts`; this side enforces the same limits again and trusts
// nothing the host already checked.

let descriptionMaxBytes = 65_536
let scratchDiskBytes = 268_435_456
let packetSizeMin = 2560
let packetSizeMax = 67_108_864

struct BootFile { let path: String; let sha256: String }
struct KernelFile { let path: String; let sha256: String; let commandLine: String }
struct PacketFile { let path: String; let sha256: String; let size: Int }
struct ScratchFile { let path: String; let size: Int }

struct LaunchDescription {
    let run: String
    let kernel: KernelFile
    let initrd: BootFile?
    let root: BootFile
    let packet: PacketFile
    let scratch: ScratchFile
    let cpus: Int
    let memoryMiB: Int
    let deadlineSeconds: Int
}

/// Every member of every object outside quoted strings, so a duplicate the dictionary dropped is seen.
func objectMemberCount(_ bytes: [UInt8]) -> Int {
    struct Frame { let object: Bool; var commas: Int; var nonEmpty: Bool }
    var stack: [Frame] = []
    var total = 0, inString = false, escaped = false
    for byte in bytes {
        if inString {
            if escaped { escaped = false } else if byte == 0x5C { escaped = true } else if byte == 0x22 { inString = false }
            continue
        }
        switch byte {
        case 0x22:
            inString = true
            if !stack.isEmpty { stack[stack.count - 1].nonEmpty = true }
        case 0x7B, 0x5B:
            if !stack.isEmpty { stack[stack.count - 1].nonEmpty = true }
            stack.append(Frame(object: byte == 0x7B, commas: 0, nonEmpty: false))
        case 0x2C:
            if !stack.isEmpty { stack[stack.count - 1].commas += 1 }
        case 0x7D, 0x5D:
            guard let frame = stack.popLast() else { continue }
            if frame.object && frame.nonEmpty { total += frame.commas + 1 }
        default:
            if byte > 0x20, !stack.isEmpty { stack[stack.count - 1].nonEmpty = true }
        }
    }
    return total
}

private func record(_ value: Any?, _ field: String, keys: Set<String>) throws -> [String: Any] {
    guard let object = value as? [String: Any] else { throw fault(.invalidInput, field, "must be an object") }
    let present = Set(object.keys)
    if let missing = keys.subtracting(present).sorted().first { throw fault(.invalidInput, field == "" ? missing : "\(field).\(missing)", "is missing") }
    if let extra = present.subtracting(keys).sorted().first { throw fault(.invalidInput, field == "" ? extra : "\(field).\(extra)", "is not a description member") }
    return object
}

private func isBoolean(_ number: NSNumber) -> Bool { CFGetTypeID(number) == CFBooleanGetTypeID() }

private func integer(_ value: Any?, _ field: String, _ range: ClosedRange<Int>) throws -> Int {
    // A very large JSON number can decode as an NSDecimalNumber, which is not a CFNumber at all.
    guard let number = value as? NSNumber, CFGetTypeID(number) == CFNumberGetTypeID(), !isBoolean(number), !CFNumberIsFloatType(number) else {
        throw fault(.invalidInput, field, "must be an integer")
    }
    let int = number.intValue
    guard number == NSNumber(value: int), range.contains(int) else { throw fault(.invalidInput, field, "must be from \(range.lowerBound) to \(range.upperBound)") }
    return int
}

private func boolean(_ value: Any?, _ field: String) throws -> Bool {
    guard let number = value as? NSNumber, isBoolean(number) else { throw fault(.invalidInput, field, "must be true or false") }
    return number.boolValue
}

private func string(_ value: Any?, _ field: String) throws -> String {
    guard let text = value as? String else { throw fault(.invalidInput, field, "must be a string") }
    guard !text.unicodeScalars.contains("\0") else { throw fault(.invalidInput, field, "must not contain NUL") }
    return text
}

/// An absolute path with no empty, `.` or `..` component and no trailing slash: never the root itself.
func isNormalizedFilePath(_ path: String) -> Bool {
    guard path.hasPrefix("/"), !path.hasSuffix("/") else { return false }
    let components = path.dropFirst().split(separator: "/", omittingEmptySubsequences: false)
    return !components.isEmpty && components.allSatisfy { !$0.isEmpty && $0 != "." && $0 != ".." }
}

private func filePath(_ value: Any?, _ field: String) throws -> String {
    let path = try string(value, field)
    guard isNormalizedFilePath(path) else { throw fault(.invalidInput, field, "must be an absolute, normalized file path") }
    return path
}

private func digest(_ value: Any?, _ field: String) throws -> String {
    let text = try string(value, field)
    guard text.utf8.count == 64, text.utf8.allSatisfy({ (0x30...0x39).contains($0) || (0x61...0x66).contains($0) }) else {
        throw fault(.invalidInput, field, "must be a lowercase SHA-256")
    }
    return text
}

func isLowercaseUUID(_ text: String) -> Bool {
    let bytes = Array(text.utf8)
    guard bytes.count == 36 else { return false }
    for (index, byte) in bytes.enumerated() {
        if [8, 13, 18, 23].contains(index) { if byte != 0x2D { return false } }
        else if !((0x30...0x39).contains(byte) || (0x61...0x66).contains(byte)) { return false }
    }
    return true
}

/// The kernel command line's parameters as the kernel splits them: on spaces outside double quotes.
func commandLineParameters(_ line: String) -> [String] {
    var parameters: [String] = [], current = "", inQuote = false, started = false
    for character in line {
        if character == "\"" { inQuote.toggle(); started = true; continue }
        if character == " " && !inQuote {
            if started { parameters.append(current) }
            current = ""; started = false
            continue
        }
        current.append(character); started = true
    }
    if started { parameters.append(current) }
    return parameters
}

/// Why a command line could route a console to the verdict port, the guest's only serial port, or nil.
func consoleFault(_ line: String) -> String? {
    for parameter in commandLineParameters(line) {
        let key = parameter.split(separator: "=", maxSplits: 1, omittingEmptySubsequences: false).first.map(String.init) ?? parameter
        let value = parameter.contains("=") ? String(parameter[parameter.index(after: parameter.firstIndex(of: "=")!)...]) : nil
        if key == "earlycon" { return "names an early console" }
        if key == "console", let value {
            let device = value.split(separator: ",", maxSplits: 1, omittingEmptySubsequences: false).first.map(String.init) ?? value
            if device.hasPrefix("hvc") || device.hasPrefix("ttyS") || device.hasPrefix("ttyAMA") { return "names the serial console \(device)" }
        }
    }
    return nil
}

func decodeLaunchDescription(_ data: Data) throws -> LaunchDescription {
    let bytes = [UInt8](data)
    guard bytes.count <= descriptionMaxBytes else { throw fault(.invalidInput, "stdin", "is over \(descriptionMaxBytes) bytes") }
    guard String(data: data, encoding: .utf8) != nil, bytes.first == 0x7B else { throw fault(.invalidInput, "stdin", "must be one UTF-8 JSON object with no byte-order mark") }
    let parsed: Any
    do { parsed = try JSONSerialization.jsonObject(with: data, options: []) }
    catch { throw fault(.invalidInput, "stdin", "is not JSON") }

    let top = try record(parsed, "", keys: ["version", "run", "kernel", "initrd", "root", "packet", "scratch", "resources", "deadlineSeconds"])
    _ = try integer(top["version"], "version", 1...1)
    let run = try string(top["run"], "run")
    guard isLowercaseUUID(run) else { throw fault(.invalidInput, "run", "must be a lowercase UUID") }

    let kernelRecord = try record(top["kernel"], "kernel", keys: ["path", "sha256", "commandLine"])
    let commandLine = try string(kernelRecord["commandLine"], "kernel.commandLine")
    guard (1...2047).contains(commandLine.utf8.count), commandLine.utf8.allSatisfy({ (0x20...0x7E).contains($0) }) else {
        throw fault(.invalidInput, "kernel.commandLine", "must be 1 to 2047 printable ASCII bytes")
    }
    if let reason = consoleFault(commandLine) { throw fault(.invalidInput, "kernel.commandLine", reason) }
    let kernel = KernelFile(path: try filePath(kernelRecord["path"], "kernel.path"), sha256: try digest(kernelRecord["sha256"], "kernel.sha256"), commandLine: commandLine)

    var initrd: BootFile? = nil
    var initrdMembers = 0
    if !(top["initrd"] is NSNull) {
        let initrdRecord = try record(top["initrd"], "initrd", keys: ["path", "sha256"])
        initrd = BootFile(path: try filePath(initrdRecord["path"], "initrd.path"), sha256: try digest(initrdRecord["sha256"], "initrd.sha256"))
        initrdMembers = 2
    }

    let rootRecord = try record(top["root"], "root", keys: ["path", "sha256", "readOnly"])
    guard try boolean(rootRecord["readOnly"], "root.readOnly") else {
        throw fault(.invalidInput, "root.readOnly", "must be true: a writable root needs clone provenance (a later slice)")
    }
    let root = BootFile(path: try filePath(rootRecord["path"], "root.path"), sha256: try digest(rootRecord["sha256"], "root.sha256"))

    let packetRecord = try record(top["packet"], "packet", keys: ["path", "sha256", "size"])
    let packetSize = try integer(packetRecord["size"], "packet.size", packetSizeMin...packetSizeMax)
    guard packetSize % 512 == 0 else { throw fault(.invalidInput, "packet.size", "must be a multiple of 512") }
    let packet = PacketFile(path: try filePath(packetRecord["path"], "packet.path"), sha256: try digest(packetRecord["sha256"], "packet.sha256"), size: packetSize)

    let scratchRecord = try record(top["scratch"], "scratch", keys: ["path", "size"])
    let scratch = ScratchFile(path: try filePath(scratchRecord["path"], "scratch.path"), size: try integer(scratchRecord["size"], "scratch.size", scratchDiskBytes...scratchDiskBytes))

    let resources = try record(top["resources"], "resources", keys: ["cpus", "memoryMiB"])
    let cpus = try integer(resources["cpus"], "resources.cpus", 1...64)
    let memoryMiB = try integer(resources["memoryMiB"], "resources.memoryMiB", 256...65_536)
    let deadlineSeconds = try integer(top["deadlineSeconds"], "deadlineSeconds", 1...3600)

    // Exact key sets passed, so the decoded member total is fixed; the raw text must agree.
    // Top 9, kernel 3, initrd 2 or none, root 3, packet 3, scratch 2, resources 2.
    let expected = 9 + 3 + initrdMembers + 3 + 3 + 2 + 2
    guard objectMemberCount(bytes) == expected else { throw fault(.invalidInput, "stdin", "repeats a member") }

    return LaunchDescription(run: run, kernel: kernel, initrd: initrd, root: root, packet: packet, scratch: scratch,
                             cpus: cpus, memoryMiB: memoryMiB, deadlineSeconds: deadlineSeconds)
}

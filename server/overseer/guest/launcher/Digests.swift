import CryptoKit
import Foundation

// The guest launcher's own measurement of what it will attach (#794).
//
// It checks the working directory is the run's allocation. It opens every input without following a
// final link or blocking, and requires each to be a regular file at its physical path. It requires the
// root, packet and scratch, and the kernel and initrd against the allocation files, to be distinct
// backing objects; that runs before any role check, so a hard link is reported as an alias. Then come
// the packet's and scratch's owner, links, mode and length, and the SHA-256 of the kernel, initrd, root
// and packet through the held descriptors.
//
// The framework later opens these files by URL. From this measurement to that open, and from the host's
// measurement of the launcher to its spawn by path, the host's files and folders must stay as they are,
// as `run-directories.ts` already requires of the run folder.

struct HeldFile {
    let field: String
    let path: String
    let descriptor: Int32
    let device: Int64
    let inode: UInt64
    let mode: UInt16
    let owner: UInt32
    let links: UInt16
    let size: Int64
}

func physicalPath(_ path: String) -> String? {
    guard let resolved = realpath(path, nil) else { return nil }
    defer { free(resolved) }
    return String(cString: resolved)
}

/// The working directory, which must be the run's own allocation, physically.
func checkAllocation(_ description: LaunchDescription) throws -> String {
    guard let current = getcwd(nil, 0) else { throw fault(.invalidInput, "cwd", "cannot be read") }
    let cwd = String(cString: current)
    free(current)
    guard physicalPath(cwd) == cwd else { throw fault(.invalidInput, "cwd", "must be a physical path") }
    guard (cwd as NSString).lastPathComponent == description.run else { throw fault(.invalidInput, "run", "is not the working directory's run") }
    guard description.packet.path == cwd + "/packet.img" else { throw fault(.invalidInput, "packet.path", "must be this run's packet.img") }
    guard description.scratch.path == cwd + "/scratch.img" else { throw fault(.invalidInput, "scratch.path", "must be this run's scratch.img") }
    return cwd
}

func openHeld(_ path: String, _ field: String) throws -> HeldFile {
    guard let physical = physicalPath(path) else { throw fault(.invalidInput, field, "is missing") }
    guard physical == path else { throw fault(.invalidInput, field, "must be the file's physical path") }
    let descriptor = open(path, O_RDONLY | O_NOFOLLOW | O_NONBLOCK | O_CLOEXEC)
    guard descriptor >= 0 else { throw fault(.invalidInput, field, "cannot be opened (errno \(errno))") }
    var info = stat()
    guard fstat(descriptor, &info) == 0 else { close(descriptor); throw fault(.invalidInput, field, "cannot be read (errno \(errno))") }
    guard (info.st_mode & S_IFMT) == S_IFREG else { close(descriptor); throw fault(.invalidInput, field, "is not a regular file") }
    return HeldFile(field: field, path: path, descriptor: descriptor, device: Int64(info.st_dev), inode: UInt64(info.st_ino),
                    mode: UInt16(info.st_mode & 0o7777), owner: UInt32(info.st_uid), links: UInt16(info.st_nlink), size: Int64(info.st_size))
}

func sha256(of file: HeldFile) throws -> String {
    var hasher = SHA256()
    var buffer = [UInt8](repeating: 0, count: 1 << 20)
    var offset: off_t = 0
    while true {
        let count = buffer.withUnsafeMutableBytes { pread(file.descriptor, $0.baseAddress, $0.count, offset) }
        if count < 0 { if errno == EINTR { continue }; throw fault(.invalidInput, file.field, "cannot be read (errno \(errno))") }
        if count == 0 { break }
        hasher.update(data: buffer[0..<count])
        offset += off_t(count)
    }
    return hasher.finalize().map { String(format: "%02x", $0) }.joined()
}

/// Every input held open and measured, or the first fault. The descriptors stay open until exit.
func measureFiles(_ description: LaunchDescription) throws -> [HeldFile] {
    var held: [HeldFile] = []
    do {
        let kernel = try openHeld(description.kernel.path, "kernel.path"); held.append(kernel)
        let initrd = try description.initrd.map { try openHeld($0.path, "initrd.path") }; if let initrd { held.append(initrd) }
        let root = try openHeld(description.root.path, "root.path"); held.append(root)
        let packet = try openHeld(description.packet.path, "packet.path"); held.append(packet)
        let scratch = try openHeld(description.scratch.path, "scratch.path"); held.append(scratch)

        // Identity first: an alias is named as one even if it would also fail a link or mode check.
        var pairs: [(HeldFile, HeldFile)] = [(root, packet), (root, scratch), (packet, scratch), (kernel, packet), (kernel, scratch)]
        if let initrd { pairs += [(initrd, packet), (initrd, scratch)] }
        for (first, second) in pairs where first.device == second.device && first.inode == second.inode {
            throw fault(.invalidInput, first.field, "aliases \(second.field)")
        }

        let uid = getuid()
        for (file, mode) in [(packet, UInt16(0o400)), (scratch, UInt16(0o600))] {
            guard file.owner == uid else { throw fault(.invalidInput, file.field, "is not owned by the runner") }
            guard file.links == 1 else { throw fault(.invalidInput, file.field, "has \(file.links) links, not 1") }
            guard file.mode == mode else { throw fault(.invalidInput, file.field, "has mode \(String(file.mode, radix: 8)), not \(String(mode, radix: 8))") }
        }
        guard packet.size == Int64(description.packet.size) else { throw fault(.measurementMismatch, "packet.size", "is \(packet.size) bytes, not \(description.packet.size)") }
        guard scratch.size == Int64(description.scratch.size) else { throw fault(.measurementMismatch, "scratch.size", "is \(scratch.size) bytes, not \(description.scratch.size)") }

        var digests: [(HeldFile, String, String)] = [(kernel, "kernel.sha256", description.kernel.sha256), (root, "root.sha256", description.root.sha256),
                                                     (packet, "packet.sha256", description.packet.sha256)]
        if let initrd, let expected = description.initrd { digests.insert((initrd, "initrd.sha256", expected.sha256), at: 1) }
        for (file, field, expected) in digests {
            guard try sha256(of: file) == expected else { throw fault(.measurementMismatch, field, "does not match the measured file") }
        }
        return held
    } catch {
        for file in held { close(file.descriptor) }
        throw error
    }
}

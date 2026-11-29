import Foundation
import Virtualization

// One guest's life in `run` (#794). The single-use hand-off is consumed before any VM exists. Then the
// VM starts with a deadline and signal handling armed. The first deadline or interruption is latched,
// even while starting, and turned into one destructive stop as soon as the VM can stop. Each end maps
// to one exit code:
// - 0: the guest stopped itself with nothing pending;
// - 70: a VM or stop error;
// - 71: a completed deadline stop;
// - 72: a completed signal stop;
// - 73: a start failure.
// The host owns the outer kill.

let handoffName = "guest-launch"

/// Consumes the host's hand-off marker by an atomic unlink. A missing or already consumed one refuses.
func consumeHandoff(_ cwd: String) throws {
    let path = cwd + "/" + handoffName
    var info = stat()
    guard lstat(path, &info) == 0 else { throw fault(.invalidInput, "handoff", "is missing or already consumed") }
    guard (info.st_mode & S_IFMT) == S_IFREG, info.st_uid == getuid(), (info.st_mode & 0o7777) == 0o400 else {
        throw fault(.invalidInput, "handoff", "is not the host's marker")
    }
    guard unlink(path) == 0 else { throw fault(.invalidInput, "handoff", "could not be consumed (errno \(errno))") }
}

enum PendingCause { case deadline, signal(Int32) }

final class MachineRun: NSObject, VZVirtualMachineDelegate {
    private let machine: VZVirtualMachine
    private let deadlineSeconds: Int
    private var pending: PendingCause?
    private var stopRequested = false
    private var signalSources: [DispatchSourceSignal] = []
    private var deadline: DispatchSourceTimer?

    init(configuration: VZVirtualMachineConfiguration, deadlineSeconds: Int) {
        machine = VZVirtualMachine(configuration: configuration, queue: .main)
        self.deadlineSeconds = deadlineSeconds
        super.init()
        machine.delegate = self
    }

    private func state() -> String {
        switch machine.state {
        case .stopped: return "stopped"
        case .running: return "running"
        case .paused: return "paused"
        case .error: return "error"
        case .starting: return "starting"
        case .pausing: return "pausing"
        case .resuming: return "resuming"
        case .stopping: return "stopping"
        case .saving: return "saving"
        case .restoring: return "restoring"
        @unknown default: return "unknown"
        }
    }

    private func causeName() -> String? {
        switch pending {
        case .deadline: return "deadline"
        case .signal(let number): return "signal \(number)"
        case nil: return nil
        }
    }

    private func finish(_ code: ExitCode, _ fields: [String: Any] = [:]) -> Never {
        var all = fields
        all["code"] = Int(code.rawValue)
        all["state"] = state()
        if let cause = causeName() { all["pending"] = cause }
        emit("exit", all)
        exit(code.rawValue)
    }

    /// Arms signals and the deadline, then starts; never returns.
    func start() -> Never {
        for number in [SIGTERM, SIGINT, SIGHUP] {
            signal(number, SIG_IGN)
            let source = DispatchSource.makeSignalSource(signal: number, queue: .main)
            source.setEventHandler { [unowned self] in self.interrupt(.signal(number)) }
            source.resume()
            signalSources.append(source)
        }
        let timer = DispatchSource.makeTimerSource(queue: .main)
        timer.schedule(deadline: .now() + .seconds(deadlineSeconds))
        timer.setEventHandler { [unowned self] in self.interrupt(.deadline) }
        timer.resume()
        deadline = timer

        emit("start", ["state": state()])
        machine.start { [unowned self] result in
            switch result {
            case .success:
                emit("started", ["state": self.state()])
                if self.pending != nil { self.requestStop() }
            case .failure(let error):
                self.finish(.startFailure, ["error": error.localizedDescription])
            }
        }
        dispatchMain()
    }

    private func interrupt(_ cause: PendingCause) {
        if pending == nil { pending = cause }
        if machine.state == .running || machine.state == .paused { requestStop() }
        // Starting: latched, and stopped once the start completes.
    }

    private func requestStop() {
        guard !stopRequested, machine.canStop else { return }
        stopRequested = true
        emit("stop-request", ["state": state(), "pending": causeName() ?? NSNull()])
        machine.stop { [unowned self] error in
            if let error { self.finish(.machineError, ["error": error.localizedDescription]) }
            switch self.pending {
            case .deadline: self.finish(.deadlineStop)
            case .signal: self.finish(.signalStop)
            case nil: self.finish(.machineError, ["error": "stopped with no cause"])
            }
        }
    }

    func guestDidStop(_ virtualMachine: VZVirtualMachine) {
        switch pending {
        case nil: finish(.success)
        case .deadline: finish(.deadlineStop, ["guest": "stopped itself"])
        case .signal: finish(.signalStop, ["guest": "stopped itself"])
        }
    }

    func virtualMachine(_ virtualMachine: VZVirtualMachine, didStopWithError error: Error) {
        finish(.machineError, ["error": error.localizedDescription])
    }
}

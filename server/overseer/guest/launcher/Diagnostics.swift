import Foundation

// The guest launcher's exit codes and its one diagnostic format (#794). Stdout carries only guest
// serial bytes in `run`, or the inventory in `check`; everything the launcher says goes to stderr,
// one sorted-key JSON object per line.

enum ExitCode: Int32 {
    case success = 0
    case usage = 64
    case invalidInput = 65
    case measurementMismatch = 66
    case inventoryMismatch = 67
    case frameworkFailure = 68
    case machineError = 70
    case deadlineStop = 71
    case signalStop = 72
    case startFailure = 73
}

struct LauncherFault: Error {
    let code: ExitCode
    let field: String
    let reason: String
}

func fault(_ code: ExitCode, _ field: String, _ reason: String) -> LauncherFault {
    LauncherFault(code: code, field: field, reason: reason)
}

/// One JSON line on stderr. Values must be JSON-compatible.
func emit(_ event: String, _ fields: [String: Any] = [:]) {
    var object = fields
    object["event"] = event
    guard JSONSerialization.isValidJSONObject(object),
          var data = try? JSONSerialization.data(withJSONObject: object, options: [.sortedKeys, .withoutEscapingSlashes])
    else { return }
    data.append(0x0A)
    FileHandle.standardError.write(data)
}

/// Reports a refusal on stderr and exits with its code. Stdout is never written.
func refuse(_ fault: LauncherFault) -> Never {
    emit("refused", ["code": Int(fault.code.rawValue), "field": fault.field, "reason": fault.reason])
    exit(fault.code.rawValue)
}

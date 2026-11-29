"""One reader's verdict, collected and framed for the guest-to-host verdict port (#803).

Pure functions over bytes and open descriptors, so the PID 1 supervisor (reader_init) and the unit
tests import the same code. The rules mirror the host's:

- Claude: server/overseer/reader-result.ts claudeOutcome. One session start, a successful terminal
  result for that session, only the selected model, and structured_output.
- Codex: the bounded last-message read in codexOutcome. One regular single-link file, opened without
  following links, holding strict UTF-8 and exactly one JSON value.
- The frame: server/overseer/guest/verdict-frame.ts, whose payload guest-verdict.ts reads as exactly
  {"run": ..., "verdict": ...}.

Provider accounting and qualification stay with their existing owners.
"""

import hashlib
import json
import os
import re
import stat

VERDICT_MAX_BYTES = 1_048_519
ENVELOPE_MAX_BYTES = 1_048_576
STREAM_LINE_MAX_BYTES = 1024 * 1024
SPOOL_MAX_BYTES = 8 * 1024 * 1024
LAST_MESSAGE = 'last-message.json'

RUN_ID = re.compile(r'[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}')
SESSION_ID = re.compile(r'[A-Za-z0-9_-]{1,128}')
MODEL = re.compile(r'[A-Za-z0-9][A-Za-z0-9._-]{0,99}')


class Refused(Exception):
    """A result that cannot be published. The reason is one closed, machine-readable word; a detail, when
    given, is a bounded diagnostic for the host's operator and never part of a result."""

    def __init__(self, reason, detail=None):
        super().__init__(reason if detail is None else f'{reason}: {detail}')
        self.reason = reason


def _no_constant(name):
    raise ValueError(f'{name} is not JSON')


def strict_json(text):
    """One JSON value as JSON.parse reads it: NaN and Infinity are refused, trailing data too."""
    return json.loads(text, parse_constant=_no_constant)


def _utf8(data):
    try:
        return data.decode('utf-8', errors='strict')
    except UnicodeDecodeError:
        raise Refused('not-utf8') from None


def stream_events(stdout):
    """The JSON objects among the reader's stdout lines. A line over 1 MiB is a fault, as the host's stream reader treats it."""
    if len(stdout) > SPOOL_MAX_BYTES:
        raise Refused('overflow')
    events = []
    for line in stdout.split(b'\n'):
        if len(line) > STREAM_LINE_MAX_BYTES:
            raise Refused('oversized-event')
        text = _utf8(line)
        try:
            value = strict_json(text)
        except ValueError:
            continue
        if isinstance(value, dict):
            events.append(value)
    return events


def claude_verdict(stdout, model):
    """The serialized structured_output of a Claude stream that meets every claudeOutcome condition."""
    if not isinstance(model, str) or not MODEL.fullmatch(model):
        raise Refused('bad-model')
    events = stream_events(stdout)
    starts = [event for event in events if event.get('type') == 'system' and event.get('subtype') == 'init']
    if len(starts) != 1:
        raise Refused('session-count')
    session = starts[0].get('session_id')
    if not isinstance(session, str) or not SESSION_ID.fullmatch(session):
        raise Refused('unusable-session')
    results = [event for event in events if event.get('type') == 'result']
    if not results or results[-1].get('session_id') != session:
        raise Refused('no-terminal-result')
    terminal = results[-1]
    if terminal.get('subtype') != 'success' or terminal.get('is_error') is not False:
        raise Refused('reader-error')
    models = set()
    for event in events:
        message = event.get('message') if event.get('type') == 'assistant' else None
        if isinstance(message, dict) and isinstance(message.get('model'), str):
            models.add(message['model'])
    usage = terminal.get('modelUsage')
    if usage is not None and not isinstance(usage, dict):
        raise Refused('model-mismatch')
    models.update(usage or {})
    if not models or any(name != model for name in models):
        raise Refused('model-mismatch')
    if 'structured_output' not in terminal:
        raise Refused('no-structured-output')
    try:
        verdict = json.dumps(terminal['structured_output'], ensure_ascii=True, separators=(',', ':'), allow_nan=False).encode('ascii')
    except ValueError:
        raise Refused('not-json') from None
    if len(verdict) > VERDICT_MAX_BYTES:
        raise Refused('over-bound')
    return verdict


def read_bounded(fd, limit, read=os.read):
    """Up to limit bytes from fd, continuing short reads until end of file."""
    chunks, total = [], 0
    while total < limit:
        chunk = read(fd, min(65536, limit - total))
        if not chunk:
            break
        chunks.append(chunk)
        total += len(chunk)
    return b''.join(chunks)


def codex_verdict(tmp_fd, read=os.read):
    """The raw bytes of Codex's last message, read from the run's checked tmp directory descriptor."""
    flags = os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK | os.O_CLOEXEC | getattr(os, 'O_NOCTTY', 0)
    try:
        fd = os.open(LAST_MESSAGE, flags, dir_fd=tmp_fd)
    except FileNotFoundError:
        raise Refused('no-last-message') from None
    except OSError:
        raise Refused('last-message-unsafe') from None
    try:
        facts = os.fstat(fd)
        if not stat.S_ISREG(facts.st_mode) or facts.st_nlink != 1:
            raise Refused('last-message-unsafe')
        if facts.st_size > VERDICT_MAX_BYTES:
            raise Refused('over-bound')
        data = read_bounded(fd, VERDICT_MAX_BYTES + 1, read)
    finally:
        os.close(fd)
    if len(data) > VERDICT_MAX_BYTES:
        raise Refused('over-bound')
    try:
        strict_json(_utf8(data))
    except ValueError:
        raise Refused('not-json') from None
    return data


def envelope(run_id, verdict):
    """The compact {"run":"<uuid>","verdict":<verdict>} payload the host's guestVerdict reads."""
    if not isinstance(run_id, str) or not RUN_ID.fullmatch(run_id):
        raise Refused('bad-run')
    if not isinstance(verdict, bytes) or len(verdict) > VERDICT_MAX_BYTES:
        raise Refused('over-bound')
    payload = b'{"run":"' + run_id.encode('ascii') + b'","verdict":' + verdict + b'}'
    if len(payload) > ENVELOPE_MAX_BYTES:
        raise Refused('over-bound')
    return payload


def frame(run_id, payload):
    """overseer-guest-result 1 <run-id> <length> <sha256>\\n<payload>\\n"""
    if not isinstance(run_id, str) or not RUN_ID.fullmatch(run_id):
        raise Refused('bad-run')
    if not isinstance(payload, bytes) or len(payload) > ENVELOPE_MAX_BYTES:
        raise Refused('over-bound')
    header = f'overseer-guest-result 1 {run_id} {len(payload)} {hashlib.sha256(payload).hexdigest()}\n'
    return header.encode('ascii') + payload + b'\n'


def write_all(fd, data, write=os.write):
    """Writes every byte, continuing a short write from the first unwritten byte. A failure raises: no second frame."""
    view, done = memoryview(data), 0
    while done < len(view):
        written = write(fd, view[done:])
        if not isinstance(written, int) or written <= 0:
            raise OSError('the verdict port accepted no bytes')
        done += written
    return done

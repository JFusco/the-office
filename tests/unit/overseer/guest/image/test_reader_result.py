"""Unit tests for server/overseer/guest/image/reader_result.py (#803).

Run in the builder guest with the image's interpreter:
    /usr/bin/python3.14 -I -B -m unittest discover -v -s /opt/overseer-tests -p 'test_reader_*.py'
"""

import hashlib
import json
import os
import sys
import tempfile
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
for candidate in (HERE, os.path.join(HERE, '..', '..', '..', '..', '..', 'server', 'overseer', 'guest', 'image')):
    if os.path.exists(os.path.join(candidate, 'reader_result.py')):
        sys.path.insert(0, os.path.abspath(candidate))
        break

import reader_result  # noqa: E402
from reader_result import Refused  # noqa: E402

RUN = '0f1e2d3c-4b5a-4987-8a6b-5c4d3e2f1a0b'
MODEL = 'claude-sonnet-5-5'


def line(value):
    return json.dumps(value, ensure_ascii=False).encode('utf-8')


def stream(*events, tail=b''):
    return b'\n'.join(event if isinstance(event, bytes) else line(event) for event in events) + b'\n' + tail


START = {'type': 'system', 'subtype': 'init', 'session_id': 'session-1'}
ASSISTANT = {'type': 'assistant', 'message': {'model': MODEL, 'content': []}}
RESULT = {'type': 'result', 'subtype': 'success', 'is_error': False, 'session_id': 'session-1', 'modelUsage': {MODEL: {}}, 'structured_output': {'verdict': 'café', 'n': [1, 2]}}


def refused(test, reason, run, *args):
    """Refused for exactly this reason; any other outcome, an unexpected exception included, fails the assertion."""
    try:
        run(*args)
    except Exception as error:  # noqa: BLE001 - every outcome is asserted below
        test.assertIsInstance(error, Refused, f'{type(error).__name__}: {error}')
        test.assertEqual(error.reason, reason)
    else:
        test.fail(f'not refused; expected {reason}')


class StrictJson(unittest.TestCase):
    def test_reads_one_value_as_json_parse_does(self):
        self.assertEqual(reader_result.strict_json(' {"a": [1, "b"]} \n'), {'a': [1, 'b']})
        for text in ('NaN', '[Infinity]', '{"a": -Infinity}', '{} {}', '', '﻿{}', "{'a': 1}"):
            with self.assertRaises(ValueError, msg=text):
                reader_result.strict_json(text)


class ClaudeVerdict(unittest.TestCase):
    def test_a_complete_stream_yields_compact_ascii_structured_output(self):
        verdict = reader_result.claude_verdict(stream(START, b'not json', ASSISTANT, b'[1]', RESULT), MODEL)
        self.assertEqual(verdict, b'{"verdict":"caf\\u00e9","n":[1,2]}')
        self.assertEqual(json.loads(verdict), RESULT['structured_output'])
        no_usage = dict(RESULT)
        del no_usage['modelUsage']
        self.assertEqual(reader_result.claude_verdict(stream(START, ASSISTANT, no_usage), MODEL), verdict)
        usage_only = dict(RESULT, modelUsage={MODEL: {}})
        self.assertEqual(reader_result.claude_verdict(stream(START, usage_only), MODEL), verdict)
        null_output = dict(RESULT, structured_output=None)
        self.assertEqual(reader_result.claude_verdict(stream(START, ASSISTANT, null_output), MODEL), b'null')

    def test_exactly_one_usable_session_start(self):
        refused(self, 'session-count', reader_result.claude_verdict, stream(ASSISTANT, RESULT), MODEL)
        refused(self, 'session-count', reader_result.claude_verdict, stream(START, START, ASSISTANT, RESULT), MODEL)
        for session in ('', 'a b', 'x' * 129, 7, None):
            refused(self, 'unusable-session', reader_result.claude_verdict, stream(dict(START, session_id=session), ASSISTANT, RESULT), MODEL)

    def test_the_last_result_must_succeed_for_that_session(self):
        refused(self, 'no-terminal-result', reader_result.claude_verdict, stream(START, ASSISTANT), MODEL)
        refused(self, 'no-terminal-result', reader_result.claude_verdict, stream(START, ASSISTANT, dict(RESULT, session_id='other')), MODEL)
        refused(self, 'no-terminal-result', reader_result.claude_verdict, stream(START, ASSISTANT, RESULT, dict(RESULT, session_id='other')), MODEL)
        refused(self, 'reader-error', reader_result.claude_verdict, stream(START, ASSISTANT, dict(RESULT, subtype='error_max_turns')), MODEL)
        refused(self, 'reader-error', reader_result.claude_verdict, stream(START, ASSISTANT, dict(RESULT, is_error=True)), MODEL)
        refused(self, 'reader-error', reader_result.claude_verdict, stream(START, ASSISTANT, dict(RESULT, is_error=0)), MODEL)
        missing = dict(RESULT)
        del missing['is_error']
        refused(self, 'reader-error', reader_result.claude_verdict, stream(START, ASSISTANT, missing), MODEL)

    def test_only_the_selected_model_ran(self):
        other = {'type': 'assistant', 'message': {'model': 'claude-haiku-5-5'}}
        refused(self, 'model-mismatch', reader_result.claude_verdict, stream(START, ASSISTANT, other, RESULT), MODEL)
        refused(self, 'model-mismatch', reader_result.claude_verdict, stream(START, ASSISTANT, dict(RESULT, modelUsage={MODEL: {}, 'claude-haiku-5-5': {}})), MODEL)
        bare = dict(RESULT, modelUsage=None)
        refused(self, 'model-mismatch', reader_result.claude_verdict, stream(START, bare), MODEL)
        refused(self, 'model-mismatch', reader_result.claude_verdict, stream(START, ASSISTANT, dict(RESULT, modelUsage=[MODEL])), MODEL)
        refused(self, 'bad-model', reader_result.claude_verdict, stream(START, ASSISTANT, RESULT), 'bad model')

    def test_the_output_must_exist_serialize_and_fit(self):
        missing = dict(RESULT)
        del missing['structured_output']
        refused(self, 'no-structured-output', reader_result.claude_verdict, stream(START, ASSISTANT, missing), MODEL)
        huge = b'{"type":"result","subtype":"success","is_error":false,"session_id":"session-1","structured_output":1e400}'
        refused(self, 'not-json', reader_result.claude_verdict, stream(START, ASSISTANT, huge), MODEL)
        # Escaping widens each two-byte character to six, so a line under 1 MiB can serialize past the verdict bound.
        fits = 'é' * 174_752 + 'x' * 5
        self.assertEqual(len(reader_result.claude_verdict(stream(START, ASSISTANT, dict(RESULT, structured_output=fits)), MODEL)), reader_result.VERDICT_MAX_BYTES)
        refused(self, 'over-bound', reader_result.claude_verdict, stream(START, ASSISTANT, dict(RESULT, structured_output=fits + 'x')), MODEL)

    def test_the_stream_is_bounded_utf8(self):
        refused(self, 'oversized-event', reader_result.claude_verdict, stream(START, b'x' * (reader_result.STREAM_LINE_MAX_BYTES + 1), ASSISTANT, RESULT), MODEL)
        self.assertTrue(reader_result.claude_verdict(stream(START, b' ' * reader_result.STREAM_LINE_MAX_BYTES, ASSISTANT, RESULT), MODEL))
        refused(self, 'not-utf8', reader_result.claude_verdict, stream(START, b'\xff', ASSISTANT, RESULT), MODEL)
        refused(self, 'overflow', reader_result.claude_verdict, b'\n' * (reader_result.SPOOL_MAX_BYTES + 1), MODEL)


class CodexVerdict(unittest.TestCase):
    def setUp(self):
        self.folder = tempfile.TemporaryDirectory()
        self.tmp = os.open(self.folder.name, os.O_RDONLY | os.O_DIRECTORY)
        self.path = os.path.join(self.folder.name, reader_result.LAST_MESSAGE)

    def tearDown(self):
        os.close(self.tmp)
        self.folder.cleanup()

    def write(self, data):
        with open(self.path, 'wb') as handle:
            handle.write(data)

    def test_the_raw_last_message_is_returned_when_it_is_one_json_value(self):
        self.write(b'{"verdict": "ok"}\n')
        self.assertEqual(reader_result.codex_verdict(self.tmp), b'{"verdict": "ok"}\n')
        self.write(b'"' + b'x' * (reader_result.VERDICT_MAX_BYTES - 2) + b'"')
        self.assertEqual(len(reader_result.codex_verdict(self.tmp)), reader_result.VERDICT_MAX_BYTES)

    def test_a_missing_or_unsafe_file_is_refused(self):
        refused(self, 'no-last-message', reader_result.codex_verdict, self.tmp)
        os.symlink('/etc/hosts', self.path)
        refused(self, 'last-message-unsafe', reader_result.codex_verdict, self.tmp)
        os.unlink(self.path)
        os.mkfifo(self.path)
        refused(self, 'last-message-unsafe', reader_result.codex_verdict, self.tmp)
        os.unlink(self.path)
        os.mkdir(self.path)
        refused(self, 'last-message-unsafe', reader_result.codex_verdict, self.tmp)
        os.rmdir(self.path)
        self.write(b'{}')
        os.link(self.path, self.path + '.second')
        refused(self, 'last-message-unsafe', reader_result.codex_verdict, self.tmp)

    def test_overflow_is_caught_by_reported_size_and_by_actual_reads(self):
        self.write(b'"' + b'x' * (reader_result.VERDICT_MAX_BYTES - 1) + b'"')
        refused(self, 'over-bound', reader_result.codex_verdict, self.tmp)
        self.write(b'{}')
        refused(self, 'over-bound', reader_result.codex_verdict, self.tmp, lambda fd, size: b' ' * size)
        # A reported size over the bound is refused before any read, whatever the reads would return.
        self.write(b' ' * (reader_result.VERDICT_MAX_BYTES + 1))
        parts = [b'{}', b'']
        refused(self, 'over-bound', reader_result.codex_verdict, self.tmp, lambda fd, size: parts.pop(0) if parts else b'')

    def test_the_content_must_be_strict_utf8_and_one_json_value(self):
        for data, reason in ((b'{"a": "\xff"}', 'not-utf8'), (b'not json', 'not-json'), (b'{} {}', 'not-json'),
                             (b'\xef\xbb\xbf{}', 'not-json'), (b'NaN', 'not-json'), (b'', 'not-json')):
            self.write(data)
            refused(self, reason, reader_result.codex_verdict, self.tmp)


class Framing(unittest.TestCase):
    def test_the_envelope_is_exactly_run_and_verdict(self):
        self.assertEqual(reader_result.envelope(RUN, b'{"a":1}'), b'{"run":"' + RUN.encode() + b'","verdict":{"a":1}}')
        largest = reader_result.envelope(RUN, b'"' + b'x' * (reader_result.VERDICT_MAX_BYTES - 2) + b'"')
        self.assertEqual(len(largest), reader_result.ENVELOPE_MAX_BYTES)
        refused(self, 'over-bound', reader_result.envelope, RUN, b'x' * (reader_result.VERDICT_MAX_BYTES + 1))
        refused(self, 'over-bound', reader_result.envelope, RUN, '{}')
        for run in (RUN.upper(), RUN[:-1], RUN + 'a', 7):
            refused(self, 'bad-run', reader_result.envelope, run, b'{}')

    def test_the_frame_has_the_7h_header_payload_and_final_lf(self):
        payload = reader_result.envelope(RUN, b'{"a":1}')
        frame = reader_result.frame(RUN, payload)
        header = f'overseer-guest-result 1 {RUN} {len(payload)} {hashlib.sha256(payload).hexdigest()}\n'.encode()
        self.assertEqual(frame, header + payload + b'\n')
        self.assertEqual(reader_result.frame(RUN, b''), f'overseer-guest-result 1 {RUN} 0 {hashlib.sha256(b"").hexdigest()}\n\n'.encode())
        refused(self, 'over-bound', reader_result.frame, RUN, b'x' * (reader_result.ENVELOPE_MAX_BYTES + 1))
        refused(self, 'bad-run', reader_result.frame, 'run', b'{}')

    def test_short_writes_continue_from_the_first_unwritten_byte(self):
        written = []

        def short(fd, view):
            written.append(bytes(view[:3]))
            return len(written[-1])
        self.assertEqual(reader_result.write_all(9, b'abcdefgh', short), 8)
        self.assertEqual(written, [b'abc', b'def', b'gh'])
        # A zero-byte write ends the frame at once; it is never retried. The writer refuses a second call, so a
        # retry is a bounded, asserted failure rather than a loop.
        zero_calls = []

        def zero(fd, view):
            zero_calls.append(1)
            if len(zero_calls) > 1:
                raise OSError('a zero-byte write was retried')
            return 0
        with self.assertRaises(OSError):
            reader_result.write_all(9, b'abc', zero)
        self.assertEqual(len(zero_calls), 1)
        calls = []

        def fails(fd, view):
            calls.append(1)
            if len(calls) > 1:
                raise OSError('port gone')
            return 1
        with self.assertRaises(OSError):
            reader_result.write_all(9, b'abc', fails)
        self.assertEqual(len(calls), 2)

    def test_short_reads_continue_to_the_limit(self):
        chunks = [b'ab', b'c', b'defg', b'']
        self.assertEqual(reader_result.read_bounded(3, 5, lambda fd, size: chunks.pop(0)[:size]), b'abcde')
        parts = [b'ab', b'']
        self.assertEqual(reader_result.read_bounded(3, 10, lambda fd, size: parts.pop(0)), b'ab')


if __name__ == '__main__':
    unittest.main()

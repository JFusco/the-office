"""Read one previously downloaded immutable source for the Office verifier."""
import json
from pathlib import Path
import sys

# Python isolated mode excludes the script directory from imports.
sys.path.insert(0, str(Path(__file__).resolve().parent))
from source_document import describe

request = json.load(sys.stdin)
content = Path(request['path']).read_bytes()
if len(content) > 16 * 1024 * 1024:
    raise ValueError('Official source exceeds the capture limit')
document, text = describe(content.decode('utf-8'), request['url'], request['locators'], resolved=request.get('resolved'))
print(json.dumps({'document': document, 'text': text}, ensure_ascii=False))

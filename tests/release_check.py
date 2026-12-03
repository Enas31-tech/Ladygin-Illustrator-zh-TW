"""No dependencies beyond Python standard library. Validate frozen payload."""
import hashlib
import json
from pathlib import Path
from xml.etree import ElementTree as ET
root = Path(__file__).resolve().parents[1]
ext = root / 'extension'
expected = json.loads((root / 'payload-sha256.json').read_text(encoding='utf-8-sig'))
actual = {p.relative_to(ext).as_posix(): hashlib.sha256(p.read_bytes()).hexdigest().upper() for p in ext.rglob('*') if p.is_file()}
assert expected == actual, 'Payload files/hash mismatch'
manifest = json.loads((root / 'manifest.json').read_text(encoding='utf-8-sig'))
assert len(manifest) == 32
assert len({x['localized'] for x in manifest}) == 32
for x in manifest:
    assert (ext / 'jsx' / 'scripts' / x['localized']).is_file()
    assert (root / 'upstream' / x['original']).is_file()
assert ET.parse(ext / 'CSXS' / 'manifest.xml').getroot().attrib['ExtensionBundleVersion'] == '3.0.0'
for name in ('Install.cmd', 'Uninstall.cmd', 'Restore.cmd', 'Verify.cmd', 'LICENSE', 'DISCLAIMER.md', 'NOTICE.md', 'THIRD-PARTY-NOTICES.md', 'SECURITY.md', 'PRIVACY.md', 'support/index.html', 'support/config.js', 'support/css/style.css', 'support/js/main.js'):
    assert (root / name).is_file(), name
print(f'PASS: {len(actual)} payload hashes, 32 scripts, manifest and required files.')

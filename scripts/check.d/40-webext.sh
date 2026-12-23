# shellcheck shell=sh
# Reads the built manifest, so it does not matter how the project writes it.
if full; then
  run ext-permissions "$PYTHON" -B -c '
import json, pathlib
manifest = json.load(open("dist/manifest.json"))
assert manifest["manifest_version"] == 3, "not a Manifest V3 extension"
doc = pathlib.Path("docs/permissions.md")
text = doc.read_text() if doc.is_file() else ""
wanted = manifest.get("permissions", []) + manifest.get("host_permissions", [])
missing = [p for p in wanted if f"`{p}`" not in text]
assert not missing, f"docs/permissions.md does not justify: {missing}"
'
  run ext-e2e pnpm run test:extension
fi

const fs = require('node:fs');
const assert = require('node:assert/strict');
const manifest = JSON.parse(fs.readFileSync('manifest.json', 'utf8'));
assert.equal(manifest.manifest_version, 3);
assert.equal(manifest.version, '1.1.0');
assert.deepEqual(manifest.permissions.sort(), ['contextMenus', 'storage']);
for (const path of [manifest.background.service_worker, manifest.action.default_popup, ...Object.values(manifest.icons), ...manifest.content_scripts.flatMap(script => script.js)]) {
    assert.ok(fs.existsSync(path), 'Missing packaged file: ' + path);
}
assert.equal(Object.keys(manifest.commands).length, 4);
console.log('PASS: Manifest V3, release version, least-privilege permissions and referenced files');

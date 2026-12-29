// Synthetic action entry points. Only their temporary tool cache and workspace exist.
const fs = require('node:fs');
const path = require('node:path');

exports['setup-python'] = ({ root, version }) => {
  const tool = path.join(root, version);
  if (!fs.existsSync(tool + '.complete')) throw new Error('incomplete tool cache');
  return fs.readFileSync(tool, 'utf8');
};

exports.cache = ({ key, restored, available }) => {
  if (!key) throw new Error('missing cache key');
  if (!available) return 'unavailable';
  return key === restored ? 'skip redundant save' : 'miss';
};

exports.checkout = ({ root, ref, destination }) => {
  const dir = path.resolve(root, destination);
  if (!dir.startsWith(root + path.sep)) throw new Error('destination outside workspace');
  fs.mkdirSync(dir);
  const auth = path.join(dir, 'auth');
  fs.writeFileSync(auth, 'synthetic');
  try {
    fs.copyFileSync(path.join(root, ref), path.join(dir, 'HEAD'));
  } finally {
    fs.unlinkSync(auth);
  }
};

exports['setup-node'] = ({ root, versionFile }) => {
  const file = path.join(root, versionFile);
  if (!fs.existsSync(file)) throw new Error('missing version file');
  return fs.readFileSync(file, 'utf8').trim();
};

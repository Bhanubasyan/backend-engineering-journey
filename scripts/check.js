const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
function check(dir) {
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, item.name);
    if (item.isDirectory()) check(p);
    else if (p.endsWith('.js')) execFileSync(process.execPath, ['--check', p], { stdio: 'inherit' });
  }
}
check('app');
check('test');

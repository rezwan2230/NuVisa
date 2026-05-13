const fs = require('fs');
const path = require('path');

const target = path.join(process.cwd(), 'node_modules', '.prisma', 'client');

try {
  fs.rmSync(target, { recursive: true, force: true });
} catch (error) {
  console.warn('Prisma client cleanup skipped:', error?.message || error);
}

import { config } from './config.js';
import { db, migrate } from './db.js';
import { createApp } from './app.js';

// After a reboot MySQL can come up after this app: wait for it (up to 5 minutes) instead of failing.
for (let attempt = 1; ; attempt++) {
  try {
    await db.raw('select 1');
    break;
  } catch (e) {
    if (attempt >= 100) { console.error('[startup] database still unreachable, giving up:', e.message); process.exit(1); }
    if (attempt === 1 || attempt % 10 === 0) console.warn(`[startup] waiting for the database: ${e.message}`);
    await new Promise((r) => setTimeout(r, 3000));
  }
}

await migrate();
createApp().listen(config.port, '127.0.0.1', () => console.log(`Naqdi X running on http://127.0.0.1:${config.port}`));

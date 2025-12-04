import { serve } from '@hono/node-server';
import app from './app.js';
const port = Number(process.env.PORT) || 3000;
console.log(`🚗 Thee Bazaar backend running on :${port}`);
serve({
    fetch: app.fetch,
    port
});

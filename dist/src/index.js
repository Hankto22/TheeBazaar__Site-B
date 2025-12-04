import { serve } from '@hono/node-server';
import app from './app.js';
import initDatabaseConnection from './db/config.js';
//intialize DB connection 
initDatabaseConnection()
    .then(() => {
    serve({
        fetch: app.fetch,
        port: 3000
    }, (info) => {
        console.log(`Server is running on http://localhost:${info.port}`);
    });
}).catch((error) => {
    console.error('Failed to initialize database connection:', error);
});

import app from './app.js';
import { env } from './config/env.js';
import { connectDatabase } from './database/connect.js';

const startServer = async () => {
  await connectDatabase();

  const server = app.listen(env.port, () => {
    console.log(`Server running on port ${env.port} (${env.nodeEnv})`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`\nPort ${env.port} is already in use.`);
      console.error(`Another API instance is likely still running.`);
      console.error(`Free the port:  lsof -ti :${env.port} | xargs kill\n`);
      process.exit(1);
    }
    throw err;
  });
};

startServer().catch((error) => {
  console.error('Failed to start server:', error.message);
  process.exit(1);
});

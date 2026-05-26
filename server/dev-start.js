import { MongoMemoryServer } from 'mongodb-memory-server';

const mongod = await MongoMemoryServer.create();
const uri = mongod.getUri('connecthub');

process.env.MONGODB_URI = uri;
process.env.JWT_SECRET = process.env.JWT_SECRET || 'dev-jwt-secret-minimum-32-characters';
process.env.NODE_ENV = 'development';
process.env.PORT = process.env.PORT || '5001';
process.env.CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

console.log('Using in-memory MongoDB (dev only)');
console.log(`API: http://localhost:${process.env.PORT}/api/health`);

await import('./server.js');

const shutdown = async () => {
  await mongod.stop();
  process.exit(0);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

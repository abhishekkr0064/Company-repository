import mongoose from 'mongoose';

interface MemoryServerLike {
  getUri: () => string;
  stop: () => Promise<boolean | void>;
}

declare global {
  var _averiqoMongoPromise: Promise<typeof mongoose> | undefined;
  var _averiqoMemoryServer: MemoryServerLike | undefined;
}

export async function connectDB(): Promise<typeof mongoose> {
  if (mongoose.connection.readyState === 1) {
    return mongoose;
  }

  if (global._averiqoMongoPromise) {
    return global._averiqoMongoPromise;
  }

  global._averiqoMongoPromise = (async () => {
    let uri = process.env.MONGODB_URI?.trim();

    if (!uri) {
      const { MongoMemoryServer } = await import('mongodb-memory-server');
      const memServer = await MongoMemoryServer.create({
        instance: { dbName: 'averiqo' },
      });
      global._averiqoMemoryServer = memServer;
      uri = memServer.getUri();
    }

    const conn = await mongoose.connect(uri, {
      dbName: 'averiqo',
      bufferCommands: false,
    });

    return conn;
  })();

  try {
    return await global._averiqoMongoPromise;
  } catch (err) {
    global._averiqoMongoPromise = undefined;
    throw err;
  }
}

export async function disconnectDB(): Promise<void> {
  await mongoose.disconnect();
  global._averiqoMongoPromise = undefined;
  if (global._averiqoMemoryServer) {
    await global._averiqoMemoryServer.stop();
    global._averiqoMemoryServer = undefined;
  }
}

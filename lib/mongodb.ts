import fs from 'fs';
import { MongoClient, type MongoClientOptions } from 'mongodb';

function getMongoOptions(uri: string): MongoClientOptions {
  const usesTls =
    uri.startsWith('mongodb+srv://') ||
    uri.includes('tls=true') ||
    uri.includes('ssl=true');

  if (usesTls && fs.existsSync('/etc/ssl/cert.pem')) {
    return { tlsCAFile: '/etc/ssl/cert.pem' };
  }
  return {};
}

function getClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    return Promise.reject(new Error('Please add your Mongodb URI to .env.local'));
  }

  const options = getMongoOptions(uri);

  if (process.env.NODE_ENV === 'development') {
    const globalWithMongo = global as typeof globalThis & {
      _mongoClientPromise?: Promise<MongoClient>;
    };

    if (!globalWithMongo._mongoClientPromise) {
      const client = new MongoClient(uri, options);
      globalWithMongo._mongoClientPromise = client.connect();
    }
    return globalWithMongo._mongoClientPromise;
  }

  const client = new MongoClient(uri, options);
  return client.connect();
}

const clientPromise: Promise<MongoClient> = {
  then(onFulfilled, onRejected) {
    return getClientPromise().then(onFulfilled, onRejected);
  },
  catch(onRejected) {
    return getClientPromise().catch(onRejected);
  },
  finally(onFinally) {
    return getClientPromise().finally(onFinally);
  },
  [Symbol.toStringTag]: 'Promise',
};

export async function connectToDatabase() {
  const client = await clientPromise;
  const db = client.db("timeCapsuleDB");
  return { db, client };
}

export default clientPromise;
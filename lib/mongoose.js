import mongoose from "mongoose";

const MONGO_URI = process.env.MONGO_DB;
// Cache on globalThis so HMR and separate server bundles share one pool.
const cache = (globalThis.__ttrMongo ??= { conn: null, promise: null });

export default async function connectMongo() {
  if (!MONGO_URI) {
    throw new Error("Please define MONGO_DB in your environment (.env.local)");
  }
  if (cache.conn) return cache.conn;

  if (!cache.promise) {
    cache.promise = mongoose.connect(MONGO_URI, {
      bufferCommands: false,
      serverSelectionTimeoutMS: 10000,
      maxPoolSize: 10,
    });
  }

  try {
    cache.conn = await cache.promise;
  } catch (error) {
    cache.promise = null;
    throw error;
  }
  return cache.conn;
}

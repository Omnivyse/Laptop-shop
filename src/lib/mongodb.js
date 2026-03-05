import mongoose from "mongoose";

// Use MONGODB_URI or Railway's MONGO_URL; default to local for development
const MONGODB_URI =
  process.env.MONGODB_URI ||
  process.env.MONGO_URL ||
  "mongodb://localhost:27017/laptop-shop";

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

export async function connectToDatabase() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI).then((mongooseInstance) => {
      return mongooseInstance;
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}


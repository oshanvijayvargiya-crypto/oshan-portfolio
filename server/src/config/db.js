import mongoose from 'mongoose';

let dbConnected = false;

export async function connectDB() {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    console.log('[DB] MONGODB_URI not set. Running with seeded in-memory/JSON fallback.');
    return false;
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 4000 });
    dbConnected = true;
    console.log(`[DB] Connected to MongoDB: ${mongoose.connection.name}`);
    return true;
  } catch (err) {
    dbConnected = false;
    console.warn(`[DB] MongoDB unavailable (${err.message}). Falling back to seeded local store.`);
    return false;
  }
}

export function isDbConnected() {
  return dbConnected && mongoose.connection.readyState === 1;
}

import mongoose from 'mongoose';
import env from './env.js';

/**
 * Establishes the MongoDB connection. Called once during server bootstrap.
 */
export async function connectDB() {
  mongoose.set('strictQuery', true);
  await mongoose.connect(env.mongoUri);
  console.log(`[db] Connected to MongoDB at ${env.mongoUri}`);
}

export default connectDB;

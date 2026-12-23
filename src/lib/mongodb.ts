// src/lib/mongodb.ts
import mongoose from "mongoose";

export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is not configured");
  }

  if (mongoose.connection.readyState >= 1) {
    return mongoose;
  }

  return mongoose.connect(uri);
}
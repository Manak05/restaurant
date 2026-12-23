import mongoose from "mongoose";

let connectionPromise = null;

export const dbConnection = async () => {
  // Already connected? Reuse it.
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  // Connection currently being established? Wait for it.
  if (connectionPromise) {
    return connectionPromise;
  }

  // Otherwise, create a fresh connection.
  connectionPromise = mongoose
    .connect(process.env.MONGO_URI, {
      dbName: "Restaurant",
      serverSelectionTimeoutMS: 15000,
    })
    .then(() => {
      console.log("MongoDB connected successfully");
      return mongoose.connection;
    })
    .catch((error) => {
      console.error("MongoDB connection error:", error.message);
      throw error;
    })
    .finally(() => {
      connectionPromise = null;
    });

  return connectionPromise;
};
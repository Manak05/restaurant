
import mongoose from "mongoose";

let connectionPromise = null;

export const dbConnection = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(process.env.MONGO_URI, {
        dbName: "Restaurant",
        serverSelectionTimeoutMS: 10000,
      })
      .catch((err) => {
        connectionPromise = null;
        console.error("MongoDB connection failed:", err.message);
        throw err;
      });
  }

  return connectionPromise;
};

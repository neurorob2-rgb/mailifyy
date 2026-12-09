const mongoose = require("mongoose");

const connectDB = async () => {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is missing.");
  }

  // Reuse an existing connection
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  // Reuse an ongoing connection attempt
  if (!global.mongoConnectionPromise) {
    global.mongoConnectionPromise = mongoose
      .connect(process.env.MONGODB_URI, {
        bufferCommands: false,
      })
      .then((connection) => {
        console.log("MongoDB Atlas connected successfully.");
        return connection;
      })
      .catch((error) => {
        global.mongoConnectionPromise = null;
        throw error;
      });
  }

  return global.mongoConnectionPromise;
};

module.exports = connectDB;
import { MONGODB_URI } from "../utils/dotenv.js";

import mongoose from "mongoose";

async function connectDB() {
  try {
    const db = await mongoose.connect(MONGODB_URI);
    console.log("MongoDB connected ");
  } catch (error) {
    console.log("MongoDB connection Failed");
    process.exit(0);
  }
}

export default connectDB;

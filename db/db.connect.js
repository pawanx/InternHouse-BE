import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const mongoURI = process.env.MONGODB;

export const initializeDB = async () => {
  try {
    await mongoose.connect(mongoURI);
    console.log("Connected to DB...");
  } catch (error) {
    console.log("Error connecting to DB", error);
  }
};

import mongoose from "mongoose";

const connectToDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to db");
  } catch (error) {
    console.error("Could not connect to db:", error.message);
    process.exit(1);
  }
};

export default connectToDb;

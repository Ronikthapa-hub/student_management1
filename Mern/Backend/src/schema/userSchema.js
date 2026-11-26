import { Schema } from "mongoose";

const userSchema = Schema(
  {
    name: {
      type: String,
      required: [true, "name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "email is not valid"],
    },
    password: {
      type: String,
      required: [true, "password is required"],
      select: false, // never sent back unless asked for with .select("+password")
    },
    role: {
      type: String,
      enum: ["admin", "staff"],
      default: "admin",
    },
  },
  { timestamps: true },
);
export default userSchema;

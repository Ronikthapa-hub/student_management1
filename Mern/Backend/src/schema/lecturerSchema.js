import { Schema } from "mongoose";
import { DEPARTMENTS } from "./studentSchema.js";

const lecturerSchema = Schema(
  {
    title: {
      type: String,
      enum: ["Mr", "Mrs", "Ms", "Dr", "Prof"],
      default: "Dr",
    },
    name: {
      type: String,
      required: [true, "name is required"],
      trim: true,
    },
    staffId: {
      type: String,
      required: [true, "staff ID is required"],
      unique: true,
      trim: true,
      uppercase: true,
    },
    email: {
      type: String,
      required: [true, "email is required"],
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "email is not valid"],
    },
    phone: { type: String, trim: true },
    department: {
      type: String,
      enum: { values: DEPARTMENTS, message: "department is not valid" },
      required: [true, "department is required"],
    },
    status: {
      type: String,
      enum: ["Active", "On leave", "Retired"],
      default: "Active",
    },
    createdBy: { type: Schema.Types.ObjectId, ref: "users" },
  },
  { timestamps: true },
);
export default lecturerSchema;

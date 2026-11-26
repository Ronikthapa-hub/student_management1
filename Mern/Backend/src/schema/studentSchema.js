import { Schema } from "mongoose";

export const DEPARTMENTS = ["ENG", "SCI", "AGR", "MGT", "ENT", "MED"];
export const LEVELS = [100, 200, 300, 400, 500];

const studentSchema = Schema(
  {
    firstName: {
      type: String,
      required: [true, "first name is required"],
      trim: true,
    },
    lastName: {
      type: String,
      required: [true, "last name is required"],
      trim: true,
    },
    matricNo: {
      type: String,
      required: [true, "matric number is required"],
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
    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      default: "Male",
    },
    dob: { type: Date },
    address: { type: String, trim: true },
    department: {
      type: String,
      enum: { values: DEPARTMENTS, message: "department is not valid" },
      required: [true, "department is required"],
    },
    level: {
      type: Number,
      enum: { values: LEVELS, message: "level must be 100, 200, 300, 400 or 500" },
      required: [true, "level is required"],
    },
    guardianName: { type: String, trim: true },
    guardianPhone: { type: String, trim: true },
    status: {
      type: String,
      enum: ["Active", "Inactive", "Graduated"],
      default: "Active",
    },
    createdBy: { type: Schema.Types.ObjectId, ref: "users" },
  },
  { timestamps: true },
);
export default studentSchema;

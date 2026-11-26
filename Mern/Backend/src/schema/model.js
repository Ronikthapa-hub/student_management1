import { model } from "mongoose";
import userSchema from "./userSchema.js";
import studentSchema from "./studentSchema.js";
import lecturerSchema from "./lecturerSchema.js";

export const User = model("users", userSchema);
export const Student = model("students", studentSchema);
export const Lecturer = model("lecturers", lecturerSchema);

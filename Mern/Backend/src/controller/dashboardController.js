import expressAsyncHandler from "express-async-handler";
import { Lecturer, Student } from "../schema/model.js";
import { DEPARTMENTS, LEVELS } from "../schema/studentSchema.js";

export const readStats = expressAsyncHandler(async (req, res) => {
  const [byLevel, byDepartment, totalLecturers, totalStudents] =
    await Promise.all([
      Student.aggregate([{ $group: { _id: "$level", count: { $sum: 1 } } }]),
      Student.aggregate([{ $group: { _id: "$department", count: { $sum: 1 } } }]),
      Lecturer.countDocuments(),
      Student.countDocuments(),
    ]);

  const levelCounts = Object.fromEntries(LEVELS.map((l) => [l, 0]));
  byLevel.forEach((l) => (levelCounts[l._id] = l.count));

  const departmentCounts = Object.fromEntries(DEPARTMENTS.map((d) => [d, 0]));
  byDepartment.forEach((d) => (departmentCounts[d._id] = d.count));

  res.status(200).json({
    success: true,
    message: "Dashboard stats read successfully",
    result: { levelCounts, departmentCounts, totalLecturers, totalStudents },
  });
});

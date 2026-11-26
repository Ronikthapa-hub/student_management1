import { Student } from "../schema/model.js";
import { makeCrud } from "./crudHelper.js";

const crud = makeCrud(Student, "Student", {
  searchFields: ["firstName", "lastName", "matricNo", "email"],
  filterFields: ["level", "department", "status"],
});

export const createStudent = crud.create;
export const readStudent = crud.read;
export const readSpecificStudent = crud.readSpecific;
export const updateStudentController = crud.update;
export const deleteStudent = crud.remove;

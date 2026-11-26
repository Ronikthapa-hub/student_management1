import { Lecturer } from "../schema/model.js";
import { makeCrud } from "./crudHelper.js";

const crud = makeCrud(Lecturer, "Lecturer", {
  searchFields: ["name", "staffId", "email"],
  filterFields: ["department", "status"],
});

export const createLecturer = crud.create;
export const readLecturer = crud.read;
export const readSpecificLecturer = crud.readSpecific;
export const updateLecturerController = crud.update;
export const deleteLecturer = crud.remove;

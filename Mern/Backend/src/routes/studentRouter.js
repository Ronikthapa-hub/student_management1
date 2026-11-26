import { Router } from "express";
import {
  createStudent,
  deleteStudent,
  readSpecificStudent,
  readStudent,
  updateStudentController,
} from "../controller/studentController.js";
import { isAuthenticated } from "../middleware/isAuthenticated.js";

const studentRouter = Router();
studentRouter.use(isAuthenticated); // every student route needs login

//    "/"=localhost:8000/student;
studentRouter.route("/").post(createStudent).get(readStudent);

//    "/"=localhost:8000/student/:id;
studentRouter
  .route("/:id")
  .get(readSpecificStudent)
  .patch(updateStudentController)
  .delete(deleteStudent);

//update
//id -req.params.id
// data -req.body

export default studentRouter;

import { Router } from "express";
import {
  createLecturer,
  deleteLecturer,
  readLecturer,
  readSpecificLecturer,
  updateLecturerController,
} from "../controller/lecturerController.js";
import { isAuthenticated } from "../middleware/isAuthenticated.js";

const lecturerRouter = Router();
lecturerRouter.use(isAuthenticated);

//    "/"=localhost:8000/lecturer;
lecturerRouter.route("/").post(createLecturer).get(readLecturer);

//    "/"=localhost:8000/lecturer/:id;
lecturerRouter
  .route("/:id")
  .get(readSpecificLecturer)
  .patch(updateLecturerController)
  .delete(deleteLecturer);

export default lecturerRouter;

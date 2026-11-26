import { Router } from "express";
import { readStats } from "../controller/dashboardController.js";
import { isAuthenticated } from "../middleware/isAuthenticated.js";

const dashboardRouter = Router();

//    "/"=localhost:8000/dashboard/stats;
dashboardRouter.route("/stats").get(isAuthenticated, readStats);

export default dashboardRouter;

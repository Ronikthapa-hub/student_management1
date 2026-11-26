import { Router } from "express";
import {
  changePassword,
  forgotPassword,
  login,
  myProfile,
  resetPassword,
  signup,
} from "../controller/authController.js";
import { isAuthenticated } from "../middleware/isAuthenticated.js";

const authRouter = Router();

//    "/"=localhost:8000/auth
authRouter.route("/signup").post(signup);
authRouter.route("/login").post(login);
authRouter.route("/forgot-password").post(forgotPassword);
authRouter.route("/reset-password/:token").post(resetPassword);

// these need a logged-in user
authRouter.route("/me").get(isAuthenticated, myProfile);
authRouter.route("/change-password").patch(isAuthenticated, changePassword);

export default authRouter;

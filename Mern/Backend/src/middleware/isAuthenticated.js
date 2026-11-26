import expressAsyncHandler from "express-async-handler";
import jwt from "jsonwebtoken";
import { User } from "../schema/model.js";

// put this before any controller that needs a logged-in user
// frontend must send header:  Authorization: Bearer <token>
export const isAuthenticated = expressAsyncHandler(async (req, res, next) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    res.status(401);
    throw new Error("You are not logged in");
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    res.status(401);
    throw new Error("Session expired, please log in again");
  }

  const user = await User.findById(decoded.id);
  if (!user) {
    res.status(401);
    throw new Error("This account no longer exists");
  }

  req.user = user;
  next();
});

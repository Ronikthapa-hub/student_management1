// make express app
// attach port to it
import "dotenv/config";
import dns from "node:dns";
import express, { json } from "express";
import cors from "cors";
import connectToDb from "./src/connectToDb/connectToDb.js";
import authRouter from "./src/routes/authRouter.js";
import studentRouter from "./src/routes/studentRouter.js";
import lecturerRouter from "./src/routes/lecturerRouter.js";
import dashboardRouter from "./src/routes/dashboardRouter.js";
import { errorHandler, notFound } from "./src/middleware/errorHandler.js";

// only needed for some MongoDB Atlas networks
if (process.env.USE_PUBLIC_DNS === "true") {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
}

const app = express();
const PORT = process.env.PORT || 8000;

// npm i cors
app.use(
  cors({
    origin: (process.env.CLIENT_URL || "http://localhost:5173")
      .split(",")
      .map((u) => u.trim()),
  }),
);
app.use(json()); //make our system capable to take json data , always place it at top

app.get("/health", (req, res) => res.json({ success: true, message: "ok" }));
app.use("/auth", authRouter);
app.use("/student", studentRouter);
app.use("/lecturer", lecturerRouter);
app.use("/dashboard", dashboardRouter);

app.use(notFound);
app.use(errorHandler); // always place at the very bottom

// connect to the database first, then start listening
connectToDb().then(() => {
  app.listen(PORT, () => {
    console.log(`<---- Application is listening at ${PORT} ---->`);
  });
});

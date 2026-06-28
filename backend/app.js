import express from "express";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import compression from "compression";

import connectDB from "./config/db.js";

import { CLIENT_URL } from "./utils/dotenv.js";

const app = express();

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(helmet());
app.use(compression());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.json({
    success: true,
    status: 200,
    message: "Task tracker api..",
  });
});

import taskRoutes from "./routes/task.routes.js";

app.use("/api/tasks", taskRoutes);

export default app;

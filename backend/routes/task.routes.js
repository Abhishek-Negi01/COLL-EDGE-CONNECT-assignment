import express from "express";
import {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} from "../controllers/task.controllers.js";

import { validateTask } from "../middlewares/validateTask.js";

const router = express.Router();

// GET all tasks
router.get("/", getTasks);

// GET single task
router.get("/:id", getTaskById);

// POST create task
router.post("/", validateTask, createTask);

// PUT update task
router.put("/:id", validateTask, updateTask);

// DELETE task
router.delete("/:id", deleteTask);

export default router;

import express from "express";
import { createTodo } from "../controllers/createTodo.js";
import { deleteTodo } from "../controllers/deleteTodo.js";
import { getTodo, getTodoById } from "../controllers/getTodo.js";
import { updateTodo } from "../controllers/updateTodo.js";

const router = express.Router();

router.post("/createTodo", createTodo);
router.get("/getTodos", getTodo);
router.put("/updateTodo/:id", updateTodo);
router.get("/getTodos/:id", getTodoById);
router.delete("/deleteTodo/:id", deleteTodo);

export default router;

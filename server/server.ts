// server.ts
import express from "express";
import cors from "cors";
import { todos, addTodo } from "./todos";

const app = express();
app.use(express.json());
app.use(cors({ origin: "http://localhost:3000" }));

app.post("/listTodos", (req, res) => {
  res.json({ todos });
});

app.post("/addTodo", (req, res) => {
  const { task } = req.body as { task?: string };
  if (!task || !task.trim()) {
    return res.status(400).json({ success: false, error: "task is required" });
  }
  addTodo(task.trim());
  res.json({ success: true, todos });
});

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;
app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});

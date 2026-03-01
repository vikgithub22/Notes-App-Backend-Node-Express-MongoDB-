import express from "express";
import { createNote, getNotes,  updateNote, deleteNote } from "../controllers/noteController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const noteRoutes = express.Router();

noteRoutes.post("/", authMiddleware, createNote);
noteRoutes.get("/", authMiddleware, getNotes);
noteRoutes.put("/:id", authMiddleware, updateNote);
noteRoutes.delete("/:id", authMiddleware, deleteNote);

export default noteRoutes;
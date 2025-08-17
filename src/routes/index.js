import express from "express";
import userRoutes from "./user.routes.js";
import notesRoutes from "./note.route.js";

const router = express.Router();

router.use("/auth", userRoutes);
router.use("/notes", notesRoutes);

export default router;

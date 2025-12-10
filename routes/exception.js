import express from "express";
import { logError } from "../utils/logger.js";

const router = express.Router();

// Route to test exception logging
router.get("/", (req, res) => {
  try {
    // Force an error
    throw new Error("This is a test exception!");
  } catch (error) {
    logError(error);
    res.status(500).json({ message: "Test exception logged successfully" });
  }
});

export default router;

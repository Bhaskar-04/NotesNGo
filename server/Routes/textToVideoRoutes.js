import express from "express";
import { generateVideo } from "../Controllers/textToVideoController.js";

const router = express.Router();

// Accept text or PDF file
router.post("/generate-video", generateVideo);

export default router;

import express from "express";
import { getEvents, getNotices } from "../controllers/homeController.js";

const router = express.Router();

router.get("/events", getEvents);
router.get("/notices", getNotices);

export default router;

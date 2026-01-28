import express from "express";
import {
  createTicket,
  getMyTickets,
  getAllTickets
} from "../controllers/ticket.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", protect, createTicket);
router.get("/me", protect, getMyTickets);
router.get("/", protect, getAllTickets);

export default router;

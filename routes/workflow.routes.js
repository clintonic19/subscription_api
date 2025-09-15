import { Router } from "express";
import { sendReminders,  } from "../controllers/workflows.controllers.js";

const router = Router();

router.post('/subscriptions/send-reminders', sendReminders)

export default router;
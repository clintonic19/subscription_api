import { Router } from "express";
import { authorization } from "../middlewares/auth.middleware.js";
import { createSubscriptions, getUserSubscriptions } from "../controllers/subscriptions.controllers.js";

const router = Router();

router.get('/', authorization, createSubscriptions );

router.get('/:id', (req, res) => {
    res.send('Get Subscription by ID');
});

// Create a new subscription
router.post('/', authorization, createSubscriptions );

router.put('/:id', (req, res) => {
    res.send('Update Subscription by ID');
});

router.delete('/:id', (req, res) => {
    res.send('Delete Subscription by ID');
});

router.get('/user/:id', authorization, getUserSubscriptions);

router.put('/:id/cancel', (req, res) => {
    res.send('Cancel Subscription by ID');
});

router.get('/upcoming-renewals', (req, res) => {
    res.send('Get Upcoming Renewals');
});

export default router;
import { Router } from "express";

import auth from './auth.routes.js';
import user from './user.routes.js';
import subscription from './subscription.routes.js';
import workflow from './workflow.routes.js';

// Main Router
const router = Router();

// Different Routes
router.use('/auths', auth);
router.use('/users', user);
router.use('/subscriptions', subscription);
router.use('/workflows', workflow);

export default router;

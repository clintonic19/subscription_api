import { Router } from "express";
import { get } from "mongoose";
import { getAllUsers, getUserById } from "../controllers/user.controllers.js";

import { authorization } from "../middlewares/auth.middleware.js";

const router = Router();

//Get All User
router.get('/', authorization, getAllUsers);

//Get User by ID
router.get('/:id', authorization, getUserById );

// Create New User
router.post('/', (req, res) => {
  res.send('Create New User Profile');
});

// Update a user
router.put('/:id'  );

// Delete a user
router.delete('/:id', (req, res) => {
  res.send('Delete User Profile');
});

export default router;

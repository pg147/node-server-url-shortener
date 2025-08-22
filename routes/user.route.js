// Express modules
import { Router } from 'express';

// Controllers
import { login, signup } from "../controllers/user.controller.js";

// Initialized router for user routes
const router = Router();

// Public Routes
router.post('/signup', signup);
router.post('/login', login);

export default router;
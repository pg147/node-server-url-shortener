// Express modules
import { Router } from 'express';

// Middlewares
import { verifyUser } from "../middlewares/auth.middleware.js";

// Controllers
import { deleteURLById, fetchAllURLForAnUser, redirectToTarget, shortenURL } from "../controllers/url.controller.js";

// Initialized router for user routes
const router = Router();

// Public Routes
router.get('/:shortCode/redirect', redirectToTarget);

// Protected Routes
router.post('/shorten', verifyUser, shortenURL);
router.get('/:userId', verifyUser, fetchAllURLForAnUser);
router.delete('/:urlId', verifyUser, deleteURLById);

export default router;

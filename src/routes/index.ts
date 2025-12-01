import { Router } from 'express';
import categoryRoutes from './categoryRoutes.js';
import transactionRoutes from './transactionRoutes.js';

const router = Router();

/**
 * Main API routes
 * All routes are prefixed with /api in the main app
 */

// Health check
router.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'API is running' });
});

// API Routes
router.use('/categories', categoryRoutes);
router.use('/transactions', transactionRoutes);

export default router;
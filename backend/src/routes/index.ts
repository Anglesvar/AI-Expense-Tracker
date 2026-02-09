import { Router } from 'express';
import expenseRoutes from './expense.routes.js';

const router = Router();

// Mount routes
router.use('/expenses', expenseRoutes);

export default router;

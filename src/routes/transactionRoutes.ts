import { Router } from 'express';
import { transactionController } from '../controllers/transactionController.js';

const router = Router();

// Summary must come before /:id to avoid conflict
router.get('/summary', transactionController.getSummary);
router.get('/', transactionController.getAllTransactions);
router.get('/:id', transactionController.getTransactionById);
router.post('/', transactionController.createTransaction);
router.put('/:id', transactionController.updateTransaction);
router.delete('/:id', transactionController.deleteTransaction);

export default router;

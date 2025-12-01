import type { Request, Response } from 'express';
import { transactionService } from '../services/transactionService.js';

export const transactionController = {
    // GET /api/transactions
    async getAllTransactions(req: Request, res: Response) {
        try {
            const { type, categoryId } = req.query;
            
            let transactions;
            
            if (type) {
                transactions = await transactionService.getTransactionsByType(type as string);
            } else if (categoryId) {
                transactions = await transactionService.getTransactionsByCategory(parseInt(categoryId as string));
            } else {
                transactions = await transactionService.getAllTransactions();
            }
            
            res.json(transactions);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch transactions', details: error });
        }
    },

    // GET /api/transactions/summary
    async getSummary(req: Request, res: Response) {
        try {
            const summary = await transactionService.getSummary();
            res.json(summary);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch summary', details: error });
        }
    },

    // GET /api/transactions/:id
    async getTransactionById(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id!);
            const transaction = await transactionService.getTransactionById(id);
            
            if (!transaction) {
                return res.status(404).json({ error: 'Transaction not found' });
            }
            
            res.json(transaction);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch transaction', details: error });
        }
    },

    // POST /api/transactions
    async createTransaction(req: Request, res: Response) {
        try {
            const { title, amount, currency, type, categoryId } = req.body;
            
            // Validation
            if (!title || !amount || !type || !categoryId) {
                return res.status(400).json({ 
                    error: 'Missing required fields',
                    required: ['title', 'amount', 'type', 'categoryId']
                });
            }
            
            if (!['income', 'expense'].includes(type.toLowerCase())) {
                return res.status(400).json({ error: 'Type must be either "income" or "expense"' });
            }
            
            const transaction = await transactionService.createTransaction({
                title,
                amount: parseFloat(amount),
                currency: currency || 'INR',
                type: type.toLowerCase(),
                categoryId: parseInt(categoryId),
            });
            
            res.status(201).json(transaction);
        } catch (error: any) {
            if (error.code === 'P2003') {
                return res.status(404).json({ error: 'Category not found' });
            }
            res.status(500).json({ error: 'Failed to create transaction', details: error });
        }
    },

    // PUT /api/transactions/:id
    async updateTransaction(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id!);
            const { title, amount, currency, type, categoryId } = req.body;
            
            const updateData: any = {};
            
            if (title !== undefined) updateData.title = title;
            if (amount !== undefined) updateData.amount = parseFloat(amount);
            if (currency !== undefined) updateData.currency = currency;
            if (type !== undefined) {
                if (!['income', 'expense'].includes(type.toLowerCase())) {
                    return res.status(400).json({ error: 'Type must be either "income" or "expense"' });
                }
                updateData.type = type.toLowerCase();
            }
            if (categoryId !== undefined) updateData.categoryId = parseInt(categoryId);
            
            const transaction = await transactionService.updateTransaction(id, updateData);
            res.json(transaction);
        } catch (error: any) {
            if (error.code === 'P2025') {
                return res.status(404).json({ error: 'Transaction not found' });
            }
            if (error.code === 'P2003') {
                return res.status(404).json({ error: 'Category not found' });
            }
            res.status(500).json({ error: 'Failed to update transaction', details: error });
        }
    },

    // DELETE /api/transactions/:id
    async deleteTransaction(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id!);
            await transactionService.deleteTransaction(id);
            res.status(204).send();
        } catch (error: any) {
            if (error.code === 'P2025') {
                return res.status(404).json({ error: 'Transaction not found' });
            }
            res.status(500).json({ error: 'Failed to delete transaction', details: error });
        }
    },
};

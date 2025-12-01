import prisma from '../config/database.js';

export interface CreateTransactionData {
    title: string;
    amount: number;
    currency?: string;
    type: string;
    categoryId: number;
}

export interface UpdateTransactionData {
    title?: string;
    amount?: number;
    currency?: string;
    type?: string;
    categoryId?: number;
}

export const transactionService = {
    // Get all transactions
    async getAllTransactions() {
        return await prisma.transaction.findMany({
            include: {
                category: true,
            },
            orderBy: {
                createdAt: 'desc',
            },
        });
    },

    // Get transaction by ID
    async getTransactionById(id: number) {
        return await prisma.transaction.findUnique({
            where: { id },
            include: {
                category: true,
            },
        });
    },

    // Get transactions by type (Income/Expense)
    async getTransactionsByType(type: string) {
        return await prisma.transaction.findMany({
            where: { type },
            include: {
                category: true,
            },
            orderBy: {
                createdAt: 'desc',
            },
        });
    },

    // Get transactions by category
    async getTransactionsByCategory(categoryId: number) {
        return await prisma.transaction.findMany({
            where: { categoryId },
            include: {
                category: true,
            },
            orderBy: {
                createdAt: 'desc',
            },
        });
    },

    // Create new transaction
    async createTransaction(data: CreateTransactionData) {
        return await prisma.transaction.create({
            data: {
                title: data.title,
                amount: data.amount,
                currency: data.currency || 'INR',
                type: data.type,
                categoryId: data.categoryId,
            },
            include: {
                category: true,
            },
        });
    },

    // Update transaction
    async updateTransaction(id: number, data: UpdateTransactionData) {
        return await prisma.transaction.update({
            where: { id },
            data,
            include: {
                category: true,
            },
        });
    },

    // Delete transaction
    async deleteTransaction(id: number) {
        return await prisma.transaction.delete({
            where: { id },
        });
    },

    // Get summary statistics
    async getSummary() {
        const transactions = await prisma.transaction.findMany();
        
        const income = transactions
            .filter(t => t.type.toLowerCase() === 'income')
            .reduce((sum, t) => sum + Number(t.amount), 0);
        
        const expense = transactions
            .filter(t => t.type.toLowerCase() === 'expense')
            .reduce((sum, t) => sum + Number(t.amount), 0);
        
        return {
            totalIncome: income,
            totalExpense: expense,
            balance: income - expense,
            transactionCount: transactions.length,
        };
    },
};

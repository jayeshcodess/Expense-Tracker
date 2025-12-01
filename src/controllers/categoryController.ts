import type { Request, Response } from 'express';
import { categoryService } from '../services/categoryService.js';

export const categoryController = {
    // GET /api/categories
    async getAllCategories(req: Request, res: Response) {
        try {
            const categories = await categoryService.getAllCategories();
            res.json(categories);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch categories', details: error });
        }
    },

    // GET /api/categories/:id
    async getCategoryById(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id!);
            const category = await categoryService.getCategoryById(id);
            
            if (!category) {
                return res.status(404).json({ error: 'Category not found' });
            }
            
            res.json(category);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch category', details: error });
        }
    },

    // POST /api/categories
    async createCategory(req: Request, res: Response) {
        try {
            const { name } = req.body;
            
            if (!name) {
                return res.status(400).json({ error: 'Name is required' });
            }
            
            const category = await categoryService.createCategory(name);
            res.status(201).json(category);
        } catch (error: any) {
            if (error.code === 'P2002') {
                return res.status(409).json({ error: 'Category name already exists' });
            }
            res.status(500).json({ error: 'Failed to create category', details: error });
        }
    },

    // PUT /api/categories/:id
    async updateCategory(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id!);
            const { name } = req.body;
            
            if (!name) {
                return res.status(400).json({ error: 'Name is required' });
            }
            
            const category = await categoryService.updateCategory(id, name);
            res.json(category);
        } catch (error: any) {
            if (error.code === 'P2025') {
                return res.status(404).json({ error: 'Category not found' });
            }
            if (error.code === 'P2002') {
                return res.status(409).json({ error: 'Category name already exists' });
            }
            res.status(500).json({ error: 'Failed to update category', details: error });
        }
    },

    // DELETE /api/categories/:id
    async deleteCategory(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id!);
            await categoryService.deleteCategory(id);
            res.status(204).send();
        } catch (error: any) {
            if (error.code === 'P2025') {
                return res.status(404).json({ error: 'Category not found' });
            }
            if (error.code === 'P2003') {
                return res.status(409).json({ error: 'Cannot delete category with existing transactions' });
            }
            res.status(500).json({ error: 'Failed to delete category', details: error });
        }
    },
};

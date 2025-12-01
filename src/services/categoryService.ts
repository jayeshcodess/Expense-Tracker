import prisma from '../config/database.js';

export const categoryService = {
    // Get all categories
    async getAllCategories() {
        return await prisma.category.findMany({
            include: {
                trasactions: true,
            },
        });
    },

    // Get category by ID
    async getCategoryById(id: number) {
        return await prisma.category.findUnique({
            where: { id },
            include: {
                trasactions: true,
            },
        });
    },

    // Create new category
    async createCategory(name: string) {
        return await prisma.category.create({
            data: { name },
        });
    },

    // Update category
    async updateCategory(id: number, name: string) {
        return await prisma.category.update({
            where: { id },
            data: { name },
        });
    },

    // Delete category
    async deleteCategory(id: number) {
        return await prisma.category.delete({
            where: { id },
        });
    },
};

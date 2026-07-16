const { z } = require("zod");

const productSchema = z.object({
    name: z.string().trim().min(3, "Product name must be at least 3 characters"),
    price: z.number().positive("Price must be a positive number"),
    description: z.string().trim().max(500, "Description must be at most 500 characters").optional().default(""),
    stock: z.number().int().nonnegative("Stock must be a non-negative integer").optional().default(0)
});

const updateProductSchema = z.object({
    name: z.string().trim().min(3, "Product name must be at least 3 characters").optional(),
    price: z.number().positive("Price must be a positive number").optional(),
    description: z.string().trim().max(500, "Description must be at most 500 characters").optional(),
    stock: z.number().int().nonnegative("Stock must be a non-negative integer").optional()
});

module.exports = {
    productSchema,
    updateProductSchema
};

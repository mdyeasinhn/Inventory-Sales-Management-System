import z from "zod";

const createValidationSchema = z.object({
    productName: z
        .string({ error: "Product name is required." })
        .min(3, "Product name must be at least 3 characters long."),

    sku: z
        .string({ error: "SKU is required." })
        .min(2, "SKU must be at least 2 characters long."),

    category: z.string({ error: "Category is required." }).min(2, "Category must be at least 2 characters long."),

    purchasePrice: z
        .number({ error: "Purchase price is required." })
        .min(0, "Purchase price must be greater than or equal to 0."),

    sellingPrice: z
        .number({ error: "Selling price is required." })
        .min(0, "Selling price must be greater than or equal to 0."),

    stockQuantity: z
        .number({ error: "Stock quantity is required." })
        .min(0, "Stock quantity must be greater than or equal to 0."),

    productImage: z
        .string({ error: "Product image is required." })
        .url("Invalid image URL."),
});

const updateValidationSchema = z.object({
    productName: z
        .string()
        .min(3, "Product name must be at least 3 characters long.")
        .optional(),

    sku: z
        .string()
        .min(2, "SKU must be at least 2 characters long.")
        .optional(),

    category: z
        .string()
        .min(2, "Category must be at least 2 characters long.")
        .optional(),

    purchasePrice: z
        .number()
        .min(0, "Purchase price must be greater than or equal to 0.")
        .optional(),

    sellingPrice: z
        .number()
        .min(0, "Selling price must be greater than or equal to 0.")
        .optional(),

    stockQuantity: z
        .number()
        .min(0, "Stock quantity must be greater than or equal to 0.")
        .optional(),

    productImage: z
        .string()
        .url("Invalid image URL.")
        .optional(),
});

export const productValidation = {
    createValidationSchema,
    updateValidationSchema
};

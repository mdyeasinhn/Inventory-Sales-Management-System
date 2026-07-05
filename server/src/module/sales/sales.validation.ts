import z from "zod";

const createSaleValidationSchema = z.object({
    customer: z.string({ error: "Customer ID is required." }).min(1, "Customer ID is required."),
    items: z
        .array(
            z.object({
                product: z.string({ error: "Product ID is required." }).min(1, "Product ID is required."),
                quantity: z.number({ error: "Quantity is required." }).min(1, "Quantity must be at least 1."),
            })
        )
        .min(1, "A sale must contain at least one product."),
});

export const salesValidation = {
    createSaleValidationSchema,
};

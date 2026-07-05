import { Schema, model } from "mongoose";
import { ISale } from "./sales.interface";

const saleItemSchema = new Schema(
    {
        product: {
            type: Schema.Types.ObjectId,
            ref: "Product",
            required: true,
        },
        quantity: {
            type: Number,
            required: true,
            min: 1,
        },
        unitPrice: {
            type: Number,
            required: true,
            min: 0,
        },
        subtotal: {
            type: Number,
            required: true,
            min: 0,
        },
    },
    { _id: false }
);

const saleSchema = new Schema<ISale>(
    {
        customer: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        items: {
            type: [saleItemSchema],
            required: true,
            validate: {
                validator: (items: any[]) => Array.isArray(items) && items.length > 0,
                message: "A sale must contain at least one product.",
            },
        },
        grandTotal: {
            type: Number,
            required: true,
            min: 0,
        },
        soldBy: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

const Sale = model<ISale>("Sale", saleSchema);
export default Sale;

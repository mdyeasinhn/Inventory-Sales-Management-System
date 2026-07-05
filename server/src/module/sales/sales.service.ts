import AppError from "../../error/appError";
import Product from "../product/product.model";
import Sale from "./sales.model";
import User from "../user/user.model";
import httpStatus from "http-status-codes";
import { ISale } from "./sales.interface";
import mongoose from "mongoose";

interface SaleItemPayload {
    product: string;
    quantity: number;
}

interface CreateSalePayload {
    customer: string;
    items: SaleItemPayload[];
}

const createSale = async (payload: CreateSalePayload, sellerId: string) => {
    const customer = await User.findById(payload.customer);
    if (!customer) {
        throw new AppError(httpStatus.NOT_FOUND, "Customer not found.");
    }

    if (!payload.items || payload.items.length === 0) {
        throw new AppError(httpStatus.BAD_REQUEST, "A sale must contain at least one product.");
    }

    let grandTotal = 0;
    const saleItems = [] as {
        product: mongoose.Types.ObjectId;
        quantity: number;
        unitPrice: number;
        subtotal: number;
    }[];

    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        for (const item of payload.items) {
            if (item.quantity <= 0) {
                throw new AppError(httpStatus.BAD_REQUEST, "Quantity must be greater than zero.");
            }

            const product = await Product.findById(item.product).session(session);
            if (!product) {
                throw new AppError(httpStatus.NOT_FOUND, "Product not found.");
            }

            if (product.stockQuantity < item.quantity) {
                throw new AppError(httpStatus.BAD_REQUEST, `Insufficient stock for product ${product.productName}.`);
            }

            const unitPrice = product.sellingPrice;
            const subtotal = unitPrice * item.quantity;
            grandTotal += subtotal;

            saleItems.push({
                product: product._id,
                quantity: item.quantity,
                unitPrice,
                subtotal,
            });

            product.stockQuantity -= item.quantity;
            await product.save({ session });
        }

        const sale = await Sale.create(
            [
                {
                    customer: customer._id,
                    items: saleItems,
                    grandTotal,
                    soldBy: sellerId,
                },
            ],
            { session }
        );

        await session.commitTransaction();
        session.endSession();

        return sale[0];
    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        throw error;
    }
};

interface GetSalesQuery {
    page?: number;
    limit?: number;
    search?: string;
    startDate?: string;
    endDate?: string;
}

const getSales = async (query: GetSalesQuery) => {
    const page = query.page && query.page > 0 ? query.page : 1;
    const limit = query.limit && query.limit > 0 ? query.limit : 10;

    const filter: any = {};

    if (query.search) {
        const exactSearch = new RegExp(query.search, "i");
        const customers = await User.find({ name: exactSearch }).select("_id");
        const customerIds = customers.map((customer) => customer._id);
        filter.customer = { $in: customerIds };
    }

    if (query.startDate || query.endDate) {
        filter.createdAt = {} as any;
        if (query.startDate) {
            filter.createdAt.$gte = new Date(query.startDate);
        }
        if (query.endDate) {
            filter.createdAt.$lte = new Date(query.endDate);
        }
    }

    const total = await Sale.countDocuments(filter);
    const sales = await Sale.find(filter)
        .populate("customer", "name email")
        .populate("soldBy", "name email")
        .populate("items.product", "productName sellingPrice")
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit);

    return {
        sales,
        total,
        page,
        limit,
    };
};

const getSaleById = async (saleId: string) => {
    const sale = await Sale.findById(saleId)
        .populate("customer", "name email")
        .populate("soldBy", "name email")
        .populate("items.product", "productName sellingPrice");

    if (!sale) {
        throw new AppError(httpStatus.NOT_FOUND, "Sale not found.");
    }

    return sale;
};

export const salesService = {
    createSale,
    getSales,
    getSaleById,
};

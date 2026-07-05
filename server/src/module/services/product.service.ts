import { IProduct } from "./product.interface";
import Product from "./product.model";
import AppError from "../../error/appError";
import httpStatus from 'http-status-codes';

// Create a product
const createProduct = async (payload: IProduct) => {
    const result = await Product.create(payload);
    return result;
};

// Get all products
const getAllProducts = async () => {
    const result = await Product.find();
    return result;
};

// update product data
const updateProduct = async (id: string, data: Partial<IProduct>) => {
    const product = await Product.findOne({ _id: id });
    if (!product) {
        throw new AppError(httpStatus.NOT_FOUND, "Product not found!");
    }
    const result = await Product.findOneAndUpdate({ _id: id }, data,
        { new: true, runValidators: true });
    return result;
};

const deleteProduct = async (id: string) => {
    const product = await Product.findOne({ _id: id });
    if (!product) {
        throw new AppError(httpStatus.NOT_FOUND, "Product not found!");
    }
    const result = await Product.deleteOne({ _id: id });
    return result;
};

export const productService = {
    createProduct,
    getAllProducts,
    updateProduct,
    deleteProduct
};

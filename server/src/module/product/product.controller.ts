import { Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import { productService } from "./product.service";
import sendResponse from "../../utils/sendResponse";
import { StatusCodes } from "http-status-codes";

// Create product
const createProduct = catchAsync(async (req: Request, res: Response) => {
    const payload = req.body;
    const result = await productService.createProduct(payload);
    sendResponse(res, {
        success: true,
        statusCode: StatusCodes.CREATED,
        message: 'Product is created successfully!',
        data: result,
    });
});

// Get all products
const getAllProducts = catchAsync(async (req: Request, res: Response) => {
    const result = await productService.getAllProducts();
    sendResponse(res, {
        statusCode: StatusCodes.OK,
        message: "Products retrieved successfully!",
        data: result,
    });
});

// update product
const updateProduct = catchAsync(async (req, res) => {
    const productId = req.params.productId;
    const data = req.body;
    const result = await productService.updateProduct(productId, data);
    sendResponse(res, {
        statusCode: StatusCodes.OK,
        message: 'Product updated successfully!',
        data: result,
    });
});

const deleteProduct = catchAsync(async (req, res) => {
  const productId = req.params.productId;
  await productService.deleteProduct(productId);
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Product deleted successfully!',
    data: {},
  });
});
export const productController = {
    createProduct,
    getAllProducts,
    updateProduct,
    deleteProduct
};

import { Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import { StatusCodes } from "http-status-codes";
import { salesService } from "./sales.service";

const createSale = catchAsync(async (req: Request, res: Response) => {
    if (!req.user) {
        throw new Error("Unauthorized");
    }

    const result = await salesService.createSale(req.body, req.user._id.toString());

    sendResponse(res, {
        success: true,
        statusCode: StatusCodes.CREATED,
        message: "Sale created successfully.",
        data: {
            saleId: result._id,
            grandTotal: result.grandTotal,
        },
    });
});

const getSales = catchAsync(async (req: Request, res: Response) => {
    const query = {
        page: req.query.page ? Number(req.query.page) : undefined,
        limit: req.query.limit ? Number(req.query.limit) : undefined,
        search: req.query.search ? String(req.query.search) : undefined,
        startDate: req.query.startDate ? String(req.query.startDate) : undefined,
        endDate: req.query.endDate ? String(req.query.endDate) : undefined,
    };
    const result = await salesService.getSales(query);

    sendResponse(res, {
        statusCode: StatusCodes.OK,
        message: "Sales retrieved successfully.",
        data: result,
    });
});

const getSaleById = catchAsync(async (req: Request, res: Response) => {
    const saleId = req.params.saleId;
    const result = await salesService.getSaleById(saleId);

    sendResponse(res, {
        statusCode: StatusCodes.OK,
        message: "Sale retrieved successfully.",
        data: result,
    });
});

export const salesController = {
    createSale,
    getSales,
    getSaleById,
};

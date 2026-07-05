import { Router } from "express";
import auth from "../../middleware/auth";
import validateRequest from "../../middleware/validateRequest";
import { salesValidation } from "./sales.validation";
import { salesController } from "./sales.controller";
import { USER_ROLE } from "../user/user.constant";

const salesRoutes = Router();

salesRoutes.post(
    "/",
    auth(USER_ROLE.admin, USER_ROLE.manager, USER_ROLE.employee),
    validateRequest(salesValidation.createSaleValidationSchema),
    salesController.createSale
);

salesRoutes.get(
    "/",
    auth(USER_ROLE.admin, USER_ROLE.manager, USER_ROLE.employee),
    salesController.getSales
);

salesRoutes.get(
    "/:saleId",
    auth(USER_ROLE.admin, USER_ROLE.manager, USER_ROLE.employee),
    salesController.getSaleById
);

export default salesRoutes;

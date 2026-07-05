import { Router } from "express";
import validateRequest from "../../middleware/validateRequest";
import { productValidation } from "./product.validation";
import { productController } from "./product.controller";
import auth from "../../middleware/auth";
import { USER_ROLE } from "../user/user.constant";

const productRoutes = Router();

productRoutes.get("/", productController.getAllProducts);

productRoutes.post("/create-product",
    auth(USER_ROLE.admin, USER_ROLE.manager),
    validateRequest(productValidation.createValidationSchema),
    productController.createProduct);

productRoutes.put("/:productId",
    auth(USER_ROLE.admin, USER_ROLE.manager),
    validateRequest(productValidation.updateValidationSchema),
    productController.updateProduct);

productRoutes.delete("/:productId",
    auth(USER_ROLE.admin, USER_ROLE.manager),
    productController.deleteProduct);


export default productRoutes;

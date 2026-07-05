import { Router } from "express";
import { userControllers } from "./user.controller";
import validateRequest from "../../middleware/validateRequest";
import { userValidation } from "./user.validation";
import auth from "../../middleware/auth";
import { USER_ROLE } from "./user.constant";

const userRoutes = Router();
// Only admin and manager can list all users
userRoutes.get('/', auth(USER_ROLE.admin, USER_ROLE.manager), userControllers.getUsers);

// Users can fetch their own profile. Managers and admins can fetch any profile.
userRoutes.get('/:email', auth(USER_ROLE.admin, USER_ROLE.manager, USER_ROLE.employee), userControllers.retrieveUserProfile);

// Users can update their own profile. Admins and managers can update any profile.
userRoutes.put('/:userId',
  auth(USER_ROLE.admin, USER_ROLE.manager, USER_ROLE.employee),
  validateRequest(userValidation.updateUserValidation),
  userControllers.updateUserInfo);

// Public signup for new users
userRoutes.post(
  '/create-user',
  validateRequest(userValidation.crateUserValidationSchema),
  userControllers.createUser
);

export default userRoutes;
import { StatusCodes } from "http-status-codes"
import catchAsync from "../../utils/catchAsync"
import sendResponse from "../../utils/sendResponse"
import AppError from "../../error/appError"
import { userServices } from "./user.service"
import { USER_ROLE } from "./user.constant"

//Create a user
const createUser = catchAsync(async (req, res) => {
  const payload = req.body;
  const result = await userServices.createUser(payload)

  sendResponse(res, {
    success: true,
    statusCode: StatusCodes.CREATED,
    message: 'User is created successfully!',
    data: result,
  })
});

//Get all user 
const getUsers = catchAsync(async (req, res) => {
  const result = await userServices.getUsers()
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'Users retrieved succesfully!',
    data: result,
  })
})

// get user by email
const retrieveUserProfile = catchAsync(async (req, res) => {
  const { email } = req.params;
  const requester = req.user;

  if (requester?.role === USER_ROLE.employee && requester.email !== email) {
    throw new AppError(StatusCodes.FORBIDDEN, 'You can only access your own profile.');
  }

  const result = await userServices.retrieveUserProfile(email);
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'User profile retrieved successfully!',
    data: result,
  });
});

// user update 
const updateUserInfo = catchAsync(async (req, res) => {
  const userId = req.params.userId;
  const body = req.body;
  const requester = req.user;

  if (requester?.role === USER_ROLE.employee && requester._id.toString() !== userId) {
    throw new AppError(StatusCodes.FORBIDDEN, 'You can only update your own profile.');
  }

  const result = await userServices.updateUserInfo(userId, body);
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    message: 'User updated succesfully!',
    data: result,
  });
});



export const userControllers = {
  createUser,
  getUsers,
  retrieveUserProfile,
  updateUserInfo,
}
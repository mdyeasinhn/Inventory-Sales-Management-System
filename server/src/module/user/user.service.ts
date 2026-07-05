import mongoose from "mongoose";
import AppError from "../../error/appError";
import { TUser, NewUser } from "./user.interface"
import User from "./user.model"
import { USER_ROLE } from "./user.constant";
import httpStatus from 'http-status-codes';
//Create a user 
const createUser = async (payload: NewUser) => {
  const result = await User.create({
    ...payload,
    role: payload.role ?? USER_ROLE.employee,
  });
  return result
};

//Get all users 
const getUsers = async () => {
  const result = await User.find()
  return result
};

//Geting user by email
const retrieveUserProfile = async (email: string) => {
  const result = await User.findOne({ email });
  return result;
}

//Update user info 
const updateUserInfo = async (id: string, data: TUser) => {
  // Check if the provided ID is a valid MongoDB ObjectId
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError(httpStatus.BAD_REQUEST, "Invalid user ID!");
  };
  // Find the user by ID and update with the new data
  const result = await User.findOneAndUpdate({ _id: id }, data, {
    new: true
  })
  return result
}

export const userServices = {
  createUser,
  getUsers,
  retrieveUserProfile,
  updateUserInfo,

  //   getSingleUser,
  //   deleteUser,
}
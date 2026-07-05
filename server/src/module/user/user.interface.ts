import { Types } from "mongoose";

export interface TUser {
  _id: Types.ObjectId;
  name: string;
  email: string;
  password: string;
  phone: string;
  photo?: string;
  needsPasswordChange: boolean;
  passwordChangeAt?: Date;
  role: "ADMIN" | "MANAGER" | "EMPLOYEE";
  status: "ACTIVE" | "BLOCKED";
  isDeleted: boolean;
}

export type NewUser = {
  name: string;
  email: string;
  password: string;
  phone: string;
  photo?: string;
  role?: "ADMIN" | "MANAGER" | "EMPLOYEE";
};

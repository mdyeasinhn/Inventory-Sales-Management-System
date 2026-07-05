// product.interface.ts
import { Types } from "mongoose";

export interface IProduct {
  _id: Types.ObjectId;
  productName: string;
  sku: string;
  category: string;
  purchasePrice: number;
  sellingPrice: number;
  stockQuantity: number;
  productImage: string;
  createdAt?: Date;
  updatedAt?: Date;
}

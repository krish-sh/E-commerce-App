import express from "express";
import {
  addItem,
  getCart,
  removeItem,
  updateQuantity,
} from "../controllers/cartController.js";
import tokenVerify from "../middleware/verifyToken.js";

const cartRouter = express.Router();

cartRouter.post("/add-item/", tokenVerify, addItem);
cartRouter.patch("/update-quantity", tokenVerify, updateQuantity);
cartRouter.get("/", tokenVerify, getCart);
cartRouter.delete("/delete-product/:productId", tokenVerify, removeItem);

export default cartRouter;

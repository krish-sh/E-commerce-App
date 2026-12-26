import cartModel from "../models/cartModel.js";
import OrderModel from "../models/orderModel.js";
import ProductModel from "../models/ProductModel.js";
import { ApiError } from "../utils/apiError.js";
import mongoose from "mongoose";

const placeOrder = async (req, res) => {
  const userId = req.user?.id;
  if (!userId) {
    throw new ApiError(400, "First Logged In");
  }

  const session = await mongoose.startSession();
  let order;

  try {
    await session.withTransaction(async () => {
      const cart = await cartModel.findOne({ user: userId }).session(session);

      if (!cart || cart.items.length === 0) {
        throw new ApiError(400, "Cart is empty");
      }

      let totalAmount = 0;
      let items = [];

      for (const cartItem of cart.items) {
        const qty = cartItem.quantity;

        const product = await ProductModel.findOneAndUpdate(
          {
            _id: cartItem.product,
            quantity: { $gte: qty },
          },
          { $inc: { quantity: -qty } },
          { new: true, session },
        );

        if (!product) {
          throw new ApiError(
            400,
            "Product in your cart it has insufficent stock",
          );
        }

        totalAmount += product.price * qty;
        items.push({
          productId: product._id,
          quantity: qty,
          price: product.price,
        });
      }
      const [createOrder] = await OrderModel.create(
        [{ user: userId, items, totalAmount, status: "pending" }],
        { session },
      );

      order = createOrder;

      await cartModel.updateOne(
        { _id: cart._id },
        { $set: { items: [] } },
        { session },
      );
    });
  } finally {
    await session.endSession();
  }

  return res.status(200).json({
    success: true,
    message: "Order Placed successfully",
    order,
  });
};

const orderHistory = async (req, res) => {
  const userId = req.user?.id;
  if (!userId) {
    throw new ApiError(400, "Please logiin");
  }

  const history = await OrderModel.find({ user: userId })
    .sort({ createdAt: -1 })
    .populate("items.productId", "name image price");
  if (!history) {
    throw new ApiError(404, "Order history not found");
  }

  res.status(200).json({
    success: true,
    message: "order history",
    history,
  });
};

const allOrderAdmin = async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 20;

  const filter = {};
  if (req.query.status) {
    filter.status = req.query.status;
  }

  const [orders, total] = await Promise.all([
    OrderModel.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .populate("user", "name email")
      .populate("items.productId", "name image price"),
    OrderModel.countDocuments(limit),
  ]);

  return res.status(200).json({
    success: true,
    message: "all orders",
    total,
    page,
    pages: Math.ceil(total / limit),
    orders,
  });
};

const updateStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const allowedTransitions = {
    pending: ["confirmed", "cancelled"],
    confirmed: ["shipped", "cancelled"],
    shipped: ["delivered"],
    delivered: [],
    cancelled: [],
  };

  const validStatuses = Object.keys(allowedTransitions);

  if (!id) {
    throw new ApiError(400, "Order ID is required");
  }

  if (!status || !validStatuses.includes(status)) {
    throw new ApiError(
      400,
      `Status must be one of: ${validStatuses.join(", ")}`,
    );
  }

  const order = await OrderModel.findById(id);

  if (!order) {
    throw new ApiError(404, "Order not found");
  }

  const allowedNextStatuses = allowedTransitions[order.status];

  if (!allowedNextStatuses?.includes(status)) {
    throw new ApiError(
      400,
      `Cannot change order status from ${order.status} to ${status}`,
    );
  }

  order.status = status;
  await order.save();

  // Return populated product and customer details.
  const updatedOrder = await OrderModel.findById(order._id)
    .populate("user", "name email")
    .populate("items.productId", "name image category price");

  return res.status(200).json({
    success: true,
    message: "Order status updated successfully",
    order: updatedOrder,
  });
};

export { placeOrder, orderHistory, allOrderAdmin, updateStatus };

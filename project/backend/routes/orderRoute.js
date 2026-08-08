

import express from "express";
import {
    placeOrder,
    listOrders
} from "../controllers/orderController.js";

import adminAuth from "../middleware/adminAuth.js";

const orderRouter = express.Router();


// User can place order
orderRouter.post(
    "/place",
    placeOrder
);


// Only admin can see all orders
orderRouter.get(
    "/list",
    adminAuth,
    listOrders
);

export default orderRouter;

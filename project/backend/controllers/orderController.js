
import orderModel from "../models/orderModel.js";

// Place Order
const placeOrder = async (req, res) => {

    try {

        const newOrder = new orderModel({
            userId: req.body.userId || "guest",
            items: req.body.items,
            amount: req.body.amount,
            address: req.body.address,
            paymentMethod: req.body.paymentMethod || "Cash on Delivery"
        });

        await newOrder.save();

        res.json({
            success: true,
            message: "Order Placed Successfully",
            orderId: newOrder._id
        });

    } catch (error) {

        console.log(error);

        res.json({
            success: false,
            message: "Error placing order",
            error: error.message
        });

    }

};


// Get All Orders
const listOrders = async (req, res) => {

    try {

        const orders = await orderModel
            .find({})
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            data: orders
        });

    } catch (error) {

        console.log(error);

        res.json({
            success: false,
            message: "Error fetching orders"
        });

    }

};


// Update Order Status
const updateStatus = async (req, res) => {

    try {

        const { orderId, status } = req.body;

        await orderModel.findByIdAndUpdate(
            orderId,
            {
                status: status
            }
        );

        res.json({
            success: true,
            message: "Order Status Updated"
        });

    } catch (error) {

        console.log(error);

        res.json({
            success: false,
            message: "Error updating order status"
        });

    }

};


export {
    placeOrder,
    listOrders,
    updateStatus
};

 

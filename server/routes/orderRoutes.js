const express = require("express");
const Order = require("../models/Order");
const router = express.Router();

// GET orders (pagination)
router.get("/", async (req, res) => {
    const page = req.query.page || 1;
    const limit = 5;
    const orders = await Order.find()
        .skip((page - 1) * limit)
        .limit(limit);
    res.json(orders);
});

// GET single order
router.get("/:id", async (req, res) => {
    const order = await Order.findById(req.params.id).populate("items.menuItem");
    res.json(order);
});

// CREATE order
router.post("/", async (req, res) => {
    const order = await Order.create(req.body);
    res.status(201).json(order);
});

// UPDATE order status
router.patch("/:id/status", async (req, res) => {
    const order = await Order.findById(req.params.id);
    order.status = req.body.status;
    await order.save();
    res.json(order);
});

module.exports = router;

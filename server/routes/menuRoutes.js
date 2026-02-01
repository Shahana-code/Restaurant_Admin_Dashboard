const express = require("express");
const MenuItem = require("../models/MenuItem");
const router = express.Router();

// GET all menu
router.get("/", async (req, res) => {
    const items = await MenuItem.find(req.query);
    res.json(items);
});

// SEARCH menu
router.get("/search", async (req, res) => {
    const q = req.query.q;
    const result = await MenuItem.find({ $text: { $search: q } });
    res.json(result);
});

// CREATE menu item
router.post("/", async (req, res) => {
    const item = await MenuItem.create(req.body);
    res.status(201).json(item);
});

// UPDATE menu item
router.put("/:id", async (req, res) => {
    const updated = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
});

// DELETE menu item
router.delete("/:id", async (req, res) => {
    await MenuItem.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
});

// TOGGLE availability
router.patch("/:id/availability", async (req, res) => {
    const item = await MenuItem.findById(req.params.id);
    item.isAvailable = !item.isAvailable;
    await item.save();
    res.json(item);
});

module.exports = router;

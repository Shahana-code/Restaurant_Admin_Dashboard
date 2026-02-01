const MenuItem = require('../models/MenuItem');

// @desc    Get all menu items with filters
// @route   GET /api/menu
exports.getMenuItems = async (req, res) => {
    try {
        const { category, isAvailable, minPrice, maxPrice } = req.query;
        let query = {};

        if (category && category !== 'All') {
            query.category = category;
        }

        if (isAvailable !== undefined) {
            query.isAvailable = isAvailable === 'true';
        }

        if (minPrice || maxPrice) {
            query.price = {};
            if (minPrice) query.price.$gte = Number(minPrice);
            if (maxPrice) query.price.$lte = Number(maxPrice);
        }

        const menuItems = await MenuItem.find(query).sort({ createdAt: -1 });
        res.status(200).json({ success: true, count: menuItems.length, data: menuItems });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Search menu items
// @route   GET /api/menu/search
exports.searchMenuItems = async (req, res) => {
    try {
        const { q } = req.query;
        if (!q) {
            return res.status(400).json({ success: false, error: 'Search query is required' });
        }

        // Using text index search
        const menuItems = await MenuItem.find(
            { $text: { $search: q } },
            { score: { $meta: 'textScore' } }
        ).sort({ score: { $meta: 'textScore' } });

        res.status(200).json({ success: true, count: menuItems.length, data: menuItems });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Get single menu item
// @route   GET /api/menu/:id
exports.getMenuItem = async (req, res) => {
    try {
        const menuItem = await MenuItem.findById(req.params.id);
        if (!menuItem) {
            return res.status(404).json({ success: false, error: 'Menu item not found' });
        }
        res.status(200).json({ success: true, data: menuItem });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Create menu item
// @route   POST /api/menu
exports.createMenuItem = async (req, res) => {
    try {
        const menuItem = await MenuItem.create(req.body);
        res.status(201).json({ success: true, data: menuItem });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

// @desc    Update menu item
// @route   PUT /api/menu/:id
exports.updateMenuItem = async (req, res) => {
    try {
        const menuItem = await MenuItem.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!menuItem) {
            return res.status(404).json({ success: false, error: 'Menu item not found' });
        }
        res.status(200).json({ success: true, data: menuItem });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

// @desc    Delete menu item
// @route   DELETE /api/menu/:id
exports.deleteMenuItem = async (req, res) => {
    try {
        const menuItem = await MenuItem.findByIdAndDelete(req.params.id);
        if (!menuItem) {
            return res.status(404).json({ success: false, error: 'Menu item not found' });
        }
        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Toggle availability
// @route   PATCH /api/menu/:id/availability
exports.toggleAvailability = async (req, res) => {
    try {
        const menuItem = await MenuItem.findById(req.params.id);
        if (!menuItem) {
            return res.status(404).json({ success: false, error: 'Menu item not found' });
        }
        menuItem.isAvailable = !menuItem.isAvailable;
        await menuItem.save();
        res.status(200).json({ success: true, data: menuItem });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

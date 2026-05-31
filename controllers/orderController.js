const Order = require('../models/Order');
const Pizza = require('../models/Pizza');

// POST /api/orders  [Auth]
const placeOrder = async (req, res, next) => {
  try {
    const { items, deliveryAddress } = req.body;
    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Order must have at least one item.' });
    }

    // Validate pizzas and compute total
    let totalAmount = 0;
    const enrichedItems = [];
    for (const item of items) {
      const pizza = await Pizza.findById(item.pizzaId);
      if (!pizza || !pizza.isAvailable) {
        return res.status(400).json({ success: false, message: `Pizza "${item.pizzaId}" is unavailable.` });
      }
      enrichedItems.push({ pizza: pizza._id, quantity: item.quantity, price: pizza.price });
      totalAmount += pizza.price * item.quantity;
    }

    const order = await Order.create({
      customer: req.user._id,
      items: enrichedItems,
      totalAmount,
      deliveryAddress,
    });

    await order.populate('items.pizza', 'name imageUrl price');
    res.status(201).json({ success: true, order });
  } catch (err) { next(err); }
};

// GET /api/orders/my  [Auth]
const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ customer: req.user._id })
      .populate('items.pizza', 'name imageUrl price category')
      .sort({ createdAt: -1 });
    res.json({ success: true, count: orders.length, orders });
  } catch (err) { next(err); }
};

// GET /api/orders  [Admin]
const getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find()
      .populate('customer', 'name email')
      .populate('items.pizza', 'name price')
      .sort({ createdAt: -1 });
    res.json({ success: true, count: orders.length, orders });
  } catch (err) { next(err); }
};

// PUT /api/orders/:id/status  [Admin]
const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const validStatuses = ['Pending', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value.' });
    }
    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true })
      .populate('customer', 'name email')
      .populate('items.pizza', 'name price');
    if (!order) return res.status(404).json({ success: false, message: 'Order not found.' });
    res.json({ success: true, order });
  } catch (err) { next(err); }
};

// DELETE /api/orders/:id  [Auth - only if Pending]
const cancelOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found.' });

    // Customer can only cancel their own orders; admin can cancel any
    if (req.user.role !== 'admin' && order.customer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorised.' });
    }

    if (order.status !== 'Pending') {
      return res.status(400).json({ success: false, message: 'Only pending orders can be cancelled.' });
    }

    order.status = 'Cancelled';
    await order.save();
    res.json({ success: true, message: 'Order cancelled.', order });
  } catch (err) { next(err); }
};

module.exports = { placeOrder, getMyOrders, getAllOrders, updateOrderStatus, cancelOrder };

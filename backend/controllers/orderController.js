import Order from '../models/Order.js';

export async function getOrders(req, res) {
  try {
    const filter = req.user.role === 'buyer' ? { buyerId: req.user.id } : req.user.role === 'artisan' ? { artisanId: req.user.id } : {};
    const orders = await Order.find(filter).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function createOrder(req, res) {
  try {
    const order = await Order.create({ ...req.body, buyerId: req.user.id });
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

export async function updateOrderStatus(req, res) {
  try {
    const updated = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!updated) return res.status(404).json({ message: 'Order not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

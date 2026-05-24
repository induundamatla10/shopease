const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Cart = require('../models/Cart');

// Test route
router.get('/test', (req, res) => {
  res.json({ message: 'Order routes working ✅' });
});

// Place order
router.post('/place', async (req, res) => {
  try {
    const { sessionId } = req.body;

    // Find cart
    const cart = await Cart.findOne({ sessionId });
    console.log('Cart found:', cart);

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    const totalAmount = cart.items.reduce(
      (sum, i) => sum + i.price * i.quantity, 0
    );

    const order = await Order.create({
      sessionId,
      items: cart.items,
      totalAmount
    });

    console.log('Order created:', order);

    // Clear cart after order
    cart.items = [];
    await cart.save();

    res.status(201).json(order);
  } catch (err) {
    console.log('Order error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// Get all orders
router.get('/:sessionId', async (req, res) => {
  try {
    const orders = await Order.find({ sessionId: req.params.sessionId });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
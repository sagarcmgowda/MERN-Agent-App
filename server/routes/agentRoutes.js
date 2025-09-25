const express = require('express');
const User = require('../models/User');
const { protect, admin } = require('../middlewares/auth');

const router = express.Router();

// @route POST /api/agents
// @desc Create a new agent (Admin only)
router.post('/', protect, admin, async (req, res) => {
  const { name, email, mobileNumber, password } = req.body;
  try {
    const agent = new User({ name, email, mobileNumber, password, role: 'agent' });
    await agent.save();
    res.status(201).json({ message: 'Agent created successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @route GET /api/agents
// @desc Get all agents (Admin only)
router.get('/', protect, admin, async (req, res) => {
  try {
    const agents = await User.find({ role: 'agent' }).select('-password');
    res.json(agents);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
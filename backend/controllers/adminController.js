const User = require('../models/User');

// Get all users - admin only
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Failed to get users', error: error.message });
  }
};

// Promote user to admin
exports.promoteToAdmin = async (req, res) => {
  const { userId } = req.params;

  try {
    const user = await User.findById(userId);
    if (!user)
      return res.status(404).json({ message: 'User not found' });
    user.role = 'admin';
    await user.save();

    res.json({ message: `${user.username} is now an admin.` });
  } catch (error) {
    res.status(500).json({ message: 'Failed to promote user', error: error.message });
  }
};

// Demote admin to user
exports.demoteAdmin = async (req, res) => {
  const { userId } = req.params;

  try {
    const user = await User.findById(userId);
    if (!user)
      return res.status(404).json({ message: 'User not found' });
    user.role = 'user';
    await user.save();

    res.json({ message: `${user.username} has been demoted to user.` });
  } catch (error) {
    res.status(500).json({ message: 'Failed to demote user', error: error.message });
  }
};

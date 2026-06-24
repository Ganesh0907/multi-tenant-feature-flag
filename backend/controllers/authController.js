const jwt = require('jsonwebtoken');
const User = require('../models/user');

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

// Super Admin login (static credentials from .env)
exports.superAdminLogin = async (req, res) => {
  const { email, password } = req.body;
  if (
    email !== process.env.SUPER_ADMIN_EMAIL ||
    password !== process.env.SUPER_ADMIN_PASSWORD
  ) return res.status(401).json({ message: 'Invalid credentials' });

  const token = jwt.sign(
    { id: 'super_admin', role: 'super_admin' },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
  res.json({ token, role: 'super_admin' });
};

// Org Admin signup
exports.signup = async (req, res) => {
  try {
    const { email, password, organizationId } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Email already in use' });

    const user = await User.create({
      email, password,
      role: 'org_admin',
      organization: organizationId
    });
    res.status(201).json({ token: generateToken(user._id), role: user.role });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Org Admin / End User login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password)))
      return res.status(401).json({ message: 'Invalid credentials' });

    res.json({
      token: generateToken(user._id),
      role: user.role,
      organization: user.organization
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
} = require('../models/userModel');

// Get all users
const listUsers = (req, res) => {
  res.json(getAllUsers());
};

// Get user by ID
const getUser = (req, res, next) => {
  const id = parseInt(req.params.id);
  const user = getUserById(id);
  if (!user) return next({ status: 404, message: 'User not found' });
  res.json(user);
};

// Create user
const addUser = (req, res, next) => {
  const { name, email, role } = req.body;
  if (!name || !email || !role) return next({ status: 400, message: 'All fields are required' });

  const newUser = createUser({ name, email, role });
  res.status(201).json(newUser);
};

// Update user
const editUser = (req, res, next) => {
  const id = parseInt(req.params.id);
  const { name, email, role } = req.body;
  if (!name || !email || !role) return next({ status: 400, message: 'All fields are required' });

  const updatedUser = updateUser(id, { name, email, role });
  if (!updatedUser) return next({ status: 404, message: 'User not found' });
  res.json(updatedUser);
};

// Delete user
const removeUser = (req, res, next) => {
  const id = parseInt(req.params.id);
  const success = deleteUser(id);
  if (!success) return next({ status: 404, message: 'User not found' });
  res.status(204).send();
};

module.exports = {
  listUsers,
  getUser,
  addUser,
  editUser,
  removeUser
};

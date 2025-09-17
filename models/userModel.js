// In-memory user storage
let users = [];
let nextId = 1;

const getAllUsers = () => users;

const getUserById = (id) => users.find(user => user.id === id);

const createUser = (user) => {
  const newUser = { id: nextId++, ...user };
  users.push(newUser);
  return newUser;
};

const updateUser = (id, updatedUser) => {
  const index = users.findIndex(user => user.id === id);
  if (index === -1) return null;
  users[index] = { id, ...updatedUser };
  return users[index];
};

const deleteUser = (id) => {
  const index = users.findIndex(user => user.id === id);
  if (index === -1) return false;
  users.splice(index, 1);
  return true;
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};

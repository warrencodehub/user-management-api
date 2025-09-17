const express = require('express');
const router = express.Router();
const {
  listUsers,
  getUser,
  addUser,
  editUser,
  removeUser
} = require('../controllers/userController');

router.get('/', listUsers);
router.get('/:id', getUser);
router.post('/', addUser);
router.put('/:id', editUser);
router.delete('/:id', removeUser);

module.exports = router;

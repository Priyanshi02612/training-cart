const express = require('express');
const userController = require('../controller/userController');

const router = express.Router();

router.get('/', userController.all);
router.get('/:id', userController.getById);
router.put('/:id', userController.update);

module.exports = router;

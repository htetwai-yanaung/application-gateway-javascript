const express = require('express');
const route = express.Router();
const UserController = require('../controllers/user_controller');
const TransferController = require('../controllers/transfer_controller');

route.get('/user', UserController.getAll);
route.post('/user', UserController.create);
route.get('/user/:id', UserController.get);
route.put('/user', UserController.update);
route.delete('/user', UserController.delete);

route.post('/payment', TransferController.transfer);

module.exports = route;
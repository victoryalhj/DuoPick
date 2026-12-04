'use strict'

const Router = require('@koa/router');
const router = new Router({ prefix: '/api/groups' });
const walletController = require('../controllers/walletController');

// Get wallet data
router.get('/:code/wallet', walletController.getWallet);

// Update monthly budget
router.put('/:code/wallet/budget', walletController.updateBudget);

// Add expense
router.post('/:code/wallet/expenses', walletController.addExpense);

// Add shopping item
router.post('/:code/wallet/shopping', walletController.addShoppingItem);

// Update shopping item status
router.patch('/:code/wallet/shopping/:itemId', walletController.updateShoppingItem);

// Delete shopping item
router.delete('/:code/wallet/shopping/:itemId', walletController.deleteShoppingItem);

module.exports = router;
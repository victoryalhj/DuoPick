'use strict'

const Groups = require('../models/Groups');

// Get wallet data
exports.getWallet = async (ctx) => {
try {
const { code } = ctx.params;
const group = await Groups.findOne({ code });

if (!group) {
  ctx.status = 404;
  ctx.body = { error: 'Group not found' };
  return;
}
ctx.status = 200;
ctx.body = {
  budget: group.budget || 0,
  spends: group.spends || [],
  shoppingItems: group.shoppingItems || []
};

} catch (error) {
ctx.status = 500;
ctx.body = { error: error.message };
}
};

// Update monthly budget
exports.updateBudget = async (ctx) => {
try {
const { code } = ctx.params;
const { budget } = ctx.request.body;

if (budget === undefined || Number(budget) < 0 || !Number.isFinite(Number(budget))) {
  ctx.status = 400;
  ctx.body = { error: 'Valid budget required' };
  return;
}
const group = await Groups.findOne({ code });
if (!group) {
  ctx.status = 404;
  ctx.body = { error: 'Group not found' };
  return;
}
group.budget = Number(budget);
await group.save();
ctx.status = 200;
ctx.body = { budget: group.budget };

} catch (error) {
ctx.status = 500;
ctx.body = { error: error.message };
}
};

// Add expense
exports.addExpense = async (ctx) => {
try {
const { code } = ctx.params;
const { name, amount, category, paidBy, date } = ctx.request.body;

if (!name || !name.trim() || !Number.isFinite(Number(amount)) || Number(amount) <= 0) {
  ctx.status = 400;
  ctx.body = { error: 'Valid expense name and amount required' };
  return;
}
const group = await Groups.findOne({ code });
if (!group) {
  ctx.status = 404;
  ctx.body = { error: 'Group not found' };
  return;
}
const expense = {
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
  name: name.trim(),
  amount: Number(amount),
  category: category || 'Other',
  paidBy: paidBy || '',
  date: date || new Date().toISOString().slice(0, 10)
};
group.spends.push(expense);
await group.save();
ctx.status = 201;
ctx.body = expense;

} catch (error) {
ctx.status = 500;
ctx.body = { error: error.message };
}
};

// Add shopping item
exports.addShoppingItem = async (ctx) => {
try {
const { code } = ctx.params;
const { name } = ctx.request.body;

if (!name || !name.trim()) {
  ctx.status = 400;
  ctx.body = { error: 'Shopping item name required' };
  return;
}
const group = await Groups.findOne({ code });
if (!group) {
  ctx.status = 404;
  ctx.body = { error: 'Group not found' };
  return;
}
const item = {
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
  name: name.trim(),
  purchased: false
};
group.shoppingItems.push(item);
await group.save();
ctx.status = 201;
ctx.body = item;

} catch (error) {
ctx.status = 500;
ctx.body = { error: error.message };
}
};

// Update shopping item status
exports.updateShoppingItem = async (ctx) => {
try {
const { code, itemId } = ctx.params;
const { purchased } = ctx.request.body;

if (typeof purchased !== 'boolean') {
  ctx.status = 400;
  ctx.body = { error: 'Purchased status must be true or false' };
  return;
}
const group = await Groups.findOne({ code });
if (!group) {
  ctx.status = 404;
  ctx.body = { error: 'Group not found' };
  return;
}
const item = group.shoppingItems.find((item) => item.id === itemId);
if (!item) {
  ctx.status = 404;
  ctx.body = { error: 'Shopping item not found' };
  return;
}
item.purchased = purchased;
await group.save();
ctx.status = 200;
ctx.body = item;

} catch (error) {
ctx.status = 500;
ctx.body = { error: error.message };
}
};

// Delete shopping item
exports.deleteShoppingItem = async (ctx) => {
try {
const { code, itemId } = ctx.params;
const group = await Groups.findOne({ code });

if (!group) {
  ctx.status = 404;
  ctx.body = { error: 'Group not found' };
  return;
}
const previousLength = group.shoppingItems.length;
group.shoppingItems = group.shoppingItems.filter((item) => item.id !== itemId);
if (group.shoppingItems.length === previousLength) {
  ctx.status = 404;
  ctx.body = { error: 'Shopping item not found' };
  return;
}
await group.save();
ctx.status = 200;
ctx.body = { message: 'Shopping item deleted', shoppingItems: group.shoppingItems };

} catch (error) {
ctx.status = 500;
ctx.body = { error: error.message };
}
};

exports.deleteExpense = async (ctx) => {
  try {
    const { code, expenseId } = ctx.params;

    const group = await Groups.findOne({ code });

    if (!group) {
      ctx.status = 404;
      ctx.body = { error: 'Group not found' };
      return;
    }

    const originalLength = group.spends.length;

    group.spends = group.spends.filter(
      (expense) => expense.id !== expenseId
    );

    if (group.spends.length === originalLength) {
      ctx.status = 404;
      ctx.body = { error: 'Expense not found' };
      return;
    }

    await group.save();

    ctx.status = 200;
    ctx.body = {
      message: 'Expense deleted',
      spends: group.spends
    };
  } catch (error) {
    ctx.status = 500;
    ctx.body = { error: 'Failed to delete expense' };
  }
};